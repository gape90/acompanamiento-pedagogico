// ACOMPAÑAMIENTO PEDAGÓGICO · recursos y actividades de Administración, clase 2
// medidores (los cinco modos de enfrentar un conflicto), naranja (posición e interés),
// acuerdo (armar un acuerdo que cubra los intereses de las dos partes), ruta (el modelo GROW),
// escalera (cuánto decide cada persona), ruido (el proceso de comunicación) y armar (ordenar una frase).
import { esc, md } from './estado.js';

const quieto = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const caja = (cls, etq, b, resuelto, cuerpo) => `<div class="interactivo ${cls} ${resuelto ? 'resuelto' : ''}"><div class="etq">${esc(b.etiqueta || etq)}</div>
  ${b.titulo ? `<h3>${esc(b.titulo)}</h3>` : ''}${b.consigna ? `<div class="consigna">${md(b.consigna)}</div>` : ''}${b.intro ? `<p class="ayuda">${md(b.intro)}</p>` : ''}${cuerpo}</div>`;
const recurso = (cls, b, cuerpo) => `<figure class="recurso2 ${cls}">${b.titulo ? `<h3>${esc(b.titulo)}</h3>` : ''}${b.intro ? `<p class="ayuda">${md(b.intro)}</p>` : ''}${cuerpo}</figure>`;
const MQ = window.matchMedia ? window.matchMedia('(max-width: 720px)') : { matches: false, addEventListener() {} };
const esMovil = () => MQ.matches;
// Vuelve a dibujar el bloque si cambia entre computadora y celular (por ejemplo, al girar el celular)
const segunPantalla = (w, dibujar) => { let antes = esMovil(); dibujar(); MQ.addEventListener?.('change', () => { if (!w.isConnected) return; if (esMovil() !== antes) { antes = esMovil(); dibujar(); } }); };
const mezclar = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

/* ------------------------------------------------------------------ medidores */
// Cada modo se muestra con dos círculos (yo / la otra persona) cuyo tamaño indica
// cuánto se ocupa de cada parte, y dos barras con el mismo dato.
export function bMedidores(w, b) {
  const [ea, eb] = b.ejes;
  w.innerHTML = recurso('medidores', b, `<div class="md-tabs" role="tablist">${b.items.map((it, i) => `<button type="button" role="tab" class="md-tab" data-i="${i}">${esc(it.nombre)}</button>`).join('')}</div>
    <div class="md-panel">
      <svg class="md-svg" viewBox="0 0 320 200" aria-hidden="true">
        <defs><radialGradient id="mdA" cx=".35" cy=".3"><stop offset="0" stop-color="#8E5CC4"/><stop offset="1" stop-color="#5B2A86"/></radialGradient>
        <radialGradient id="mdB" cx=".35" cy=".3"><stop offset="0" stop-color="#F7A15C"/><stop offset="1" stop-color="#E0601A"/></radialGradient></defs>
        <line x1="160" y1="30" x2="160" y2="170" stroke="#E2DAF6" stroke-width="2" stroke-dasharray="4 6"/>
        <circle class="md-ca" cx="85" cy="100" r="20" fill="url(#mdA)"/><circle class="md-cb" cx="235" cy="100" r="20" fill="url(#mdB)"/>
        <text x="85" y="192" text-anchor="middle" class="md-rot">Yo</text><text x="235" y="192" text-anchor="middle" class="md-rot">La otra persona</text>
      </svg>
      <div class="md-datos"><h4 class="md-nom"></h4>
        <div class="md-barra"><span>${esc(ea)}</span><div class="md-b"><i class="md-ba"></i></div></div>
        <div class="md-barra"><span>${esc(eb)}</span><div class="md-b"><i class="md-bb"></i></div></div>
        <p class="md-tx"></p><p class="md-ej"></p></div>
    </div>`);
  const r = w.firstElementChild, ca = r.querySelector('.md-ca'), cb = r.querySelector('.md-cb');
  const ver = i => {
    const it = b.items[i];
    r.querySelectorAll('.md-tab').forEach((t, k) => { t.classList.toggle('on', k === i); t.setAttribute('aria-selected', k === i); });
    ca.setAttribute('r', 14 + it.a * 0.52); cb.setAttribute('r', 14 + it.b * 0.52);
    r.querySelector('.md-ba').style.width = it.a + '%'; r.querySelector('.md-bb').style.width = it.b + '%';
    r.querySelector('.md-nom').textContent = it.nombre;
    r.querySelector('.md-tx').innerHTML = md(it.texto);
    r.querySelector('.md-ej').innerHTML = it.ejemplo ? `<b>En el festival:</b> ${md(it.ejemplo)}` : '';
  };
  r.querySelectorAll('.md-tab').forEach(t => t.onclick = () => ver(+t.dataset.i));
  ver(0);
  return false;
}

/* ------------------------------------------------------------------ naranja */
// El ejemplo de la naranja: partirla al medio o preguntar para qué la quiere cada una.
export function bNaranja(w, b) {
  w.innerHTML = recurso('naranja', b, `<div class="nj-botones"><button type="button" class="btn chico" data-m="mitad">${esc(b.boton_mitad)}</button><button type="button" class="btn chico" data-m="interes">${esc(b.boton_interes)}</button><button type="button" class="btn chico sec" data-m="inicio">Volver a empezar</button></div>
    <svg class="nj-svg" viewBox="40 78 560 150" role="img" aria-label="${esc(b.alt)}">
      <defs>
        <radialGradient id="njP" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#FFB25C"/><stop offset=".7" stop-color="#F0731E"/><stop offset="1" stop-color="#D2560E"/></radialGradient>
        <radialGradient id="njI" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#FFE3A3"/><stop offset="1" stop-color="#FFB547"/></radialGradient>
        <linearGradient id="njV" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/><stop offset="1" stop-color="#EFEAFB" stop-opacity=".9"/></linearGradient>
        <linearGradient id="njJ" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFC15E"/><stop offset="1" stop-color="#F0731E"/></linearGradient>
      </defs>
      <g class="nj-entera"><circle cx="320" cy="150" r="62" fill="url(#njP)"/><ellipse cx="298" cy="126" rx="16" ry="9" fill="#fff" opacity=".35"/>
        <path d="M320 88 q4 -14 18 -18" stroke="#3E8E7E" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M334 74 q20 -8 28 6 q-18 8 -28 -6z" fill="#3E8E7E"/></g>
      <g class="nj-mitad nj-izq"><path d="M318 88 a62 62 0 0 0 0 124z" fill="url(#njP)"/><path d="M314 96 a54 54 0 0 0 0 108z" fill="url(#njI)"/>
        <path d="M314 150 L289.0 106.7 M314 150 L270.7 125.0 M314 150 L264.0 150.0 M314 150 L270.7 175.0 M314 150 L289.0 193.3" stroke="#FFF3DC" stroke-width="2.5" stroke-linecap="round"/><circle cx="314" cy="150" r="4" fill="#FFF3DC"/></g>
      <g class="nj-mitad nj-der"><path d="M322 88 a62 62 0 0 1 0 124z" fill="url(#njP)"/><path d="M326 96 a54 54 0 0 1 0 108z" fill="url(#njI)"/>
        <path d="M326 150 L351.0 106.7 M326 150 L369.3 125.0 M326 150 L376.0 150.0 M326 150 L369.3 175.0 M326 150 L351.0 193.3" stroke="#FFF3DC" stroke-width="2.5" stroke-linecap="round"/><circle cx="326" cy="150" r="4" fill="#FFF3DC"/></g>
      <g class="nj-vaso"><path d="M86 112 h70 l-8 96 h-54z" fill="url(#njV)" stroke="#B9AEDC" stroke-width="2"/><path class="nj-jugo" d="M90 142 h62 l-5.5 63 h-51z" fill="url(#njJ)"/><rect x="128" y="96" width="5" height="40" rx="2" fill="#E5194F" transform="rotate(14 130 116)"/></g>
      <g class="nj-casc"><path d="M480 150 q34 -34 76 -6" fill="none" stroke="#E0601A" stroke-width="13" stroke-linecap="round"/><path d="M483 155 q32 -30 70 -6" fill="none" stroke="#FFE3A3" stroke-width="4" stroke-linecap="round"/><path d="M470 185 q34 -34 76 -6" fill="none" stroke="#E0601A" stroke-width="13" stroke-linecap="round"/><path d="M473 190 q32 -30 70 -6" fill="none" stroke="#FFE3A3" stroke-width="4" stroke-linecap="round"/><path d="M492 218 q34 -34 76 -6" fill="none" stroke="#E0601A" stroke-width="13" stroke-linecap="round"/><path d="M495 223 q32 -30 70 -6" fill="none" stroke="#FFE3A3" stroke-width="4" stroke-linecap="round"/></g>

    </svg>
    <div class="nj-leg"><div><b>${esc(b.persona_a)}</b><span>${esc(b.quiere_a)}</span><small class="nj-la">Consigue lo que necesita</small><div class="nj-m"><i class="nj-ma"></i></div></div>
      <div><b>${esc(b.persona_b)}</b><span>${esc(b.quiere_b)}</span><small class="nj-lb">Consigue lo que necesita</small><div class="nj-m"><i class="nj-mb"></i></div></div></div>
    <p class="nj-cap" aria-live="polite">${md(b.texto_inicio)}</p>`);
  const r = w.firstElementChild, cap = r.querySelector('.nj-cap');
  const poner = (m) => {
    r.dataset.m = m;
    const v = m === 'mitad' ? 50 : m === 'interes' ? 100 : 0;
    r.querySelector('.nj-ma').style.width = v + '%'; r.querySelector('.nj-mb').style.width = v + '%';
    const et = 'Consigue lo que necesita' + (v ? ': ' + v + ' %' : '');
    r.querySelector('.nj-la').textContent = et; r.querySelector('.nj-lb').textContent = et;
    cap.innerHTML = md(m === 'mitad' ? b.texto_mitad : m === 'interes' ? b.texto_interes : b.texto_inicio);
    r.querySelectorAll('.nj-botones .btn').forEach(x => x.classList.toggle('on', x.dataset.m === m));
  };
  r.querySelectorAll('.nj-botones .btn').forEach(x => x.onclick = () => poner(x.dataset.m));
  poner('inicio');
  return false;
}

/* ------------------------------------------------------------------ acuerdo */
// Dos partes con sus intereses. Cada opción cubre algunos intereses y puede dejar otros sin cubrir.
// Las opciones de un mismo grupo (por ejemplo, la forma de pago) se excluyen entre sí.
export function bAcuerdo(w, b, resuelto, marcar) {
  const todos = b.partes.flatMap(p => p.intereses.map(x => x.id));
  const parte = (p, k) => `<div class="ac-parte ac-p${k}"><h4>${esc(p.nombre)}</h4><p class="ac-pos"><b>Pide:</b> ${md(p.posicion)}</p><ul>${p.intereses.map(x => `<li data-id="${x.id}"><span class="ac-ic" aria-hidden="true"></span><span>${md(x.texto)}</span></li>`).join('')}</ul></div>`;
  w.innerHTML = caja('acuerdo', '🤝 Armá el acuerdo', b, resuelto, `<div class="ac-partes">${parte(b.partes[0], 0)}<div class="ac-centro" aria-hidden="true"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#EFEAFB"/><path d="M8 24 h16 M18 18 l6 6 l-6 6" stroke="#5B2A86" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 36 h-16 M42 30 l-6 6 l6 6" stroke="#F0731E" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>${parte(b.partes[1], 1)}</div>
    <p class="instr-act">Tocá las propuestas que querés incluir en el acuerdo. Las de la forma de pago son alternativas: se puede elegir una sola.</p>
    <div class="ac-ops">${b.opciones.map(o => `<button type="button" class="ac-op" data-id="${o.id}" aria-pressed="false">${o.grupo ? `<span class="ac-gr">${esc(b.grupos?.[o.grupo] || o.grupo)}</span>` : ''}<span>${md(o.texto)}</span></button>`).join('')}</div>
    <div class="ac-mesa"><h4>Tu acuerdo</h4><ol class="ac-lista"><li class="ac-vacio">Todavía no elegiste propuestas.</li></ol></div>
    <div class="acciones"><button class="btn chico" type="button" id="ac-cmp">Comprobar</button></div><div class="fbz"></div>`);
  const r = w.firstElementChild, fb = r.querySelector('.fbz'); let intentos = 0;
  const sel = new Set();
  const estado = () => {
    const cub = new Set(), rot = new Set();
    sel.forEach(id => { const o = b.opciones.find(x => x.id === id); (o.cubre || []).forEach(c => cub.add(c)); (o.rompe || []).forEach(c => rot.add(c)); });
    return { cub, rot };
  };
  const pintar = () => {
    const { cub, rot } = estado();
    r.querySelectorAll('.ac-parte li').forEach(li => { const id = li.dataset.id; li.classList.toggle('cubierto', cub.has(id) && !rot.has(id)); li.classList.toggle('roto', rot.has(id)); });
    r.querySelectorAll('.ac-op').forEach(x => { const on = sel.has(x.dataset.id); x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    const lista = r.querySelector('.ac-lista');
    lista.innerHTML = sel.size ? b.opciones.filter(o => sel.has(o.id)).map(o => `<li>${md(o.texto)}</li>`).join('') : '<li class="ac-vacio">Todavía no elegiste propuestas.</li>';
  };
  r.querySelectorAll('.ac-op').forEach(x => x.onclick = () => {
    if (r.classList.contains('resuelto')) return;
    const id = x.dataset.id, o = b.opciones.find(y => y.id === id);
    if (sel.has(id)) sel.delete(id);
    else { if (o.grupo) b.opciones.filter(y => y.grupo === o.grupo).forEach(y => sel.delete(y.id)); sel.add(id); }
    fb.innerHTML = ''; pintar();
  });
  const nombre = id => b.partes.flatMap(p => p.intereses.map(x => ({ ...x, p: p.nombre }))).find(x => x.id === id);
  r.querySelector('#ac-cmp').onclick = () => {
    if (r.classList.contains('resuelto')) return;
    const { cub, rot } = estado();
    const faltan = todos.filter(id => !cub.has(id) || rot.has(id));
    if (!faltan.length) { r.classList.add('resuelto'); fb.innerHTML = `<div class="fb ok"><b>¡Lo lograste! Las dos partes consiguen lo que necesitan.</b> ${md(b.explicacion)}</div>`; marcar(); return; }
    intentos++;
    const roto = [...rot][0];
    let t;
    if (roto) { const o = b.opciones.find(x => sel.has(x.id) && (x.rompe || []).includes(roto)); t = `${md(o.nota || '')} Fijate qué necesita ${esc(nombre(roto).p.toLowerCase())}.`; }
    else { const f = nombre(faltan[0]); t = `Vas bien: ya cubriste ${todos.length - faltan.length} de ${todos.length} intereses. Todavía falta que ${esc(f.p.toLowerCase())} consiga esto: "${esc(f.texto)}".`; }
    if (intentos >= 3 && b.pista) t += ' ' + md(b.pista);
    fb.innerHTML = `<div class="fb aviso"><b>Seguí armándolo.</b> ${t}</div>`;
  };
  if (resuelto) { (b.solucion || []).forEach(id => sel.add(id)); fb.innerHTML = `<div class="fb ok"><b>Ya lo resolviste.</b> ${md(b.explicacion)}</div>`; }
  pintar();
  return true;
}

/* ------------------------------------------------------------------ ruta */
// Un camino con cuatro paradas (el modelo GROW). Un marcador recorre el camino de parada en parada.
// En el celular el camino baja en zigzag, para que se lea bien.
export function bRuta(w, b, resuelto, marcar) {
  const vistos = new Set(resuelto ? b.paradas.map((_, i) => i) : []);
  let actual = 0;
  segunPantalla(w, () => {
    const mov = esMovil();
    const P = mov ? 'M150 36 C 270 80, 270 150, 150 185 S 30 290, 150 330 S 270 430, 150 480' : 'M44 150 C 120 60, 200 60, 250 120 S 380 200, 430 130 S 560 60, 606 120';
    const vb = mov ? '0 0 300 520' : '0 40 650 200';
    const ts = [0, 0.33, 0.66, 1];
    const rot = mov ? [[-38, 7, 'end'], [38, 7, 'start'], [-38, 7, 'end'], [38, 7, 'start']] : [[0, 50, 'middle'], [0, -36, 'middle'], [0, 50, 'middle'], [0, -36, 'middle']];
    w.innerHTML = caja('ruta', '🧭 Recorré las etapas', b, vistos.size === b.paradas.length, `<svg class="rt-svg ${mov ? 'movil' : ''}" viewBox="${vb}" role="img" aria-label="${esc(b.alt || '')}">
        <defs><linearGradient id="rtG" x1="0" x2="${mov ? 0 : 1}" y2="${mov ? 1 : 0}"><stop offset="0" stop-color="#4B4FA3"/><stop offset=".5" stop-color="#B83A7A"/><stop offset="1" stop-color="#F0731E"/></linearGradient></defs>
        <path d="${P}" fill="none" stroke="#E2DAF6" stroke-width="26" stroke-linecap="round"/>
        <path class="rt-hecho" d="${P}" fill="none" stroke="url(#rtG)" stroke-width="26" stroke-linecap="round"/>
        <path d="${P}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="10 12" stroke-linecap="round"/>
        <g class="rt-paradas"></g>
        <g class="rt-marca"><path d="M0 0 l0 -38" stroke="#1B1A4A" stroke-width="3" stroke-linecap="round"/><path d="M0 -38 l26 7 l-26 8z" fill="#E5194F"/><circle r="6" fill="#1B1A4A"/></g>
      </svg>
      <div class="rt-tarjeta" aria-live="polite"></div>
      <div class="acciones"><button class="btn chico sec" type="button" id="rt-ant">← Etapa anterior</button><button class="btn chico" type="button" id="rt-sig">Siguiente etapa →</button></div>`);
    const r = w.firstElementChild, svg = r.querySelector('svg'), base = svg.querySelector('.rt-hecho');
    const largo = base.getTotalLength(); base.style.strokeDasharray = largo; base.style.strokeDashoffset = largo;
    const pts = ts.map(t => base.getPointAtLength(t * largo));
    svg.querySelector('.rt-paradas').innerHTML = b.paradas.map((p, i) => `<g class="rt-par" data-i="${i}" tabindex="0" role="button" aria-label="Etapa ${i + 1}: ${esc(p.nombre)}"><circle cx="${pts[i].x}" cy="${pts[i].y}" r="24"/><text x="${pts[i].x}" y="${pts[i].y + 7}" text-anchor="middle">${esc(p.letra)}</text><text class="rt-nom" x="${pts[i].x + rot[i][0]}" y="${pts[i].y + rot[i][1]}" text-anchor="${rot[i][2]}">${esc(p.nombre)}</text></g>`).join('');
    const marca = svg.querySelector('.rt-marca');
    let pos = 0, anim;
    const ponerMarca = t => { const p = base.getPointAtLength(t * largo); marca.setAttribute('transform', `translate(${p.x} ${p.y})`); base.style.strokeDashoffset = largo * (1 - t); };
    const ir = (i, animar = true) => {
      if (i < 0 || i >= b.paradas.length) return;
      const desde = pos, hasta = ts[i]; actual = i; vistos.add(i);
      cancelAnimationFrame(anim);
      if (quieto() || !animar) { pos = hasta; ponerMarca(pos); }
      else { const t0 = performance.now(), dur = 700; const paso = now => { const k = Math.min(1, (now - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; pos = desde + (hasta - desde) * e; ponerMarca(pos); if (k < 1) anim = requestAnimationFrame(paso); }; anim = requestAnimationFrame(paso); }
      svg.querySelectorAll('.rt-par').forEach((g, k) => { g.classList.toggle('on', k === i); g.classList.toggle('visto', vistos.has(k)); });
      const p = b.paradas[i];
      r.querySelector('.rt-tarjeta').innerHTML = `<div class="rt-cab"><span class="rt-letra">${esc(p.letra)}</span><div><h4>${i + 1}. ${esc(p.nombre)} <small>(${esc(p.en)})</small></h4><p>${md(p.texto)}</p></div></div>${p.ejemplo ? `<div class="rt-ej"><b>${esc(b.quien_pregunta || 'Pregunta')}:</b> ${md(p.ejemplo)}</div>` : ''}`;
      r.querySelector('#rt-ant').disabled = i === 0; r.querySelector('#rt-sig').disabled = i === b.paradas.length - 1;
      if (vistos.size === b.paradas.length && !r.classList.contains('resuelto')) { r.classList.add('resuelto'); marcar(); }
    };
    svg.querySelectorAll('.rt-par').forEach(g => { g.onclick = () => ir(+g.dataset.i); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ir(+g.dataset.i); } }; });
    r.querySelector('#rt-ant').onclick = () => ir(actual - 1);
    r.querySelector('#rt-sig').onclick = () => ir(actual + 1);
    ponerMarca(0); ir(actual, false);
  });
  return true;
}

/* ------------------------------------------------------------------ escalera */
// Peldaños que suben: en cada uno, la persona del equipo decide un poco más.
// En el celular, los peldaños se apilan de abajo hacia arriba y el nombre va adentro.
const partir = t => { const p = t.split(' '); if (t.length <= 12 || p.length < 2) return [t]; let best = 1, dif = 1e9; for (let k = 1; k < p.length; k++) { const d = Math.abs(p.slice(0, k).join(' ').length - p.slice(k).join(' ').length); if (d < dif) { dif = d; best = k; } } return [p.slice(0, best).join(' '), p.slice(best).join(' ')]; };
const COLORES = ['#4B4FA3', '#6E3E9A', '#B83A7A', '#E5194F', '#F0731E'];
export function bEscalera(w, b) {
  let elegido = 0;
  segunPantalla(w, () => {
    const n = b.peldanos.length, mov = esMovil();
    let svg;
    if (!mov) {
      const W = 620, H = 240, ancho = (W - 40) / n;
      const esc1 = b.peldanos.map((p, i) => { const h = 40 + i * 34, x = 20 + i * ancho; return `<g class="es-p" data-i="${i}" tabindex="0" role="button" aria-label="Peldaño ${i + 1}: ${esc(p.nombre)}" style="--d:${i * 0.12}s"><rect x="${x + 4}" y="${H - h}" width="${ancho - 8}" height="${h}" rx="12" fill="${COLORES[i % 5]}"/><text x="${x + ancho / 2}" y="${H - h + 28}" text-anchor="middle" class="es-n">${i + 1}</text>${partir(p.nombre).map((l, k, a) => `<text x="${x + ancho / 2}" y="${H - h - 10 - (a.length - 1 - k) * 15}" text-anchor="middle" class="es-nom">${esc(l)}</text>`).join('')}</g>`; }).join('');
      svg = `<svg class="es-svg" viewBox="0 0 ${W} ${H + 34}" role="img" aria-label="${esc(b.alt || '')}">
        <defs><marker id="esF" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#4A4870"/></marker></defs>${esc1}
        <line x1="30" y1="${H + 18}" x2="${W - 30}" y2="${H + 18}" stroke="#4A4870" stroke-width="2" marker-end="url(#esF)"/>
        <text x="30" y="${H + 32}" class="es-r">${esc(b.rotulo_abajo)}</text><text x="${W - 30}" y="${H + 32}" text-anchor="end" class="es-r">${esc(b.rotulo_arriba)}</text></svg>`;
    } else {
      const alto = 46, gap = 8, top = 30, H = top + n * (alto + gap) + 22;
      const esc1 = b.peldanos.map((p, k) => { const i = n - 1 - k, y = top + k * (alto + gap), ancho = 182 + i * 27; return `<g class="es-p hz" data-i="${i}" tabindex="0" role="button" aria-label="Peldaño ${i + 1}: ${esc(b.peldanos[i].nombre)}" style="--d:${i * 0.1}s"><rect x="10" y="${y}" width="${ancho}" height="${alto}" rx="12" fill="${COLORES[i % 5]}"/><text x="24" y="${y + 30}" class="es-n">${i + 1}</text><text x="48" y="${y + 29}" class="es-nm">${esc(b.peldanos[i].nombre)}</text></g>`; }).join('');
      svg = `<svg class="es-svg movil" viewBox="0 0 320 ${H}" role="img" aria-label="${esc(b.alt || '')}">
        <text x="10" y="18" class="es-r">▲ ${esc(b.rotulo_arriba)}</text>${esc1}<text x="10" y="${H - 4}" class="es-r">▼ ${esc(b.rotulo_abajo)}</text></svg>`;
    }
    w.innerHTML = recurso('escalera', b, `${svg}<div class="es-tarjeta" aria-live="polite"></div>`);
    const r = w.firstElementChild;
    const ver = i => { elegido = i; const p = b.peldanos[i]; r.querySelectorAll('.es-p').forEach(g => g.classList.toggle('on', +g.dataset.i === i));
      r.querySelector('.es-tarjeta').innerHTML = `<h4>${i + 1}. "${esc(p.nombre)}"</h4><p><b>Quién decide:</b> ${md(p.decide)}</p><p class="es-ej"><b>${esc(b.rotulo_ejemplo || 'Ejemplo')}:</b> ${md(p.ejemplo)}</p>`; };
    r.querySelectorAll('.es-p').forEach(g => { g.onclick = () => ver(+g.dataset.i); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ver(+g.dataset.i); } }; });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { r.classList.add('visible'); io.disconnect(); } }), { threshold: .3 });
    io.observe(r);
    ver(elegido);
  });
  return false;
}

/* ------------------------------------------------------------------ ruido */
// El mensaje viaja del emisor al receptor por un canal. Se pueden activar ruidos
// y ver qué le llega a quien recibe. La flecha de retroalimentación vuelve al emisor.
// En la computadora el recorrido es horizontal; en el celular, de arriba hacia abajo.
export function bRuido(w, b) {
  let activo = null;
  segunPantalla(w, () => {
    const mov = esMovil();
    const G = mov
      ? { vb: '0 0 320 420', em: [70, 10], re: [70, 270], cajaW: 180, cajaH: 86, canal: '<rect x="146" y="112" width="28" height="140" rx="14" fill="#EFEAFB"/>', canalTx: `<text x="186" y="186" class="rd-t4">Canal:</text><text x="186" y="202" class="rd-t4">${esc(b.canal)}</text>`,
          zz: 'M160 124 ' + Array.from({ length: 10 }, (_, k) => `l${k % 2 ? 12 : -12} 12`).join(' '),
          desde: [160, 128], hasta: [160, 240], retro: 'M250 313 C 312 313, 312 53, 250 53', retroTx: `<text x="10" y="384" class="rd-t4">Retroalimentación: la respuesta</text><text x="10" y="402" class="rd-t4">muestra cómo se entendió</text>` }
      : { vb: '0 0 640 230', em: [16, 40], re: [474, 40], cajaW: 150, cajaH: 96, canal: '<rect x="180" y="74" width="280" height="28" rx="14" fill="#EFEAFB"/>', canalTx: `<text x="320" y="64" text-anchor="middle" class="rd-t4">Canal: ${esc(b.canal)}</text>`,
          zz: 'M196 88 ' + Array.from({ length: 21 }, (_, k) => `l12 ${k % 2 ? 24 : -24}`).join(' ').replace(/^l12 -24/, 'l12 -12'),
          desde: [190, 88], hasta: [450, 88], retro: 'M549 140 C 549 200, 91 200, 91 140', retroTx: '<text x="320" y="222" text-anchor="middle" class="rd-t4">Retroalimentación: la respuesta muestra cómo se entendió</text>' };
    const caja2 = (x, y, t1, t2, t3) => `<g class="rd-caja"><rect x="${x}" y="${y}" width="${G.cajaW}" height="${G.cajaH}" rx="18" fill="url(#rdG)"/><text x="${x + G.cajaW / 2}" y="${y + 34}" text-anchor="middle" class="rd-t1">${t1}</text><text x="${x + G.cajaW / 2}" y="${y + 58}" text-anchor="middle" class="rd-t2">${esc(t2)}</text><text x="${x + G.cajaW / 2}" y="${y + 78}" text-anchor="middle" class="rd-t3">${t3}</text></g>`;
    w.innerHTML = recurso('ruido', b, `<div class="rd-ruidos" role="group" aria-label="Ruidos">${b.ruidos.map(x => `<button type="button" class="rd-r" data-id="${x.id}" aria-pressed="false">${esc(x.nombre)}</button>`).join('')}</div>
      <svg class="rd-svg ${mov ? 'movil' : ''}" viewBox="${G.vb}" role="img" aria-label="${esc(b.alt || '')}">
        <defs><linearGradient id="rdG" x1="0" x2="1"><stop offset="0" stop-color="#5B2A86"/><stop offset="1" stop-color="#B83A7A"/></linearGradient>
          <marker id="rdF" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="#3E8E7E"/></marker></defs>
        ${caja2(G.em[0], G.em[1], 'Emisor', b.emisor, 'arma el mensaje')}${caja2(G.re[0], G.re[1], 'Receptor', b.receptor, 'lo interpreta')}
        ${G.canal}${G.canalTx}
        <path class="rd-zz" d="${G.zz}" fill="none" stroke="#C23B3B" stroke-width="2.5" stroke-linejoin="round"/>
        <g class="rd-sobre"><rect x="-18" y="-12" width="36" height="24" rx="4" fill="#fff" stroke="#5B2A86" stroke-width="2"/><path d="M-18 -12 l18 13 l18 -13" fill="none" stroke="#5B2A86" stroke-width="2"/></g>
        <path d="${G.retro}" fill="none" stroke="#3E8E7E" stroke-width="3" stroke-dasharray="7 7" marker-end="url(#rdF)"/>
        ${G.retroTx}
      </svg>
      <div class="rd-msj"><div class="rd-b rd-env"><b>Lo que quiso decir:</b> <span>${esc(b.mensaje)}</span></div><div class="rd-b rd-rec"><b>Lo que entendió:</b> <span class="rd-rt"></span></div></div>
      <p class="rd-exp" aria-live="polite"></p>
      <div class="acciones"><button class="btn chico" type="button" id="rd-env">Enviar el mensaje</button></div>`);
    const r = w.firstElementChild, sobre = r.querySelector('.rd-sobre'); let anim;
    const pos = k => sobre.setAttribute('transform', `translate(${G.desde[0] + k * (G.hasta[0] - G.desde[0])} ${G.desde[1] + k * (G.hasta[1] - G.desde[1])})`);
    const llegar = () => {
      const x = b.ruidos.find(y => y.id === activo);
      r.querySelector('.rd-rt').textContent = x ? x.recibe : b.mensaje;
      r.querySelector('.rd-rec').classList.toggle('distinto', !!x);
      r.querySelector('.rd-exp').innerHTML = md(x ? x.explica : b.sin_ruido);
    };
    const enviar = () => {
      r.querySelector('.rd-rt').textContent = '…'; r.querySelector('.rd-exp').innerHTML = '';
      cancelAnimationFrame(anim);
      if (quieto()) { pos(1); llegar(); return; }
      const t0 = performance.now(), dur = 1100;
      const paso = now => { const k = Math.min(1, (now - t0) / dur); pos(k); sobre.style.opacity = activo ? (0.55 + 0.45 * Math.abs(Math.cos(k * 12))) : 1; if (k < 1) anim = requestAnimationFrame(paso); else { sobre.style.opacity = 1; llegar(); } };
      anim = requestAnimationFrame(paso);
    };
    const marcarRuido = () => { r.querySelectorAll('.rd-r').forEach(y => { const on = y.dataset.id === activo; y.classList.toggle('on', on); y.setAttribute('aria-pressed', on); }); r.classList.toggle('con-ruido', !!activo); };
    r.querySelectorAll('.rd-r').forEach(x => x.onclick = () => { activo = activo === x.dataset.id ? null : x.dataset.id; marcarRuido(); enviar(); });
    r.querySelector('#rd-env').onclick = enviar;
    marcarRuido(); pos(0); r.querySelector('.rd-rt').textContent = 'Tocá "Enviar el mensaje".';
  });
  return false;
}

/* ------------------------------------------------------------------ armar */
// Ordenar las piezas de una frase: se tocan en orden y se arma la frase arriba.
export function bArmar(w, b, resuelto, marcar) {
  const piezas = b.piezas.map((t, i) => ({ t, i }));
  w.innerHTML = caja('armar', '🧩 Armá la frase', b, resuelto, `<div class="ar-linea" aria-live="polite"></div><div class="ar-banco"></div>
    <div class="acciones"><button class="btn chico sec" type="button" id="ar-borrar">Empezar de nuevo</button><button class="btn chico" type="button" id="ar-cmp">Comprobar</button></div><div class="fbz"></div>`);
  const r = w.firstElementChild, linea = r.querySelector('.ar-linea'), banco = r.querySelector('.ar-banco'), fb = r.querySelector('.fbz');
  let usadas = [], fallos = 0; const orden = mezclar(piezas);
  const pintar = () => {
    linea.innerHTML = usadas.length ? usadas.map(i => `<button type="button" class="ar-ch puesta" data-i="${i}">${esc(b.piezas[i])}</button>`).join('') : '<span class="ar-vacio">Tocá las piezas de abajo en el orden correcto.</span>';
    banco.innerHTML = orden.filter(p => !usadas.includes(p.i)).map(p => `<button type="button" class="ar-ch" data-i="${p.i}">${esc(p.t)}</button>`).join('');
    linea.querySelectorAll('.ar-ch').forEach(x => x.onclick = () => { if (r.classList.contains('resuelto')) return; usadas = usadas.filter(i => i !== +x.dataset.i); fb.innerHTML = ''; pintar(); });
    banco.querySelectorAll('.ar-ch').forEach(x => x.onclick = () => { usadas.push(+x.dataset.i); fb.innerHTML = ''; pintar(); });
  };
  r.querySelector('#ar-borrar').onclick = () => { if (r.classList.contains('resuelto')) return; usadas = []; fb.innerHTML = ''; pintar(); };
  r.querySelector('#ar-cmp').onclick = () => {
    if (r.classList.contains('resuelto')) return;
    if (usadas.length < piezas.length) { fb.innerHTML = `<div class="fb aviso"><b>Seguí armándola.</b> Usaste ${usadas.length} de ${piezas.length} piezas.</div>`; return; }
    const bien = usadas.every((x, k) => x === k);
    if (bien) { r.classList.add('resuelto'); linea.classList.add('ok'); fb.innerHTML = `<div class="fb ok"><b>¡Muy bien!</b> ${md(b.explicacion)}</div>`; marcar(); return; }
    fallos++;
    const hasta = usadas.findIndex((x, k) => x !== k);
    let t = hasta > 0 ? `Las primeras ${hasta} piezas están en su lugar. Revisá desde ahí.` : 'Pensá cómo empieza la frase.';
    if (fallos >= 2 && b.pista) t += ' ' + md(b.pista);
    if (fallos >= 3) t += ` La frase empieza así: "${esc(b.piezas.slice(0, Math.min(fallos - 1, piezas.length - 1)).join(' '))}".`;
    fb.innerHTML = `<div class="fb aviso"><b>Ya casi.</b> ${t}</div>`;
  };
  if (resuelto) { usadas = piezas.map(p => p.i); linea.classList.add('ok'); fb.innerHTML = `<div class="fb ok"><b>Ya la resolviste.</b> ${md(b.explicacion)}</div>`; }
  pintar();
  return true;
}
