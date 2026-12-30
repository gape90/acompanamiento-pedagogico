// TUTORÍAS VIRTUALES · Trabajo práctico y preparación para presentarlo y defenderlo
// El alumno arma el TP parte por parte en su carpeta: en pantalla tiene la consigna, preguntas guía y un modelo con espacios.
// Cada espacio curricular tiene su propio TP. Nada se envía al docente.
import { leer, guardar, esc, md, tpDe, consignaHTML, hayLMS, nombreDelLMS, completarPaquete } from './estado.js';
import { renderBloque, guiaHTML } from './motor.js';
import { AJUSTES } from './config.js';
import { hablar, hablarMixto, RITMO } from './voz.js';
import { montarLector, quitarLector } from './lector.js';

const parr = s => (s || '').split(/\n\n+/).map(p => `<p>${md(p)}</p>`).join('');

export function montarTP({ root, tp, oral, contenidos, clases = {}, espacio }) {
  let e = leer();
  const sel = contenidos.map(c => c.id);
  const esMate = espacio === 'matematica';
  // Inglés: el TP es una biografía corta del personaje, armada párrafo por párrafo (un párrafo por contenido elegido)
  const bio = tp.estructura === 'biografia';
  const ordenBio = bio ? (tp.orden || sel).filter(id => sel.includes(id) && tp.parrafos[id]) : [];
  const sec = bio ? [
    { id: 'formato', tipo: 'info', icono: '🧭', titulo: 'Cómo es tu trabajo práctico' },
    { id: 'plan', tipo: 'escribir', icono: '📄', titulo: 'Carátula', cfg: tp.plan, texto: true },
    ...ordenBio.map((id, k) => ({ id: 'des-' + id, tipo: 'parrafo', icono: '✍️', titulo: tp.parrafos[id].titulo, cfg: tp.parrafos[id], contenido: contenidos.find(c => c.id === id), texto: true })),
    { id: 'revision', tipo: 'escribir', icono: '🔍', titulo: 'Revisión de la biografía', cfg: tp.revision, texto: true, control: true },
    { id: 'version', tipo: 'escribir', icono: '🏁', titulo: 'La versión final', cfg: tp.version_final, texto: true, control: true },
    { id: 'reglas', tipo: 'reglas', icono: '📚', titulo: 'Mis reglas: lo que usé y cómo se forma', cfg: tp.reglas, texto: true },
    ...(tp.practica ? [{ id: 'practica', tipo: 'practica', icono: '✏️', titulo: 'Ejercicios para resolver al presentar' }] : []),
    { id: 'consejos', tipo: 'consejos', icono: '🎤', titulo: 'Consejos para presentar y defender tu trabajo' },
    { id: 'simulacro', tipo: 'simulacro', icono: '🗣️', titulo: 'Simulacro de la defensa' },
    { id: 'final', tipo: 'final', icono: '📒', titulo: 'Mi trabajo completo' },
  ] : [
    { id: 'formato', tipo: 'info', icono: '🧭', titulo: 'Cómo es un buen trabajo práctico' },
    { id: 'portada', tipo: 'escribir', icono: '📄', titulo: 'Introducción', cfg: tp.portada, texto: true },
    ...contenidos.filter(c => tp.desarrollo[c.id]).map(c => ({ id: 'des-' + c.id, tipo: 'desarrollo', icono: '📚', titulo: 'Desarrollo: ' + c.titulo, cfg: tp.desarrollo[c.id], contenido: c, texto: true })),
    { id: 'integracion', tipo: 'integracion', icono: '🔗', titulo: 'Integrar los contenidos', texto: true },
    { id: 'realidad', tipo: 'realidad', icono: '🌎', titulo: 'Relacionar con la realidad', texto: true },
    { id: 'conclusion', tipo: 'escribir', icono: '🏁', titulo: 'Conclusión', cfg: tp.conclusion, texto: true },
    ...(tp.practica ? [{ id: 'practica', tipo: 'practica', icono: '✏️', titulo: 'Ejercicios para resolver al presentar' }] : []),
    { id: 'consejos', tipo: 'consejos', icono: '🎤', titulo: 'Consejos para presentar y defender tu trabajo' },
    { id: 'simulacro', tipo: 'simulacro', icono: '🗣️', titulo: 'Simulacro de la defensa' },
    { id: 'final', tipo: 'final', icono: '📒', titulo: 'Mi trabajo completo' },
  ];
  const T = () => tpDe(e, espacio);
  const hecho = id => { const s = T().secciones[id]; return !!s && (s.estado === 'ok' || s.estado === 'duda'); };
  let actual = sec.find(s => s.id !== 'final' && !hecho(s.id))?.id || 'final';
  const guardarE = () => guardar(e);
  const ref = id => (T().secciones[id] ??= { estado: 'pendiente', texto: '', copiado: false, intentos: 0 });

  function pintar() {
    e = leer();
    quitarLector();   // el Asistente solo está en "Consejos para presentar y defender tu trabajo"
    const total = sec.length - 1;
    const hechas = sec.filter(s => s.id !== 'final' && hecho(s.id)).length;
    root.innerHTML = `<div class="clase-cab"><div class="eje-nombre">Trabajo práctico · presentación y defensa</div><h1>${esc(tp.titulo)}</h1><p>${esc(tp.intro)}</p>
      <div class="barra" style="background:rgba(255,255,255,.35);max-width:100%"><i style="width:${Math.round(hechas / total * 100)}%;background:#fff"></i></div></div>
      <div class="tp-layout"><nav class="tp-menu no-print" aria-label="Partes del trabajo">
        <button type="button" class="tp-plegar" aria-expanded="false" aria-controls="tp-partes"><span>☰ Partes del trabajo</span><small>${esc(sec.find(x => x.id === actual)?.titulo || '')}</small></button>
        <div class="tp-partes" id="tp-partes">${sec.map(s => {
        return `<button data-id="${s.id}" class="${s.id === actual ? 'activo' : ''}"><span>${s.icono}</span><span>${esc(s.titulo)}</span></button>`;
      }).join('')}</div></nav><div id="secc"></div></div>`;
    // En el celular, el menú va plegado: se abre con la franja y, al elegir una parte, se cierra y baja al contenido
    const plegar = root.querySelector('.tp-plegar');
    plegar.onclick = () => { const ab = root.querySelector('.tp-menu').classList.toggle('abierto'); plegar.setAttribute('aria-expanded', ab ? 'true' : 'false'); };
    root.querySelectorAll('.tp-partes button').forEach(b => b.onclick = () => {
      actual = b.dataset.id; pintar();
      const enCelular = getComputedStyle(root.querySelector('.tp-plegar')).display !== 'none';
      if (enCelular) root.querySelector('#secc').scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    const s = sec.find(x => x.id === actual);
    const host = root.querySelector('#secc');
    ({ info: bio ? seccionFormatoBio : seccionFormato, escribir: seccionEscribir, parrafo: seccionParrafo, reglas: seccionReglas, desarrollo: seccionDesarrollo, integracion: seccionIntegracion, realidad: seccionRealidad, practica: seccionPractica, consejos: seccionConsejos, simulacro: seccionSimulacro, final: seccionFinal }[s.tipo])(host, s);
  }
  const siguiente = () => {
    const i = sec.findIndex(s => s.id === actual); const n = sec[i + 1];
    return n ? `<div class="acciones no-print"><button class="btn" id="sigsec">Siguiente: ${esc(n.titulo)} →</button></div>` : '';
  };
  const enlazarSig = host => host.querySelector('#sigsec')?.addEventListener('click', () => { const i = sec.findIndex(s => s.id === actual); actual = sec[i + 1].id; pintar(); root.querySelector('#secc').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  const marcarMenu = () => {};   // el menú no muestra tildes (pedido de Gabi)
  const cab = s => `<div class="titulo-seccion"><div class="chip-icono">${s.icono}</div><h2>${esc(s.titulo)}</h2></div><div class="subrayado"></div>`;

  /* ---- bloque genérico: consigna + preguntas guía + modelo con espacios → se escribe en la carpeta ---- */
  const lista = xs => xs.length <= 1 ? (xs[0] || '') : xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1];
  function escritura(host, id, titulo, cfg, { instruccion, guia, extra = '', modelo } = {}) {
    const st = ref(id);
    const casilla = cfg.casilla || (bio ? 'Ya lo escribí en mi trabajo práctico' : 'Ya lo escribí en mi carpeta');
    const ins = instruccion ?? cfg.instruccion;
    const mod = (modelo ?? cfg.modelo ?? '').replace('{temas}', lista(contenidos.map(c => `"${c.titulo}"`)));
    host.innerHTML = `<div class="carpeta" style="margin-top:12px"><h3>📒 ${esc(titulo)}</h3>
      ${consignaHTML(ins)}
      ${(guia ?? cfg.guia ?? []).length ? guiaHTML({ ...cfg, guia: guia ?? cfg.guia, modelo: null }) : ''}${extra}
      ${(cfg.revisar || []).length ? `<div class="consejo revisar-tp"><h4>✔️ Antes de seguir</h4><ul>${cfg.revisar.map(x => `<li>${md(x)}</li>`).join('')}</ul></div>` : ''}
      ${cfg.caratula ? caratulaHTML() : ''}
      ${cfg.ejemplo ? `<div class="modelo-tp"><h4>📝 Un ejemplo para orientarte</h4><p class="ayuda">Este es un ejemplo sobre una joven llamada Nora, que vive en Toronto, Canadá. Vos hacé el tuyo con tu personaje y sus datos.</p><p lang="en"><i>${esc(cfg.ejemplo)}</i></p></div>` : ''}
      ${mod ? `<div class="modelo-tp"><h4>📝 Un modelo para orientarte</h4><p class="ayuda">Así podría quedar tu texto. Donde hay una línea punteada va lo que vos sabés: completalo con tus palabras. Es solo una guía: podés armarlo a tu manera.</p>${parr(mod).replaceAll('……', '<span class="hueco-modelo" aria-label="espacio para completar"></span>')}</div>` : ''}
      <div class="copiado"><input type="checkbox" id="chk" ${st.estado === 'ok' ? 'checked' : ''}><label for="chk">${esc(casilla)}</label></div></div>`;
    // "Siguiente" se habilita recién cuando marca que ya lo escribió en la carpeta
    const sig = root.querySelector('#sigsec');
    if (sig) sig.closest('.acciones').insertAdjacentHTML('beforeend', '<p class="ayuda nota-sig" style="width:100%;margin:6px 0 0"></p>');
    const habilitar = ok => {
      if (!sig) return;
      sig.disabled = !ok && !AJUSTES.MODO_PRUEBA;
      sig.closest('.acciones').querySelector('.nota-sig').textContent = (ok || AJUSTES.MODO_PRUEBA) ? '' : cfg.casilla ? `Para seguir, marcá "${cfg.casilla}".` : bio ? 'Para seguir, escribí esta parte en tu trabajo práctico y marcá "Ya lo escribí en mi trabajo práctico".' : 'Para seguir, escribí esta parte en tu carpeta y marcá "Ya lo escribí en mi carpeta".';
    };
    habilitar(st.estado === 'ok');
    host.querySelector('#chk').onchange = ev => {
      e = leer(); const s2 = ref(id); s2.estado = ev.target.checked ? 'ok' : 'pendiente'; s2.copiado = ev.target.checked; s2.titulo = titulo; guardarE();
      marcarMenu(id, ev.target.checked ? '✓' : ''); habilitar(ev.target.checked);
    };
  }

  // Modelo de la carátula: una hoja como la que arma el estudiante a mano
  function caratulaHTML() {
    const n = esc(tp._pj?.nombre || '');
    const fila = (et, cls = '') => `<div class="car-fila ${cls}"><span>${et}</span><span class="car-linea"></span></div>`;
    return `<div class="modelo-tp"><h4>📝 Un modelo para orientarte</h4>
      <p class="ayuda">Así puede quedar tu carátula. Hacela a mano, en una hoja aparte. Donde hay una línea punteada van tus datos y los de ${n}.</p>
      <div class="hoja-car">
        <div class="car-escuela">${fila('Escuela:')}<div>Lengua Extranjera Inglés</div></div>
        <div class="car-centro" lang="en"><p class="car-titulo">The story<br>of ${n}</p><p class="car-sub">A short biography</p>
          <div class="car-datos-pj">${fila('Age:')}${fila('City:')}${fila('Country:')}${fila('Family and friends:')}</div></div>
        <div class="car-pie">${fila('Estudiante:')}${fila('Curso y división:')}${fila('Profesor o profesora:')}${fila('Año:')}</div>
      </div></div>`;
  }

  /* ---- secciones ---- */
  function seccionFormato(host) {
    const partes = sec.filter(s => s.texto);
    host.innerHTML = `<div class="tarjeta"><h2>🧭 Cómo es un buen trabajo práctico</h2><div class="subrayado"></div>
      <p>Tu trabajo práctico es lo que vas a <b>presentar y defender</b> en febrero. Se arma por partes y se escribe en tu carpeta: en cada parte vas a tener la consigna, preguntas que te ayudan y un modelo para orientarte.</p>
      <h3>Las partes de tu trabajo (y el orden en que lo vas a presentar)</h3>
      <ol>${partes.map(s => `<li><b>${esc(s.titulo)}</b></li>`).join('')}</ol>
      ${tp.practica ? '<p>Además, vas a practicar <b>ejercicios</b> como los que te pueden pedir que resuelvas en el momento de presentar.</p>' : ''}
      <h3>Para que quede bien</h3>
      <ul><li>Escribilo con <b>tus palabras</b>: copiar no demuestra que entendiste.</li><li>Usá lo que ya escribiste en tu carpeta en cada clase: es la base de tu trabajo.</li><li>Poné <b>ejemplos propios</b> y mostrá cómo pensás.</li><li>Carpeta prolija: título en cada parte, letra clara y todo en orden.</li><li>Si algo no te sale después de intentarlo, anotalo como <b>duda</b> en tu carpeta y consultalo con tu docente antes de presentar el trabajo.</li></ul>
      <h3>Qué suelen observar los docentes</h3><p class="ayuda">Es orientativo: quien te evalúa es tu docente.</p>
      <ul>${oral.que_observan.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="fb info">Nada de lo que hagas acá se envía a tu docente. El trabajo lo presentás y lo defendés vos.</div></div>${siguiente()}`;
    enlazarSig(host);
    const st = ref('formato'); if (st.estado !== 'ok') { st.estado = 'ok'; guardarE(); marcarMenu('formato'); }
  }
  function seccionFormatoBio(host) {
    const partes = sec.filter(s => s.texto && !s.control);
    const nom = esc(tp._pj?.nombre || '');
    host.innerHTML = `<div class="tarjeta"><h2>🧭 Cómo es tu trabajo práctico</h2><div class="subrayado"></div>
      ${parr(tp.intro)}
      <h3>Lo que vas a entregar</h3>
      <ol><li><b>La biografía de ${nom}</b>, en inglés: ${partes.filter(s => s.id !== 'reglas').map(s => esc(s.titulo)).join(', ')}.</li>
        <li><b>"Mis reglas"</b>, en castellano: las reglas de inglés que usaste en la biografía, con ejemplos de tu texto.</li></ol>
      <p>En cada clase ya escribiste en tu carpeta un párrafo de esta historia. Ahora lo revisás, lo mejorás y lo pasás a tu trabajo práctico.</p>
      <p>Armar el trabajo práctico lleva más tiempo que una clase: calculá más de una hora y repartilo en varios días (por ejemplo, la carátula y un párrafo por día).</p>
      <div class="destacado"><h4>Antes de pasar cada párrafo a tu trabajo</h4><ul style="margin:0">
        <li>Releé en tu carpeta el párrafo de la clase.</li>
        <li>Subrayá con un color cada verbo y fijate si está en el tiempo que corresponde.</li>
        <li>Corregí y completá lo que haga falta. Recién ahí escribilo en tu trabajo práctico.</li></ul></div>
      ${tp.practica ? '<p>Además, vas a practicar <b>ejercicios</b> como los que te pueden pedir que resuelvas en el momento de presentar.</p>' : ''}
      <h3>Para que quede bien</h3>
      <ul><li>Escribí la biografía en <b>tercera persona</b>: ${'<i>she lives…</i>, <i>he played…</i>'}.</li><li>Cada párrafo usa el tiempo verbal de su tema.</li><li>Agregá detalles que inventes vos: así el texto es tuyo.</li><li>Trabajo prolijo: hojas aparte, letra clara y todo en orden.</li><li>Si algo no te sale después de intentarlo, anotalo como <b>duda</b> y consultalo con tu docente antes de presentar el trabajo.</li></ul>
      <h3>Qué suelen observar los docentes</h3><p class="ayuda">Es orientativo: quien te evalúa es tu docente.</p>
      <ul>${oral.que_observan.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="fb info">Nada de lo que hagas acá se envía a tu docente. El trabajo lo presentás y lo defendés vos.</div></div>${siguiente()}`;
    enlazarSig(host);
    const st = ref('formato'); if (st.estado !== 'ok') { st.estado = 'ok'; guardarE(); marcarMenu('formato'); }
  }
  function seccionParrafo(host, s) {
    const clase = clases[s.contenido?.id];
    const c3 = clase?.capsulas?.[clase.capsulas.length - 1];
    const tituloCarpeta = c3?.carpeta?.titulo_hoja || c3?.titulo;
    const aviso = c3 ? `<div class="destacado" style="margin:0 0 12px"><h4>📒 Partí de lo que ya escribiste</h4>
      <p style="margin:0">Buscá en tu carpeta el párrafo con el título <b>"${esc(tituloCarpeta)}"</b>. Revisalo, mejoralo con las preguntas de abajo y pasalo a tu trabajo práctico.</p></div>` : '';
    host.innerHTML = `<div class="tarjeta">${cab(s)}${aviso}<div id="esc"></div></div>${siguiente()}`;
    escritura(host.querySelector('#esc'), s.id, s.titulo, s.cfg); enlazarSig(host);
  }
  function seccionReglas(host, s) {
    const guia = sel.filter(id => s.cfg.por_contenido[id]).sort((a, b) => ordenBio.indexOf(a) - ordenBio.indexOf(b)).map(id => s.cfg.por_contenido[id]);
    host.innerHTML = `<div class="tarjeta">${cab(s)}<div id="esc"></div></div>${siguiente()}`;
    escritura(host.querySelector('#esc'), s.id, s.titulo, s.cfg, { guia }); enlazarSig(host);
  }
  function seccionEscribir(host, s) {
    host.innerHTML = `<div class="tarjeta">${cab(s)}<div id="esc"></div></div>${siguiente()}`;
    escritura(host.querySelector('#esc'), s.id, s.titulo, s.cfg); enlazarSig(host);
  }
  function seccionDesarrollo(host, s) {
    const clase = clases[s.contenido.id];
    const carpeta = clase ? `<div class="destacado" style="margin:0 0 12px"><h4>📒 Usá lo que escribiste en tu carpeta</h4>
      <p style="margin:0">En cada parte de esta clase hiciste una actividad en tu carpeta. Usala como base: ahora vas a unir todo en un solo texto ordenado, que se entienda de principio a fin.</p></div>` : '';
    host.innerHTML = `<div class="tarjeta">${cab(s)}${carpeta}<div id="esc"></div></div>${siguiente()}`;
    escritura(host.querySelector('#esc'), s.id, s.titulo, s.cfg); enlazarSig(host);
  }
  function seccionIntegracion(host, s) {
    const g = tp.integracion;
    let preguntas;
    if (sel.length >= 2) {
      preguntas = [];
      for (let a = 0; a < sel.length; a++) for (let b = a + 1; b < sel.length; b++) {
        const q = g.pares[`${sel[a]}|${sel[b]}`] || g.pares[`${sel[b]}|${sel[a]}`];
        if (q) preguntas.push(q);
      }
    } else preguntas = g.individual[sel[0]] || [];
    host.innerHTML = `<div class="tarjeta">${cab(s)}${parr(sel.length >= 2 ? g.intro : g.intro_uno)}
      <div class="consejo" style="margin-bottom:6px"><h4>Preguntas para integrar ${sel.length >= 2 ? 'los contenidos que elegiste' : 'las partes de tu contenido'}</h4><ul>${preguntas.map(q => `<li>${md(q)}</li>`).join('')}</ul></div>
      <div class="consejo"><h4>Preguntas que sirven siempre</h4><ul>${g.generales.map(q => `<li>${md(q)}</li>`).join('')}</ul></div>
      <div id="esc"></div></div>${siguiente()}`;
    escritura(host.querySelector('#esc'), 'integracion', s.titulo, g, {
      instruccion: sel.length >= 2
        ? 'Escribí un texto que conecte tus contenidos: elegí al menos dos de las preguntas de arriba y respondelas en un solo texto, mostrando qué relación hay entre los temas (causas, consecuencias, semejanzas o en qué se usa uno para entender el otro).'
        : 'Escribí un texto que conecte las partes de tu contenido: elegí al menos dos de las preguntas de arriba y respondelas en un solo texto, mostrando cómo se relacionan.',
      guia: [], modelo: sel.length >= 2 ? g.modelo : g.modelo_uno,
    });
    enlazarSig(host);
  }
  function seccionRealidad(host, s) {
    const r = tp.realidad;
    const items = sel.map(id => ({ c: contenidos.find(c => c.id === id), q: r.por_contenido[id] })).filter(x => x.q);
    host.innerHTML = `<div class="tarjeta">${cab(s)}${parr(r.intro)}
      <div class="consejo-grid" style="margin-bottom:6px">${items.map(x => `<div class="consejo"><h4>${esc(x.c.titulo)}</h4><p style="margin:0 0 6px;font-weight:700">${md(x.q.pregunta)}</p><ul>${x.q.ideas.map(i => `<li>${md(i)}</li>`).join('')}</ul></div>`).join('')}</div>
      <div id="esc"></div></div>${siguiente()}`;
    escritura(host.querySelector('#esc'), 'realidad', s.titulo, r, {
      instruccion: items.length > 1
        ? 'Escribí cómo aparecen hoy los temas de tu trabajo: respondé la pregunta de cada contenido que elegiste (un párrafo por contenido), con un ejemplo concreto del presente. El modelo de abajo sirve para cada párrafo.'
        : 'Escribí cómo aparece hoy el tema de tu trabajo: respondé la pregunta de arriba con un ejemplo concreto del presente.',
      guia: [],
    });
    enlazarSig(host);
  }
  function seccionPractica(host, s) {
    const p = tp.practica;
    const bloques = sel.flatMap(id => (p.por_contenido[id] || []).map((b, k) => ({ b, key: `${id}-${k}`, c: contenidos.find(c => c.id === id) })));
    const st = ref('practica'); st.bloques ??= {};
    host.innerHTML = `<div class="tarjeta">${cab(s)}${parr(p.intro)}
      <div class="consejo" style="margin-bottom:16px"><h4>Cuando te pidan resolver un ejercicio</h4><ul>${p.consejos.map(x => `<li>${md(x)}</li>`).join('')}</ul></div>
      <div id="ejs"></div></div>${siguiente()}`;
    const prog = () => {
      const n = bloques.filter(x => ref('practica').bloques?.[x.key]).length;
      if (n === bloques.length && ref('practica').estado !== 'ok') { e = leer(); ref('practica').estado = 'ok'; guardarE(); marcarMenu('practica'); }
    };
    let ultimo = '';
    bloques.forEach(x => {
      if (x.c.titulo !== ultimo) { host.querySelector('#ejs').insertAdjacentHTML('beforeend', `<h3 style="margin-top:18px">${esc(x.c.titulo)}</h3>`); ultimo = x.c.titulo; }
      const w = document.createElement('div'); w.className = 'bloque'; host.querySelector('#ejs').appendChild(w);
      const yaResuelto = !!ref('practica').bloques?.[x.key];
      renderBloque(w, x.b, { resuelto: yaResuelto, marcar: () => { e = leer(); (ref('practica').bloques ??= {})[x.key] = true; guardarE(); prog(); conAudio(w, x.b, true); } });
      if (yaResuelto) conAudio(w, x.b, false);
    });
    prog(); enlazarSig(host);
  }
  // Ejercicios: al resolverlo se lee la oración completa; el botón queda como "Volver a escuchar"
  function conAudio(w, b, leerYa) {
    const oracion = b.oracion; if (!oracion) return;
    let btn = w.querySelector('#ok');
    if (btn) { const nuevo = btn.cloneNode(false); btn.replaceWith(nuevo); btn = nuevo; }
    else {
      btn = w.querySelector('.volver-escuchar');
      if (!btn) { btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn chico volver-escuchar'; btn.style.marginTop = '10px'; w.querySelector('.interactivo').appendChild(btn); }
    }
    const listo = () => { btn.disabled = false; btn.textContent = '🔊 Volver a escuchar'; };
    let reloj;
    const leerla = () => {
      btn.disabled = true; btn.textContent = '🔊 Escuchando…';
      clearTimeout(reloj); reloj = setTimeout(listo, 2500 + oracion.length * 120);   // por si el navegador no avisa que terminó
      hablar(oracion, { ritmo: RITMO, alTerminar: () => { clearTimeout(reloj); listo(); } });
    };
    btn.onclick = leerla;
    if (leerYa) leerla(); else listo();
  }
  function seccionConsejos(host, s) {
    const partes = bio ? [{ titulo: `La biografía de ${tp._pj?.nombre || ''} (la leés en voz alta, en inglés)` }, { titulo: '"Mis reglas" (las explicás en castellano, con ejemplos de tu biografía)' }] : sec.filter(x => x.texto);
    host.innerHTML = `<div class="tarjeta">${cab(s)}
      ${bio ? `<p>Presentar y defender tu trabajo es una habilidad que se entrena. Vas a presentar dos cosas: primero <b>leés en voz alta la biografía de ${esc(tp._pj?.nombre || '')}</b>, en inglés, y después <b>explicás en castellano "Mis reglas"</b>, con ejemplos de tu texto.</p>`
        : '<p>Presentar y defender tu trabajo es una habilidad que se entrena. La buena noticia: <b>tu trabajo ya tiene el orden de tu exposición</b>. No hace falta armar nada nuevo: presentalo en el mismo orden en que lo escribiste.</p>'}
      <div class="destacado" style="margin-bottom:16px"><h4>El orden de tu presentación</h4><ol style="margin:0">${partes.map(x => `<li>${esc(x.titulo)}</li>`).join('')}</ol></div>
      <div class="consejo-grid">${oral.consejos.map(c => `<div class="consejo"><h4>${c.icono} ${esc(c.titulo)}</h4><ul>${c.items.map(i => `<li>${md(i)}</li>`).join('')}</ul></div>`).join('')}</div>
      <div class="copiado"><input type="checkbox" id="leido" ${ref('consejos').estado === 'ok' ? 'checked' : ''}><label for="leido">Ya leí los consejos</label></div></div>${siguiente()}`;
    if (bio && tp._pj) montarLector(tp._pj);
    host.querySelector('#leido').onchange = ev => { e = leer(); ref('consejos').estado = ev.target.checked ? 'ok' : 'pendiente'; guardarE(); marcarMenu('consejos', ev.target.checked ? '✓' : ''); };
    enlazarSig(host);
  }
  function seccionSimulacro(host, s) {
    // Pocas preguntas por tanda, según cuántos contenidos eligió: de 2 a 5 sobre los contenidos y de 1 a 3 integradoras.
    // Con más de un contenido, "Otras preguntas" muestra otra tanda del mismo tamaño con el resto de las preguntas.
    const n = sel.length;
    const deContenido = [], resto = [], porNivel = ['Básica', 'Media'];
    if (bio) {
      // biografía: una pregunta por contenido, alternando una en inglés sobre el personaje y una sobre las reglas
      ordenBio.forEach((id, k) => {
        const qs = tp.preguntas.filter(p => p.contenido === id && p.nivel !== 'Integradora');
        const q = qs.find(p => p.nivel === porNivel[k % 2]) || qs[0];
        if (q) deContenido.push(q);
        resto.push(...qs.filter(p => p !== q));
      });
    } else for (const nivel of porNivel) for (const id of sel)
      deContenido.push(...tp.preguntas.filter(p => p.contenido === id && p.nivel === nivel));
    const cantC = Math.min(5, Math.max(2, n + 1)), cantI = Math.min(3, Math.max(1, n));
    const generales = tp.preguntas.filter(p => p.contenido === 'general');
    const propias = tp.preguntas.filter(p => sel.includes(p.contenido) && p.nivel === 'Integradora');
    // con un solo contenido no tiene sentido "elegí dos temas"
    const integradoras = (n >= 2 ? [generales[0], ...propias, ...generales.slice(1)] : [...propias, ...generales.slice(1)]).filter(Boolean);
    const primera = [...deContenido.slice(0, cantC), ...integradoras.slice(0, cantI)];
    const tam = primera.length;
    const pool = [...primera, ...[...deContenido.slice(cantC), ...resto, ...integradoras.slice(cantI)].filter((p, i, xs) => !primera.includes(p) && xs.indexOf(p) === i)];
    const totalTandas = n >= 2 ? Math.max(1, Math.ceil(pool.length / tam)) : 1;
    const tanda = k => { const ini = k * tam; const t = pool.slice(ini, ini + tam); let j = 0; while (t.length < tam && j < pool.length) { if (!t.includes(pool[j])) t.push(pool[j]); j++; } return t; };
    const sim = () => T().simulacro;
    let k = Math.min(T().simTanda || 0, totalTandas - 1);
    host.innerHTML = `<div class="tarjeta">${cab(s)}
      <p>Estas son preguntas del tipo que pueden hacerte cuando defiendas tu trabajo. Para cada una: <b>respondé en voz alta</b>, como si estuvieras frente a tu docente. Después mirá la respuesta orientadora y fijate qué ideas te faltaron. Con 🔊 podés escuchar la pregunta y la respuesta.</p>
      <p class="ayuda" id="prog"></p><div id="lista"></div>
      ${totalTandas > 1 ? '<div class="acciones no-print otras-preg"><button class="btn sec" id="otras" type="button">🔄 Otras preguntas</button><span class="ayuda" id="tanda-n"></span></div>' : ''}</div>${siguiente()}`;
    const lista = host.querySelector('#lista');
    function pintarTanda() {
      const preguntas = tanda(k);
      const hechas = () => preguntas.filter(p => sim()[p.id]?.hecha).length;
      const prog = () => { host.querySelector('#prog').innerHTML = `<b>Practicaste ${hechas()} de ${preguntas.length} preguntas.</b>`; };
      if (totalTandas > 1) host.querySelector('#tanda-n').textContent = `Tanda ${k + 1} de ${totalTandas}`;
      lista.innerHTML = '';
      preguntas.forEach(p => {
        const d = document.createElement('div'); const est = sim()[p.id] || {};
        d.className = 'pregunta-trib' + (est.hecha ? ' hecha' : '');
        // Las preguntas en inglés se escuchan primero, sin verlas escritas, como en la defensa
        const enIngles = bio && !/[áéíóúñ¿¡]/i.test(p.pregunta) && (p.pregunta.match(/\b(what|where|when|who|how|does|did|is|are|has|have|your|you)\b/gi) || []).length >= 2;
        d.innerHTML = `<div class="nivel">${esc(p.nivel)}</div>
          ${enIngles ? `<p class="ayuda" style="margin:4px 0">Escuchá la pregunta en inglés y respondé en voz alta. Si no la entendés, escuchala de nuevo antes de leerla.</p><div class="q" hidden>${md(p.pregunta)}</div>` : `<div class="q">${md(p.pregunta)}</div>`}
          <div class="acciones" style="margin-top:8px"><button class="btn sec chico" data-a="oir" type="button">🔊 Escuchar la pregunta</button>${enIngles ? '<button class="btn sec chico" data-a="leer" type="button">Ver la pregunta</button>' : ''}<button class="btn sec chico" data-a="ver" type="button">Ver respuesta orientadora</button></div><div class="oz"></div>
          <div class="copiado"><input type="checkbox" id="sim-${esc(p.id)}" ${est.hecha ? 'checked' : ''}><label for="sim-${esc(p.id)}">Ya la practiqué en voz alta</label></div>`;
        lista.appendChild(d);
        const oz = d.querySelector('.oz');
        d.querySelector('[data-a=oir]').onclick = () => hablarMixto(p.pregunta);
        d.querySelector('[data-a=leer]')?.addEventListener('click', ev => { const q = d.querySelector('.q'); q.hidden = !q.hidden; ev.target.textContent = q.hidden ? 'Ver la pregunta' : 'Ocultar la pregunta'; });
        d.querySelector('[data-a=ver]').onclick = () => {
          oz.innerHTML = oz.innerHTML ? '' : `<div class="fb info"><b>Respuesta orientadora:</b> ${md(p.orientacion)}<br><button class="btn sec chico" data-a="oir-r" type="button" style="margin:8px 0 4px">🔊 Escuchar la respuesta</button><br><span class="ayuda">No la memorices: compará qué ideas te faltaron y volvé a decirla con tus palabras, en voz alta.</span></div>`;
          oz.querySelector('[data-a=oir-r]')?.addEventListener('click', () => hablarMixto(p.orientacion));
        };
        d.querySelector('input').onchange = ev => {
          e = leer(); sim()[p.id] = { ...(sim()[p.id] || {}), hecha: ev.target.checked }; d.classList.toggle('hecha', ev.target.checked);
          ref('simulacro').estado = hechas() >= preguntas.length ? 'ok' : 'pendiente'; guardarE(); prog();
          marcarMenu('simulacro', hechas() >= preguntas.length ? '✓' : '');
        };
      });
      prog();
    }
    host.querySelector('#otras')?.addEventListener('click', () => {
      window.speechSynthesis?.cancel();
      k = (k + 1) % totalTandas; e = leer(); T().simTanda = k; guardarE();
      pintarTanda(); lista.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    pintarTanda(); enlazarSig(host);
  }
  function seccionFinal(host) {
    e = leer();
    const partes = sec.filter(s => s.texto && !s.control);
    const chk = ref('final'); chk.check ??= {};
    host.innerHTML = `<div class="tarjeta"><h2>📒 Mi trabajo completo</h2><div class="subrayado"></div>
      <p class="ayuda no-print">Estas son las partes de tu trabajo, en el orden en que lo vas a presentar. Revisá que estén todas.</p>
      <div class="hoja-tp"><h2 style="margin-top:0">${esc(tp.titulo)}</h2>
      <ol class="indice-tp">${partes.map(s => `<li><b>${esc(s.titulo)}</b></li>`).join('')}</ol></div></div>
      <div class="tarjeta no-print"><h3>✅ Antes de presentar el Trabajo Práctico</h3><ul class="check-lista">${oral.antes_de_presentar.map((t, i) => `<li><input type="checkbox" id="pm${i}" ${chk.check[i] ? 'checked' : ''}><label for="pm${i}">${esc(t)}</label></li>`).join('')}</ul>
      <p class="ayuda">${hayLMS() ? 'Tu trabajo queda guardado en tu cuenta del aula: podés volver cuando quieras.' : 'Nada de esto se envía a tu docente.'} ¡Mucha suerte en febrero!</p>
      <div class="acciones"><a class="btn" href="index.html" id="fin">Finalizar</a></div></div>`;
    host.querySelector('#fin').addEventListener('click', () => { completarPaquete(); });   // en Moodle: guarda el avance (sin cerrar el intento)
    host.querySelectorAll('.check-lista input').forEach((i, k) => i.onchange = ev => { e = leer(); ref('final').check[k] = ev.target.checked; guardarE(); });
  }

  pintar();
}
