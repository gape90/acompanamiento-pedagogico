// Acompañamiento Pedagógico · Trabajo práctico y preparación para presentarlo y defenderlo
// El estudiante arma el TP parte por parte en hojas aparte (no en la carpeta de clases): en pantalla tiene la consigna, preguntas guía y un modelo con espacios.
// Nada queda bloqueado y nada se envía al docente. Se arma igual en todas las aulas (ver la skill del proyecto).
import { tituloCarpeta } from './estado.js';
import { leer, guardar, esc, md, tpDe, consignaHTML, completarPaquete } from './estado.js';
import { renderBloque, guiaHTML } from './motor.js';
import { MATERIA } from './config.js';

const parr = s => (s || '').split(/\n\n+/).map(p => `<p>${md(p)}</p>`).join('');
const AVISO_MODELO = 'Es solo una guía para que veas cómo se puede armar el texto. No hace falta completarlo tal cual ni usar todas sus frases: según tus temas, algunas no van a encajar. Las líneas punteadas marcan dónde iría lo que vos sabés. Escribilo a tu manera.';

// Pares de contenidos ordenados por cercanía en el programa: primero los vecinos, después a dos de distancia, y así.
export function paresPorCercania(sel) {
  const orden = [];
  for (let d = 1; d < sel.length; d++) for (let a = 0; a + d < sel.length; a++) orden.push([sel[a], sel[a + d]]);
  return orden;
}
// Cantidad de preguntas de integración: crece con los contenidos elegidos, con un máximo de 12.
export const cantidadIntegracion = (n, disponibles) => Math.min(12, disponibles, Math.max(n - 1, Math.round(n * 1.3)));

export function montarTP({ root, tp, oral, contenidos, clases = {}, espacio }) {
  let e = leer();
  const sel = contenidos.map(c => c.id);
  const sec = [
    { id: 'formato', tipo: 'info', icono: '🧭', titulo: 'Cómo es un buen trabajo práctico' },
    { id: 'caratula', tipo: 'caratula', icono: '🏷️', titulo: 'Carátula', escrita: true },
    { id: 'indice', tipo: 'indice', icono: '📑', titulo: 'Índice', escrita: true },
    { id: 'portada', tipo: 'escribir', icono: '📄', titulo: 'Introducción', cfg: tp.portada, texto: true },
    ...contenidos.filter(c => tp.desarrollo[c.id]).map(c => ({ id: 'des-' + c.id, tipo: 'desarrollo', icono: '📚', titulo: c.titulo, cfg: tp.desarrollo[c.id], contenido: c, texto: true })),
    { id: 'integracion', tipo: 'integracion', icono: '🔗', titulo: 'Integrar los contenidos', texto: true },
    { id: 'realidad', tipo: 'realidad', icono: '🌎', titulo: 'Relacionar con la realidad', texto: true },
    { id: 'conclusion', tipo: 'escribir', icono: '🏁', titulo: 'Conclusión', cfg: tp.conclusion, texto: true },
    ...(tp.practica ? [{ id: 'practica', tipo: 'practica', icono: '✏️', titulo: 'Ejercicios para resolver al presentar' }] : []),
    { id: 'consejos', tipo: 'consejos', icono: '🎤', titulo: 'Consejos para presentar y defender tu trabajo' },
    { id: 'simulacro', tipo: 'simulacro', icono: '🗣️', titulo: 'Simulacro de la defensa' },
    { id: 'final', tipo: 'final', icono: '📒', titulo: 'Mi trabajo completo' },
  ];
  const escritas = sec.filter(s => s.escrita || s.texto);     // lo que va en el trabajo, en orden
  const T = () => tpDe(e, espacio);
  const guardarE = () => guardar(e);
  const ref = id => (T().secciones[id] ??= { estado: 'pendiente' });
  // La primera vez abre en "Cómo es un buen trabajo práctico"; después, en la última parte que abrió
  let actual = sec.some(s => s.id === T().ultima) ? T().ultima : 'formato';
  let menuAbierto = false;

  function pintar() {
    e = leer();
    T().ultima = actual;
    // cada parte queda registrada como vista al abrirla (para la barra de avance del recorrido)
    if (actual !== 'final') { const st = ref(actual); if (st.estado !== 'ok') st.estado = 'ok'; }
    guardarE();
    const vistas = sec.filter(s => s.id !== 'final' && T().secciones[s.id]?.estado === 'ok').length;
    const s = sec.find(x => x.id === actual);
    root.innerHTML = `<div class="clase-cab"><div class="eje-nombre">Trabajo práctico · presentación y defensa</div><h1>${esc(tp.titulo)}</h1><p>${esc(tp.intro)}</p>
      <div class="barra" style="background:rgba(255,255,255,.35);max-width:100%"><i style="width:${Math.round(vistas / (sec.length - 1) * 100)}%;background:#fff"></i></div></div>
      <div class="tp-layout"><nav class="tp-menu no-print ${menuAbierto ? 'abierto' : ''}" aria-label="Partes del trabajo">
        <button type="button" class="tp-menu-toggle" aria-expanded="${menuAbierto}"><span class="tp-menu-tit">☰ Partes del trabajo</span><span class="tp-menu-actual">${s.icono} ${esc(s.titulo)}</span></button>
        <div class="tp-menu-lista">${sec.map(x => `<button type="button" data-id="${x.id}" class="${x.id === actual ? 'activo' : ''}"><span>${x.icono}</span><span>${esc(x.titulo)}</span></button>`).join('')}</div>
      </nav><div id="secc"></div></div>`;
    root.querySelector('.tp-menu-toggle').onclick = () => { menuAbierto = !menuAbierto; pintar(); };
    root.querySelectorAll('.tp-menu-lista button').forEach(b => b.onclick = () => { actual = b.dataset.id; menuAbierto = false; pintar(); irAlContenido(); });
    const host = root.querySelector('#secc');
    ({ info: seccionFormato, caratula: seccionCaratula, indice: seccionIndice, escribir: seccionEscribir, desarrollo: seccionDesarrollo, integracion: seccionIntegracion,
       realidad: seccionRealidad, practica: seccionPractica, consejos: seccionConsejos, simulacro: seccionSimulacro, final: seccionFinal }[s.tipo])(host, s);
  }
  // En el celular, al elegir una parte la pantalla baja al contenido; en la compu, vuelve arriba
  const irAlContenido = () => {
    const movil = window.matchMedia('(max-width: 860px)').matches;
    const el = movil ? root.querySelector('#secc') : null;
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); else window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const siguiente = () => {
    const i = sec.findIndex(s => s.id === actual); const n = sec[i + 1];
    return n ? `<div class="acciones no-print"><button class="btn" id="sigsec">Siguiente: ${esc(n.titulo)} →</button></div>` : '';
  };
  const enlazarSig = host => host.querySelector('#sigsec')?.addEventListener('click', () => { const i = sec.findIndex(s => s.id === actual); actual = sec[i + 1].id; pintar(); irAlContenido(); });
  const cab = s => `<div class="titulo-seccion"><div class="chip-icono">${s.icono}</div><h2>${esc(s.titulo)}</h2></div><div class="subrayado"></div>`;
  const tituloArriba = (titulo, que = 'el desarrollo') => `<div class="destacado tp-titulo"><h4>Primero, el título${que === 'el desarrollo' ? ' del tema' : ''}</h4><p style="margin:0">Arriba de la página escribí <b>"${esc(titulo)}"</b> y debajo empezá ${que}.</p></div>`;

  /* ---- bloque genérico: consigna + preguntas guía + modelo con espacios → se escribe en la carpeta ---- */
  const lista = xs => xs.length <= 1 ? (xs[0] || '') : xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1];
  function escritura(host, cfg, { instruccion, guia, extra = '', modelo } = {}) {
    const ins = instruccion ?? cfg.instruccion;
    const mod = (modelo ?? cfg.modelo ?? '').replace('{temas}', lista(contenidos.map(c => `"${c.titulo}"`)));
    host.innerHTML = `<div class="carpeta" style="margin-top:12px">
      ${consignaHTML(ins)}
      ${guiaHTML({ ...cfg, guia: guia ?? cfg.guia, modelo: null })}${extra}
      ${mod ? `<div class="modelo-tp"><h4>📝 Un modelo para orientarte</h4><p class="ayuda">${AVISO_MODELO}</p>${parr(mod).replaceAll('……', '<span class="hueco-modelo" aria-label="espacio para completar"></span>')}</div>` : ''}</div>`;
  }

  /* ---- secciones ---- */
  function seccionFormato(host) {
    host.innerHTML = `<div class="tarjeta"><h2>🧭 Cómo es un buen trabajo práctico</h2><div class="subrayado"></div>
      <p>Tu trabajo práctico es lo que vas a <b>presentar y defender</b> en febrero. Se arma por partes y se escribe en hojas aparte, no en la carpeta de clases, porque es lo que vas a entregar. En cada parte vas a tener la consigna, preguntas que te ayudan y un modelo para orientarte.</p>
      <h3>Las partes que vas a escribir, en este orden</h3>
      <ol>${escritas.map(s => `<li><b>${esc(s.titulo)}</b></li>`).join('')}</ol>
      ${tp.practica ? '<p>Además, vas a practicar <b>ejercicios</b> como los que te pueden pedir que resuelvas en el momento de presentar.</p>' : ''}
      <h3>Para que quede bien</h3>
      <ul><li>Escribilo con <b>tus palabras</b>: copiar no demuestra que entendiste.</li><li>Usá lo que ya escribiste en tu carpeta en cada clase: es la base de tu trabajo.</li><li>Poné <b>ejemplos propios</b> y mostrá cómo pensás.</li><li>Hojas prolijas: título en cada parte, letra clara, páginas numeradas y todo en orden.</li><li>Si algo no te sale después de intentarlo, anotalo como <b>duda</b> y consultalo con tu docente antes de presentar el trabajo.</li></ul>
      <h3>Qué suelen observar los docentes</h3><p class="ayuda">Es orientativo: quien te evalúa es tu docente.</p>
      <ul>${oral.que_observan.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="fb info">Nada de lo que hagas acá se envía a tu docente. El trabajo lo presentás y lo defendés vos.</div></div>${siguiente()}`;
    enlazarSig(host);
  }
  function seccionCaratula(host, s) {
    host.innerHTML = `<div class="tarjeta">${cab(s)}
      <p>La carátula es la primera hoja de tu trabajo. Lleva:</p>
      <ul><li>el nombre de la escuela;</li><li>el espacio curricular;</li><li>el título: <b>"Trabajo práctico de ${esc(MATERIA.nombre)}"</b>;</li><li>tu nombre y apellido, tu curso y tu división;</li><li>el nombre de tu profesor o profesora;</li><li>el año.</li></ul>
      <p>Si tu escuela pide algún dato más, agregalo.</p>${caratulaHTML()}</div>${siguiente()}`;
    enlazarSig(host);
  }
  // Modelo de la carátula: una hoja como la que arma el estudiante a mano
  function caratulaHTML() {
    const fila = et => `<div class="car-fila"><span>${et}</span><span class="car-linea"></span></div>`;
    return `<div class="modelo-tp"><h4>📝 Un modelo para orientarte</h4>
      <p class="ayuda">Así puede quedar tu carátula. Hacela a mano, en una hoja aparte. Donde hay una línea punteada van tus datos.</p>
      <div class="hoja-car">
        <div class="car-escuela">${fila('Escuela:')}<div>${esc(MATERIA.nombre)}</div></div>
        <div class="car-centro"><p class="car-titulo">Trabajo práctico<br>de ${esc(MATERIA.nombre)}</p></div>
        <div class="car-pie">${fila('Estudiante:')}${fila('Curso y división:')}${fila('Profesor o profesora:')}${fila('Año:')}</div>
      </div></div>`;
  }
  function seccionIndice(host, s) {
    const partes = escritas.filter(x => x.id !== 'caratula' && x.id !== 'indice');
    host.innerHTML = `<div class="tarjeta">${cab(s)}
      <p>El índice va en una hoja aparte, después de la carátula. Tiene el nombre de cada parte, en orden, y al lado de qué página a qué página ocupa. Por ejemplo: "Introducción ........ páginas 3 a 4".</p>
      <div class="modelo-tp"><h4>📝 Así queda el índice de tu trabajo</h4>
        <ol class="indice-tp">${partes.map(x => `<li>${esc(x.titulo)} ........ páginas <span class="hueco-modelo corto" aria-label="desde"></span> a <span class="hueco-modelo corto" aria-label="hasta"></span></li>`).join('')}</ol></div>
      <div class="destacado" style="margin-top:14px"><h4>Los números van al final</h4><p style="margin:0">Ahora escribí solo los nombres de las partes. Cuando termines todo el trabajo, numerá todas las páginas, abajo y a la derecha, y recién entonces completá el índice.</p></div></div>${siguiente()}`;
    enlazarSig(host);
  }
  function seccionEscribir(host, s) {
    host.innerHTML = `<div class="tarjeta">${cab(s)}${tituloArriba(s.titulo, 'tu texto')}<div id="esc"></div></div>${siguiente()}`;
    escritura(host.querySelector('#esc'), s.cfg); enlazarSig(host);
  }
  function seccionDesarrollo(host, s) {
    const clase = clases[s.contenido.id];
    const carpeta = clase ? `<div class="destacado" style="margin:0 0 12px"><h4>📒 Buscá en tu carpeta estas actividades:</h4>
      <ul style="margin:4px 0 8px">${clase.capsulas.map((c, k) => `<li><b>${esc(tituloCarpeta(clase, k))}</b></li>`).join('')}</ul>
      <p style="margin:0">Usalas como base: ahora vas a unir todo en un solo texto ordenado, que se entienda de principio a fin.</p></div>` : '';
    host.innerHTML = `<div class="tarjeta">${cab(s)}${tituloArriba(s.titulo)}${carpeta}<div id="esc"></div></div>${siguiente()}`;
    escritura(host.querySelector('#esc'), s.cfg); enlazarSig(host);
  }
  function seccionIntegracion(host, s) {
    const g = tp.integracion;
    let preguntas;
    if (sel.length >= 2) {
      const disponibles = paresPorCercania(sel).map(([a, b]) => g.pares[`${a}|${b}`] || g.pares[`${b}|${a}`]).filter(Boolean);
      preguntas = disponibles.slice(0, cantidadIntegracion(sel.length, disponibles.length));
    } else preguntas = g.individual[sel[0]] || [];
    host.innerHTML = `<div class="tarjeta">${cab(s)}${tituloArriba(s.titulo, 'tu texto')}${parr(sel.length >= 2 ? g.intro : g.intro_uno)}
      <div class="consejo" style="margin-bottom:6px"><h4>Preguntas para integrar ${sel.length >= 2 ? 'los contenidos que elegiste' : 'las partes de tu contenido'}</h4><ul>${preguntas.map(q => `<li>${md(q)}</li>`).join('')}</ul></div>
      <div id="esc"></div></div>${siguiente()}`;
    escritura(host.querySelector('#esc'), g, {
      instruccion: sel.length >= 2
        ? 'Escribí un solo texto que responda todas las preguntas de arriba, mostrando qué relación hay entre tus temas: causas, consecuencias, semejanzas o en qué se usa uno para entender el otro.'
        : 'Escribí un solo texto que responda todas las preguntas de arriba, mostrando cómo se relacionan las partes de tu contenido.',
      guia: [], modelo: sel.length >= 2 ? g.modelo : g.modelo_uno,
    });
    enlazarSig(host);
  }
  function seccionRealidad(host, s) {
    const r = tp.realidad;
    const items = sel.map(id => ({ c: contenidos.find(c => c.id === id), q: r.por_contenido[id] })).filter(x => x.q);
    host.innerHTML = `<div class="tarjeta">${cab(s)}${tituloArriba(s.titulo, 'tu texto')}${parr(r.intro)}
      <div class="consejo-grid" style="margin-bottom:6px">${items.map(x => `<div class="consejo"><h4>${esc(x.c.titulo)}</h4><p style="margin:0 0 6px;font-weight:700">${md(x.q.pregunta)}</p><ul>${x.q.ideas.map(i => `<li>${md(i)}</li>`).join('')}</ul></div>`).join('')}</div>
      <div id="esc"></div></div>${siguiente()}`;
    escritura(host.querySelector('#esc'), r, {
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
      <p class="ayuda" id="pprog"></p><div id="ejs"></div></div>${siguiente()}`;
    const prog = () => {
      const n = bloques.filter(x => ref('practica').bloques[x.key]).length;
      host.querySelector('#pprog').innerHTML = `<b>Resolviste ${n} de ${bloques.length} ejercicios.</b> Hacelos también en tu carpeta, con el procedimiento completo.`;
    };
    let ultimo = '';
    bloques.forEach(x => {
      if (x.c.titulo !== ultimo) { host.querySelector('#ejs').insertAdjacentHTML('beforeend', `<h3 style="margin-top:18px">${esc(x.c.titulo)}</h3>`); ultimo = x.c.titulo; }
      const w = document.createElement('div'); w.className = 'bloque'; host.querySelector('#ejs').appendChild(w);
      renderBloque(w, x.b, { resuelto: !!ref('practica').bloques[x.key], marcar: () => { e = leer(); ref('practica').bloques[x.key] = true; guardarE(); prog(); } });
    });
    prog(); enlazarSig(host);
  }
  function seccionConsejos(host, s) {
    const partes = escritas;
    host.innerHTML = `<div class="tarjeta">${cab(s)}
      <div class="destacado" style="margin-bottom:16px"><h4>La carátula y el índice</h4><ul style="margin:0">
        <li>Revisá que la carátula tenga todos los datos y que el índice tenga las páginas de cada parte.</li>
        <li>Al empezar, mostrá la carátula y después el índice.</li>
        <li>Usá el índice para contar el orden de tu trabajo y para encontrar rápido cada parte si te preguntan algo.</li></ul></div>
      <p>Presentar y defender tu trabajo es una habilidad que se entrena. Tu trabajo ya tiene el orden de tu exposición: presentalo en el mismo orden en que lo escribiste.</p>
      <div class="destacado" style="margin-bottom:16px"><h4>El orden de tu presentación</h4><ol style="margin:0">${partes.map(x => `<li>${esc(x.titulo)}</li>`).join('')}</ol></div>
      <div class="consejo-grid">${oral.consejos.map(c => `<div class="consejo"><h4>${c.icono} ${esc(c.titulo)}</h4><ul>${c.items.map(i => `<li>${md(i)}</li>`).join('')}</ul></div>`).join('')}</div></div>${siguiente()}`;
    enlazarSig(host);
  }
  function seccionSimulacro(host, s) {
    // Cada tanda: de 2 a 5 preguntas sobre los contenidos y de 1 a 3 integradoras, según cuántos contenidos eligió
    const n = sel.length;
    const deContenido = [];
    for (const nivel of ['Básica', 'Media']) for (const id of sel) deContenido.push(...tp.preguntas.filter(p => p.contenido === id && p.nivel === nivel));
    const cantC = Math.min(5, Math.max(2, n + 1)), cantI = Math.min(3, Math.max(1, n));
    const generales = tp.preguntas.filter(p => p.contenido === 'general');
    const propias = tp.preguntas.filter(p => sel.includes(p.contenido) && p.nivel === 'Integradora');
    // con un solo contenido no tiene sentido "elegí dos temas"
    const integradoras = (n >= 2 ? [generales[0], ...propias, ...generales.slice(1)] : [...propias, ...generales.slice(1)]).filter(Boolean);
    const tandas = n > 1 ? Math.max(1, Math.ceil(Math.max(deContenido.length / cantC, integradoras.length / cantI))) : 1;
    const sim = () => (T().simulacro ??= {});
    const tanda = Math.min(sim()._tanda || 0, tandas - 1);
    const tomar = (xs, k, cant) => xs.length <= cant ? xs : Array.from({ length: cant }, (_, j) => xs[(k * cant + j) % xs.length]);
    const preguntas = [...tomar(deContenido, tanda, cantC), ...tomar(integradoras, tanda, cantI)];
    const hechas = () => preguntas.filter(p => sim()[p.id]?.hecha).length;
    host.innerHTML = `<div class="tarjeta">${cab(s)}
      <p>Estas son preguntas del tipo que pueden hacerte cuando defiendas tu trabajo. Para cada una: <b>respondé en voz alta</b>, como si estuvieras frente a tu docente. Después mirá la respuesta orientadora y fijate qué ideas te faltaron.</p>
      <p class="ayuda" id="prog"></p><div id="lista"></div>
      ${tandas > 1 ? `<div class="acciones sim-tandas no-print"><button type="button" class="btn sec" id="otras">🔄 Otras preguntas</button><span class="ayuda">tanda ${tanda + 1} de ${tandas}</span></div>` : ''}</div>${siguiente()}`;
    const prog = () => { host.querySelector('#prog').innerHTML = `<b>Practicaste ${hechas()} de ${preguntas.length} preguntas.</b>`; };
    const lista = host.querySelector('#lista');
    preguntas.forEach(p => {
      const d = document.createElement('div'); const est = sim()[p.id] || {};
      d.className = 'pregunta-trib' + (est.hecha ? ' hecha' : '');
      d.innerHTML = `<div class="nivel">${esc(p.nivel)}</div><div class="q">${md(p.pregunta)}</div>
        <div class="acciones" style="margin-top:8px"><button class="btn sec chico" data-a="ver">Ver respuesta orientadora</button></div><div class="oz"></div>
        <div class="copiado"><input type="checkbox" id="sim-${esc(p.id)}" ${est.hecha ? 'checked' : ''}><label for="sim-${esc(p.id)}">Ya la practiqué en voz alta</label></div>`;
      lista.appendChild(d);
      const oz = d.querySelector('.oz');
      d.querySelector('[data-a=ver]').onclick = () => {
        oz.innerHTML = oz.innerHTML ? '' : `<div class="fb info"><b>Respuesta orientadora:</b> ${md(p.orientacion)}<br><span class="ayuda">No la memorices: compará qué ideas te faltaron y volvé a decirla con tus palabras, en voz alta.</span></div>`;
      };
      d.querySelector('input').onchange = ev => {
        e = leer(); sim()[p.id] = { ...(sim()[p.id] || {}), hecha: ev.target.checked }; d.classList.toggle('hecha', ev.target.checked); guardarE(); prog();
      };
    });
    host.querySelector('#otras')?.addEventListener('click', () => {
      e = leer(); sim()._tanda = (tanda + 1) % tandas; guardarE(); pintar();
      root.querySelector('#secc').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    prog(); enlazarSig(host);
  }
  function seccionFinal(host) {
    e = leer();
    const chk = ref('final'); chk.check ??= {};
    host.innerHTML = `<div class="tarjeta"><h2>📒 Mi trabajo completo</h2><div class="subrayado"></div>
      <p class="ayuda no-print">Estas son las partes de tu trabajo. Revisá que estén todas.</p>
      <div class="hoja-tp"><h2 style="margin-top:0">${esc(tp.titulo)}</h2>
      <ol class="indice-tp">${escritas.map(s => `<li><b>${esc(s.titulo)}</b></li>`).join('')}</ol></div></div>
      <div class="tarjeta no-print"><h3>✅ Antes de presentar el Trabajo Práctico</h3><ul class="check-lista">${oral.antes_de_presentar.map((t, i) => `<li><input type="checkbox" id="pm${i}" ${chk.check[i] ? 'checked' : ''}><label for="pm${i}">${esc(t)}</label></li>`).join('')}</ul>
      <p class="ayuda">Nada de esto se envía a tu docente.</p>
      <div class="acciones"><a class="btn" href="index.html" id="fin">Finalizar</a></div></div>`;
    host.querySelector('#fin').addEventListener('click', () => { completarPaquete(); });   // en Moodle: guarda el avance (sin cerrar el intento)
    host.querySelectorAll('.check-lista input').forEach((i, k) => i.onchange = ev => { e = leer(); ref('final').check[k] = ev.target.checked; guardarE(); });
  }

  pintar();
}
