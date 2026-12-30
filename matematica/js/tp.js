// TUTORÍAS VIRTUALES · Trabajo práctico y preparación para presentarlo y defenderlo
// El alumno arma el TP parte por parte en su carpeta: en pantalla tiene la consigna, preguntas guía y un modelo con espacios.
// Cada espacio curricular tiene su propio TP. Nada se envía al docente.
import { leer, guardar, esc, md, tpDe, consignaHTML, hayLMS, nombreDelLMS, completarPaquete } from './estado.js';
import { confirmarAvance } from './aviso.js';
import { renderBloque, guiaHTML, tituloDeClase } from './motor.js';

const parr = s => (s || '').split(/\n\n+/).map(p => `<p>${md(p)}</p>`).join('');

export function montarTP({ root, tp, oral, contenidos, clases = {}, espacio }) {
  let e = leer();
  const sel = contenidos.map(c => c.id);
  const esMate = espacio === 'matematica';
  const conPractica = !!tp.practica && !tp.revision, practicaAntes = !!tp.practica?.despues_del_desarrollo;
  const secPractica = { id: 'practica', tipo: 'practica', icono: '✏️', titulo: tp.practica?.titulo || 'Ejercicios para resolver al presentar' };
  const sec = [
    { id: 'formato', tipo: 'info', icono: '🧭', titulo: 'Cómo es un buen trabajo práctico' },
    // Matemática: el trabajo es la carpeta ordenada (carátula, índice y revisión de cada clase) en lugar del desarrollo escrito de nuevo
    ...(tp.revision ? [{ id: 'caratula', tipo: 'caratula', icono: '🏷️', titulo: 'Carátula e índice', listado: ['Carátula', 'Índice'], cfg: tp.caratula, texto: true }] : []),
    { id: 'portada', tipo: 'escribir', icono: '📄', titulo: 'Introducción', cfg: tp.portada, texto: true },
    ...(tp.revision ? contenidos.filter(c => clases[c.id]).map(c => ({ id: 'rev-' + c.id, tipo: 'revision', icono: '📒', titulo: tituloDeClase(clases[c.id]), contenido: c, texto: true })) : contenidos.filter(c => tp.desarrollo[c.id]).map(c => ({ id: 'des-' + c.id, tipo: 'desarrollo', icono: '📚', titulo: 'Desarrollo: ' + c.titulo, cfg: tp.desarrollo[c.id], contenido: c, texto: true }))),
    ...(conPractica && practicaAntes ? [secPractica] : []),
    ...(tp.integracion ? [{ id: 'integracion', tipo: 'integracion', icono: '🔗', titulo: 'Integrar los contenidos', texto: true }] : []),
    ...(tp.realidad ? [{ id: 'realidad', tipo: 'realidad', icono: '🌎', titulo: 'Relacionar con la realidad', texto: true }] : []),
    { id: 'conclusion', tipo: tp.revision ? 'conclusion' : 'escribir', icono: '🏁', titulo: 'Conclusión', cfg: tp.conclusion, texto: true },
    ...(conPractica && !practicaAntes ? [secPractica] : []),
    ...(tp.revision ? [] : [{ id: 'consejos', tipo: 'consejos', icono: '🎤', titulo: 'Consejos para presentar y defender tu trabajo' }]),
    { id: 'simulacro', tipo: 'simulacro', icono: '🗣️', titulo: 'Simulacro de la defensa' },
    { id: 'final', tipo: 'final', icono: '📒', titulo: 'Mi trabajo completo' },
  ];
  const T = () => tpDe(e, espacio);
  // títulos para las listas de partes del trabajo (la sección de carátula e índice son dos hojas)
  const listaPartes = () => sec.filter(x => x.texto).flatMap(x => (x.listado || [x.titulo]).map(t => ({ ...x, titulo: t })));
  const hecho = id => { const s = T().secciones[id]; return !!s && (s.estado === 'ok' || s.estado === 'duda'); };
  let actual = sec.find(s => s.id !== 'final' && !hecho(s.id))?.id || 'final';
  const guardarE = () => guardar(e);
  const ref = id => (T().secciones[id] ??= { estado: 'pendiente', texto: '', copiado: false, intentos: 0 });

  function pintar() {
    e = leer();
    const total = sec.length - 1;
    const hechas = sec.filter(s => s.id !== 'final' && hecho(s.id)).length;
    root.innerHTML = `<div class="clase-cab"><div class="eje-nombre">Trabajo práctico · presentación y defensa</div><h1>${esc(tp.titulo)}</h1><p>${esc(tp.intro)}</p>
      <div class="barra" style="background:rgba(255,255,255,.35);max-width:100%"><i style="width:${Math.round(hechas / total * 100)}%;background:#fff"></i></div></div>
      <div class="tp-layout"><nav class="tp-menu no-print" aria-label="Partes del trabajo">${sec.map(s => {
        const h = hecho(s.id), d = T().secciones[s.id]?.estado === 'duda';
        return `<button data-id="${s.id}" class="${s.id === actual ? 'activo' : ''}"><span>${s.icono}</span><span>${esc(s.titulo)}</span><span class="estado">${d ? '⚑' : h ? '✓' : ''}</span></button>`;
      }).join('')}</nav><div id="secc"></div></div>`;
    // En el celular el menú es una fila que se desliza: se centra la parte activa
    const act = root.querySelector('.tp-menu button.activo'), menu = root.querySelector('.tp-menu');
    if (act && menu.scrollWidth > menu.clientWidth) menu.scrollLeft = act.offsetLeft - (menu.clientWidth - act.offsetWidth) / 2;
    root.querySelectorAll('.tp-menu button').forEach(b => b.onclick = () => { actual = b.dataset.id; pintar(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    const s = sec.find(x => x.id === actual);
    const host = root.querySelector('#secc');
    faltaFn = () => (s.texto && !hecho(s.id) ? 1 : 0);
    ({ info: seccionFormato, conclusion: seccionConclusion, caratula: seccionCaratula, revision: seccionRevision, escribir: seccionEscribir, desarrollo: seccionDesarrollo, integracion: seccionIntegracion, realidad: seccionRealidad, practica: seccionPractica, consejos: seccionConsejos, simulacro: seccionSimulacro, final: seccionFinal }[s.tipo])(host, s);
  }
  const siguiente = () => {
    const i = sec.findIndex(s => s.id === actual); const n = sec[i + 1];
    return n ? `<div class="acciones no-print"><button class="btn" id="sigsec">Siguiente: ${esc(n.titulo)} →</button></div>` : '';
  };
  // "Siguiente" nunca se deshabilita: si falta marcar algo de la sección, avisa y el estudiante decide
  let faltaFn = () => 0;
  const enlazarSig = host => host.querySelector('#sigsec')?.addEventListener('click', async () => {
    if (!(await confirmarAvance(faltaFn()))) return;
    const i = sec.findIndex(s => s.id === actual); actual = sec[i + 1].id; pintar(); window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  const marcarMenu = (id, txt = '✓') => { const el = root.querySelector(`[data-id="${id}"] .estado`); if (el) el.textContent = txt; };
  const cab = s => `<div class="titulo-seccion"><div class="chip-icono">${s.icono}</div><h2>${esc(s.titulo)}</h2></div><div class="subrayado"></div>`;

  /* ---- bloque genérico: consigna + preguntas guía + modelo con espacios → se escribe en la carpeta ---- */
  const lista = xs => xs.length <= 1 ? (xs[0] || '') : xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1];
  function escritura(host, id, titulo, cfg, { instruccion, guia, extra = '', modelo } = {}) {
    const st = ref(id);
    const ins = instruccion ?? cfg.instruccion;
    const mod = (modelo ?? cfg.modelo ?? '').replace('{temas}', lista(contenidos.map(c => `"${c.titulo}"`)));
    host.innerHTML = `<div class="carpeta" style="margin-top:12px"><h3>📒 ${esc(titulo)}</h3>
      ${tp.revision ? '' : '<p class="carpeta-intro">Esta parte la escribís en tu carpeta, con tus palabras. Tu profesor o profesora la va a corregir.</p>'}
      ${consignaHTML(ins)}
      ${guiaHTML({ ...cfg, guia: guia ?? cfg.guia, modelo: null })}${extra}
      ${cfg.ejemplo ? `<div class="ejemplo ejemplo-tp"><h4 style="margin:0 0 4px">Un ejemplo</h4>${parr(cfg.ejemplo)}</div>` : ''}
      ${mod ? `<div class="modelo-tp"><h4>📝 Un modelo para orientarte</h4><p class="ayuda">Así podría quedar tu texto. Donde hay una línea punteada va lo que vos sabés: completalo con tus palabras. Es solo una guía: podés armarlo a tu manera.</p>${parr(mod).replaceAll('……', '<span class="hueco-modelo" aria-label="espacio para completar"></span>')}</div>` : ''}
      <div class="copiado"><input type="checkbox" id="chk" ${st.estado === 'ok' ? 'checked' : ''}><label for="chk">Ya lo escribí en mi carpeta</label></div></div>`;
    host.querySelector('#chk').onchange = ev => {
      e = leer(); const s2 = ref(id); s2.estado = ev.target.checked ? 'ok' : 'pendiente'; s2.copiado = ev.target.checked; s2.titulo = titulo; guardarE();
      marcarMenu(id, ev.target.checked ? '✓' : '');
    };
  }

  /* ---- secciones ---- */
  function seccionFormato(host) {
    const partes = listaPartes();
    host.innerHTML = `<div class="tarjeta"><h2>🧭 Cómo es un buen trabajo práctico</h2><div class="subrayado"></div>
      <p>Tu trabajo práctico es lo que vas a <b>presentar y defender</b> en febrero. ${tp.revision ? 'En Matemática, tu trabajo es <b>tu carpeta ordenada</b>: lo que respondiste y resolviste en cada clase, más una carátula, un índice, una introducción y una conclusión en hojas nuevas. No tenés que escribir todo de nuevo: vas a revisar lo que hiciste en cada clase y completar o corregir lo que haga falta.' : 'Se arma por partes y se escribe en tu carpeta: en cada parte vas a tener la consigna, preguntas que te ayudan y un modelo para orientarte.'}</p>
      <h3>Las partes de tu trabajo (y el orden en que lo vas a presentar)</h3>
      <ol>${partes.map(s => `<li><b>${esc(s.titulo)}</b></li>`).join('')}</ol>
      ${conPractica ? '<p>Además, vas a practicar <b>ejercicios</b> como los que te pueden pedir que resuelvas en el momento de presentar.</p>' : ''}
      <h3>Para que quede bien</h3>
      <ul>${tp.revision ? '<li>No borres lo que ya hiciste: si algo está mal, escribí la corrección al lado y en otro color. Así tu docente ve cómo lo resolviste.</li><li>En cada ejercicio tienen que verse <b>todos los pasos</b>, no solo el resultado.</li>' : '<li>Escribilo con <b>tus palabras</b>: copiar no demuestra que entendiste.</li><li>Usá lo que ya escribiste en tu carpeta en cada clase: es la base de tu trabajo.</li><li>Poné <b>ejemplos propios</b> y mostrá cómo pensás.</li>'}<li>Carpeta prolija: título en cada parte, letra clara y todo en orden.</li><li>Si algo no te sale después de intentarlo, anotalo como <b>duda</b> en tu carpeta y consultalo con tu docente antes de presentar el trabajo.</li></ul>
      ${tp.revision ? '' : `<h3>Qué suelen observar los docentes</h3><p class="ayuda">Es orientativo: quien te evalúa es tu docente.</p>
      <ul>${oral.que_observan.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`}
      <div class="fb info">Nada de lo que hagas acá se envía a tu docente. El trabajo lo presentás y lo defendés vos.</div></div>${siguiente()}`;
    enlazarSig(host);
    const st = ref('formato'); if (st.estado !== 'ok') { st.estado = 'ok'; guardarE(); marcarMenu('formato'); }
  }
  function seccionCaratula(host, s) {
    const indice = listaPartes().map(x => `<li>${esc(x.titulo)}</li>`).join('');
    host.innerHTML = `<div class="tarjeta">${cab(s)}<div id="esc"></div></div>${siguiente()}`;
    escritura(host.querySelector('#esc'), s.id, s.titulo, s.cfg, {
      extra: `<div class="consejo" style="margin-top:10px"><h4>Las partes de tu trabajo, en orden</h4><ol style="margin:0">${indice}</ol></div>` });
    enlazarSig(host);
  }
  // "(Para encontrar la respuesta, tenés que haber resuelto…)" solo se muestra en la clase, no en el trabajo práctico
  const sinIndicacion = q => q.replace(/\s*\((Para encontrar|Fijate)[^)]*\)\s*$/, '');
  function seccionRevision(host, s) {
    const clase = clases[s.contenido.id], r = tp.revision;
    const desplegable = (n, sing, plur, items) => n ? `<div class="rev-fila"><span>${n} ${n === 1 ? sing : plur}</span><button class="btn chico suave" type="button" data-ver aria-expanded="false">Ver</button></div>
      <ol class="rev-lista oculto">${items.map(x => `<li>${md(x)}</li>`).join('')}</ol>` : '';
    host.innerHTML = `<div class="tarjeta">${cab(s)}${parr(r.intro)}
      <div class="titulo-carpeta"><p>El título de esta clase en tu carpeta, destacado:</p><p class="titulo-copiar">${esc(tituloDeClase(clase))}</p></div>
      <h3>Lo que tiene que estar en tu carpeta</h3>
      <ul class="rev-partes">${clase.capsulas.map((cap, k) => `<li><b>Parte ${k + 1}: ${esc(cap.titulo)}</b>
        ${desplegable((cap.carpeta?.guia || []).length, 'pregunta', 'preguntas', (cap.carpeta?.guia || []).map(sinIndicacion))}
        ${desplegable((cap.carpeta?.ejercicios || []).length, 'ejercicio', 'ejercicios', (cap.carpeta?.ejercicios || []).map(x => x.consigna))}</li>`).join('')}
        ${(clase.vocabulario || []).length ? `<li><b>Mis palabras clave:</b> ${clase.vocabulario.map(v => esc(v.palabra)).join(', ')}.</li>` : ''}</ul></div>${siguiente()}`;
    host.querySelectorAll('[data-ver]').forEach(b => b.onclick = () => {
      const l = b.parentElement.nextElementSibling, oculto = l.classList.toggle('oculto');
      b.textContent = oculto ? 'Ver' : 'Ocultar'; b.setAttribute('aria-expanded', String(!oculto));
    });
    const st = ref(s.id); if (st.estado !== 'ok') { e = leer(); ref(s.id).estado = 'ok'; guardarE(); marcarMenu(s.id); }
    enlazarSig(host);
  }
  // Matemática: la conclusión tiene tres puntos; el 2 sugiere situaciones de los temas elegidos y el 3 aparece con dos temas o más
  function seccionConclusion(host, s) {
    const c = tp.conclusion, o = c.olvidar, r = c.realidad, rel = c.relacion;
    const sug = sel.map(id => ({ t: contenidos.find(x => x.id === id)?.titulo, q: r.por_contenido[id] })).filter(x => x.q);
    let par = null;
    for (let a = 0; a < sel.length && !par; a++) for (let b = a + 1; b < sel.length && !par; b++) {
      const k1 = `${sel[a]}|${sel[b]}`, k2 = `${sel[b]}|${sel[a]}`;
      if (rel.ejemplos[k1]) par = k1; else if (rel.ejemplos[k2]) par = k2;
    }
    const bloque = (titulo, texto, resto = '') => `<div class="consejo" style="margin:10px 0"><h4>${esc(titulo)}</h4><p style="margin:0">${md(texto)}</p>${resto}</div>`;
    const extra = bloque(o.titulo, o.texto, `<p class="ayuda" style="margin:6px 0 0"><i>Por ejemplo: "${md(o.ejemplo)}"</i></p>`)
      + bloque(r.titulo, r.texto, sug.length ? `<p class="ayuda" style="margin:6px 0 2px">${esc(r.sugerencias_intro)}</p><ul style="margin:0">${sug.map(x => `<li><b>${esc(x.t)}:</b> ${md(x.q)}</li>`).join('')}</ul>` : '')
      + (sel.length >= 2 ? bloque(rel.titulo, rel.texto, `<p class="ayuda" style="margin:6px 0 0"><i>Por ejemplo: "${md(rel.ejemplos[par || rel.general])}"</i></p>`) : '');
    host.innerHTML = `<div class="tarjeta">${cab(s)}<div id="esc"></div></div>${siguiente()}`;
    escritura(host.querySelector('#esc'), s.id, s.titulo, { instruccion: c.instruccion, guia: [] }, { extra });
    enlazarSig(host);
  }
  function seccionEscribir(host, s) {
    host.innerHTML = `<div class="tarjeta">${cab(s)}<div id="esc"></div></div>${siguiente()}`;
    escritura(host.querySelector('#esc'), s.id, s.titulo, s.cfg); enlazarSig(host);
  }
  function seccionDesarrollo(host, s) {
    const clase = clases[s.contenido.id];
    const carpeta = clase ? `<div class="destacado" style="margin:0 0 12px"><h4>📒 Usá lo que escribiste en tu carpeta</h4>
      <p style="margin:0">${esMate ? 'En cada parte de esta clase respondiste preguntas y resolviste ejercicios en tu carpeta. Usalos como base para responder las preguntas de abajo.' : 'En cada parte de esta clase hiciste una actividad en tu carpeta. Usala como base: ahora vas a unir todo en un solo texto ordenado, que se entienda de principio a fin.'}</p></div>` : '';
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
      <p class="ayuda" id="pprog"></p><div id="ejs"></div></div>${siguiente()}`;
    const prog = () => {
      const n = bloques.filter(x => (ref('practica').bloques || {})[x.key]).length;
      host.querySelector('#pprog').innerHTML = `<b>Resolviste ${n} de ${bloques.length} ejercicios.</b> Hacelos también en tu carpeta, con el procedimiento completo.`;
      if (n === bloques.length && ref('practica').estado !== 'ok') { e = leer(); ref('practica').estado = 'ok'; guardarE(); marcarMenu('practica'); }
    };
    let ultimo = '';
    bloques.forEach(x => {
      if (x.c.titulo !== ultimo) { host.querySelector('#ejs').insertAdjacentHTML('beforeend', `<h3 style="margin-top:18px">${esc(x.c.titulo)}</h3>`); ultimo = x.c.titulo; }
      const w = document.createElement('div'); w.className = 'bloque'; host.querySelector('#ejs').appendChild(w);
      renderBloque(w, x.b, { resuelto: !!ref('practica').bloques[x.key], marcar: () => { e = leer(); const r = ref('practica'); (r.bloques ??= {})[x.key] = true; guardarE(); prog(); } });
    });
    faltaFn = () => bloques.filter(x => !(ref('practica').bloques || {})[x.key]).length;
    prog(); enlazarSig(host);
  }
  function seccionConsejos(host, s) {
    const partes = listaPartes();
    host.innerHTML = `<div class="tarjeta">${cab(s)}
      <p>Presentar y defender tu trabajo es una habilidad que se entrena. La buena noticia: <b>tu trabajo ya tiene el orden de tu exposición</b>. No hace falta armar nada nuevo: presentalo en el mismo orden en que lo escribiste.</p>
      <div class="destacado" style="margin-bottom:16px"><h4>El orden de tu presentación</h4><ol style="margin:0">${partes.map(x => `<li>${esc(x.titulo)}</li>`).join('')}</ol></div>
      <div class="consejo-grid">${oral.consejos.map(c => `<div class="consejo"><h4>${c.icono} ${esc(c.titulo)}</h4><ul>${c.items.map(i => `<li>${md(i)}</li>`).join('')}</ul></div>`).join('')}</div>
      <div class="copiado"><input type="checkbox" id="leido" ${ref('consejos').estado === 'ok' ? 'checked' : ''}><label for="leido">Ya leí los consejos</label></div></div>${siguiente()}`;
    host.querySelector('#leido').onchange = ev => { e = leer(); ref('consejos').estado = ev.target.checked ? 'ok' : 'pendiente'; guardarE(); marcarMenu('consejos', ev.target.checked ? '✓' : ''); };
    faltaFn = () => (ref('consejos').estado === 'ok' ? 0 : 1);
    enlazarSig(host);
  }
  function seccionSimulacro(host, s) {
    if (tp.revision) return simulacroCarpeta(host, s);
    // Pocas preguntas, según cuántos contenidos eligió: de 2 a 5 sobre los contenidos y de 1 a 3 integradoras
    const n = sel.length;
    const deContenido = [], porNivel = ['Básica', 'Media'];
    for (const nivel of porNivel) for (const id of sel)
      deContenido.push(...tp.preguntas.filter(p => p.contenido === id && p.nivel === nivel));
    const cantC = Math.min(5, Math.max(2, n + 1)), cantI = Math.min(3, Math.max(1, n));
    const generales = tp.preguntas.filter(p => p.contenido === 'general');
    const propias = tp.preguntas.filter(p => sel.includes(p.contenido) && p.nivel === 'Integradora');
    // con un solo contenido no tiene sentido "elegí dos temas"
    const integradoras = n >= 2 ? [generales[0], ...propias, ...generales.slice(1)] : [...propias, ...generales.slice(1)];
    // Si el TP trae ejercicios para resolver en el momento (Matemática), se suman 1 o 2 según cuántos contenidos eligió
    const ejercicios = sel.flatMap(id => tp.preguntas.filter(p => p.contenido === id && p.nivel === 'Ejercicio')).slice(0, n >= 3 ? 2 : 1);
    const preguntas = [...deContenido.slice(0, cantC), ...ejercicios, ...integradoras.filter(Boolean).slice(0, cantI)];
    const sim = () => T().simulacro;
    const hechas = () => preguntas.filter(p => sim()[p.id]?.hecha).length;
    host.innerHTML = `<div class="tarjeta">${cab(s)}
      <p>Estas son preguntas del tipo que pueden hacerte cuando defiendas tu trabajo. Para cada una: <b>respondé en voz alta</b>, como si estuvieras frente a tu docente. Después mirá la respuesta orientadora y fijate qué ideas te faltaron.${ejercicios.length ? ' Las marcadas como <b>Ejercicio</b> se resuelven en la carpeta: hacelas paso a paso y explicá en voz alta qué hacés en cada uno.' : ''}</p>
      <p class="ayuda" id="prog"></p><div id="lista"></div></div>${siguiente()}`;
    const prog = () => { host.querySelector('#prog').innerHTML = `<b>Practicaste ${hechas()} de ${preguntas.length} preguntas.</b>`; };
    const lista = host.querySelector('#lista');
    preguntas.forEach(p => {
      const d = document.createElement('div'); const est = sim()[p.id] || {};
      d.className = 'pregunta-trib' + (est.hecha ? ' hecha' : '');
      d.innerHTML = `<div class="nivel">${esc(p.nivel)}</div><div class="q">${md(p.pregunta)}</div>
        <div class="acciones" style="margin-top:8px"><button class="btn sec chico" data-a="ver">${p.nivel === 'Ejercicio' ? 'Ver resolución' : 'Ver respuesta orientadora'}</button></div><div class="oz"></div>
        <div class="copiado"><input type="checkbox" id="sim-${esc(p.id)}" ${est.hecha ? 'checked' : ''}><label for="sim-${esc(p.id)}">${p.nivel === 'Ejercicio' ? 'Ya lo resolví y lo expliqué en voz alta' : 'Ya la practiqué en voz alta'}</label></div>`;
      lista.appendChild(d);
      const oz = d.querySelector('.oz');
      d.querySelector('[data-a=ver]').onclick = () => {
        oz.innerHTML = oz.innerHTML ? '' : `<div class="fb info"><b>${p.nivel === 'Ejercicio' ? 'Resolución' : 'Respuesta orientadora'}:</b> ${md(p.orientacion)}<br><span class="ayuda">${p.nivel === 'Ejercicio' ? 'Compará tu procedimiento con este: si el resultado coincide pero los pasos no, igual está bien.' : 'No la memorices: compará qué ideas te faltaron y volvé a decirla con tus palabras, en voz alta.'}</span></div>`;
      };
      d.querySelector('input').onchange = ev => {
        e = leer(); sim()[p.id] = { ...(sim()[p.id] || {}), hecha: ev.target.checked }; d.classList.toggle('hecha', ev.target.checked);
        ref('simulacro').estado = hechas() >= preguntas.length ? 'ok' : 'pendiente'; guardarE(); prog();
        marcarMenu('simulacro', hechas() >= preguntas.length ? '✓' : '');
      };
    });
    faltaFn = () => preguntas.length - hechas();
    prog(); enlazarSig(host);
  }
  function simulacroCarpeta(host, s) {
    const sm = tp.simulacro, n = sel.length;
    // hasta 8 preguntas: de cada tema, de partes distintas; con un solo tema, 4
    const porTema = n === 1 ? 4 : n <= 4 ? 2 : 1;
    const mezcla = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
    const preguntas = [];
    for (const id of sel) {
      const lista = mezcla(sm.por_contenido[id] || []), usadas = new Set(), elegidas = [];
      for (const q of lista) if (elegidas.length < porTema && !usadas.has(q.parte)) { elegidas.push(q); usadas.add(q.parte); }
      for (const q of lista) if (elegidas.length < porTema && !elegidas.includes(q)) elegidas.push(q);
      preguntas.push(...elegidas.map(q => ({ ...q, tema: clases[id] ? tituloDeClase(clases[id]) : '' })));
    }
    const pintar = () => {
      host.innerHTML = `<div class="tarjeta">${cab(s)}${parr(sm.intro)}
        <div class="consejo" style="margin-bottom:14px"><h4>Para responder</h4><ul style="margin:0">${sm.tips.map(t => `<li>${md(t)}</li>`).join('')}</ul></div>
        <div id="lista">${preguntas.slice(0, 8).map((q, k) => `<div class="pregunta-trib"><div class="nivel">${esc(q.tema)}</div><div class="q">${k + 1}. ${md(q.pregunta)}</div>
          <div class="acciones" style="margin-top:8px"><button class="btn sec chico" type="button" data-donde>¿Dónde está en mi carpeta?</button></div>
          <div class="fb info oculto">La respondiste en la parte ${q.parte} de "${esc(q.tema)}". Buscala en tu carpeta y compará con lo que dijiste en voz alta.</div></div>`).join('')}</div>
        <div class="acciones"><button class="btn sec chico" type="button" id="otras">Otras preguntas</button></div></div>${siguiente()}`;
      host.querySelectorAll('[data-donde]').forEach(b => b.onclick = () => b.parentElement.nextElementSibling.classList.toggle('oculto'));
      host.querySelector('#otras').onclick = () => { simulacroCarpeta(host, s); };
      enlazarSig(host);
    };
    pintar();
    const st = ref('simulacro'); if (st.estado !== 'ok') { e = leer(); ref('simulacro').estado = 'ok'; guardarE(); marcarMenu('simulacro'); }
  }
  function seccionFinal(host) {
    e = leer();
    const partes = listaPartes();
    const chk = ref('final'); chk.check ??= {};
    host.innerHTML = `<div class="tarjeta"><h2>📒 Mi trabajo completo</h2><div class="subrayado"></div>
      <p class="ayuda no-print">Estas son las partes de tu trabajo, en el orden en que lo vas a presentar. Revisá que estén todas escritas en tu carpeta.</p>
      <div class="hoja-tp"><h2 style="margin-top:0">${esc(tp.titulo)}</h2>${tp.revision ? '' : `<p><b>Estudiante:</b> ${hayLMS() && nombreDelLMS() ? esc(nombreDelLMS()) : '<span class="linea-nombre" aria-label="espacio para tu nombre"></span>'}</p>`}
      <ol class="indice-tp">${partes.map(s => `<li><b>${esc(s.titulo)}</b>${tp.revision ? '' : ` ${hecho(s.id) ? '<span class="hecho-tag">✓ en mi carpeta</span>' : '<span class="falta-tag">todavía no la marcaste</span>'}`}</li>`).join('')}</ol></div></div>
      <div class="tarjeta no-print"><h3>✅ Antes de presentar el Trabajo Práctico</h3><ul class="check-lista">${(tp.antes_de_presentar || oral.antes_de_presentar).map((t, i) => `<li><input type="checkbox" id="pm${i}" ${chk.check[i] ? 'checked' : ''}><label for="pm${i}">${esc(t)}</label></li>`).join('')}</ul>
      <p class="ayuda">${hayLMS() ? 'Tu trabajo queda guardado en tu cuenta del aula: podés volver cuando quieras.' : 'Nada de esto se envía a tu docente.'} ¡Mucha suerte en febrero!</p>
      <div class="acciones"><a class="btn" href="index.html" id="fin">Finalizar</a></div></div>`;
    host.querySelector('#fin').addEventListener('click', () => { completarPaquete(); });   // en Moodle: guarda el avance (sin cerrar el intento)
    host.querySelectorAll('.check-lista input').forEach((i, k) => i.onchange = ev => { e = leer(); ref('final').check[k] = ev.target.checked; guardarE(); });
  }

  pintar();
}
