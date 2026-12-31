// ACOMPAÑAMIENTO PEDAGÓGICO · recursos y actividades de Administración, clase 6
// cascada (a dónde va lo que entra por ventas), entrevista (preguntar antes de ofrecer), promesa (lo esperado y lo
// recibido), estrella (dimensiones del servicio), posta (clientes internos), reclamo (conversación) y bandeja
// (respuestas por mensaje). Los botones .a3-op y la entrada .a3-entra vienen de adm3.js.
import { esc, md } from './estado.js';

const ESTILOS = `
/* cascada */
.cs-top{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:12px 0}.cs-top .acciones{margin:0}
.cs-tot{font-weight:700}.cs-tot b{font-size:1.5rem;color:var(--sf-violeta)}
.cs-fila{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}
.cs-f{text-align:center;font-size:.9rem;font-weight:700;line-height:1.25}
.cs-vaso{position:relative;height:150px;border:3px solid #C9BDE6;border-top:0;border-radius:4px 4px 18px 18px;overflow:hidden;background:#fff;margin-bottom:8px;transition:border-color .3s}
.cs-vaso i{position:absolute;left:0;right:0;bottom:0;height:var(--p,0%);background:linear-gradient(180deg,var(--a),var(--b));transition:height .7s ease,width .7s ease}
.cs-vaso span{position:absolute;left:50%;bottom:9px;transform:translateX(-50%);white-space:nowrap;background:rgba(255,255,255,.9);border-radius:9px;padding:1px 9px;font-weight:800;font-size:.9rem;color:var(--tinta);z-index:1}.cs-f.si .cs-vaso{border-color:var(--b)}
/* entrevista */
.ev-cab{display:grid;grid-template-columns:130px 1fr;gap:16px;align-items:center;margin:12px 0}.ev-cab img{width:130px;height:auto;display:block}
.ev-glo{position:relative;background:var(--lavanda);border-radius:16px;padding:14px 16px;font-weight:600}
.ev-glo::before{content:"";position:absolute;left:-9px;top:calc(50% - 9px);border:9px solid transparent;border-right-color:var(--lavanda);border-left:0}
.ev-ops{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.ev-fic{border:1.5px dashed #B9A3DC;border-radius:14px;padding:12px 16px;margin:12px 0;background:var(--fondo)}.ev-fic h4{margin:0 0 5px}.ev-fic ul{margin:0;padding-left:20px}
.ev-gu{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.ev-gu .a3-op{display:block;text-align:center}.ev-gu svg{display:block;width:100%;max-width:120px;height:auto;margin:0 auto 6px}.ev-gu b{display:block}.ev-gu small{color:var(--tinta-suave)}
/* promesa */
.pm-ops{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:12px 0}.pm-ops .a3-op{display:block;text-align:center;font-weight:700}.pm-ops .a3-op.ya::after{content:" ✓";color:#2F7F70}
.pm-via{position:relative;height:166px;margin:8px 0;background:var(--fondo);border-radius:16px}
.pm-lin{position:absolute;left:8%;right:8%;top:117px;height:5px;border-radius:3px;background:#D5CBEB}
.pm-d{position:absolute;top:109px;width:21px;height:21px;margin-left:-10.5px;border-radius:50%;background:#fff;border:4px solid #B9A3DC;box-sizing:border-box}.pm-d span{position:absolute;top:21px;left:50%;transform:translateX(-50%);font-size:.8rem;font-weight:700;white-space:nowrap}
.pm-cel{position:absolute;top:43px;width:38px;margin-left:-19px;transition:left 1.4s cubic-bezier(.4,0,.3,1);z-index:2}.pm-cel svg{display:block;width:100%}
.pm-ban{position:absolute;top:9px;opacity:0;transition:opacity .4s}.pm-ban.si{opacity:1}.pm-ban::before{content:"";position:absolute;left:-1.5px;top:0;width:3px;height:104px;background:#C2500C}.pm-ban span{position:absolute;left:0;top:0;background:#C2500C;color:#fff;font-size:.76rem;font-weight:800;padding:3px 8px;border-radius:0 7px 7px 0;white-space:nowrap}.pm-ban.izq span{left:auto;right:0;border-radius:7px 0 0 7px}
/* estrella */
.sv-cols{display:grid;grid-template-columns:320px 1fr;gap:20px;align-items:center;margin-top:12px}.sv-cols svg{display:block;width:100%;height:auto}
.sv-r{fill:#E9E3F7;transition:fill .5s}.sv-r.si{fill:var(--c)}.sv-t{font-size:16px;font-weight:800;fill:#6D6893;text-anchor:middle}.sv-t.si{fill:#1B1A4A}
.sv-c{background:var(--lavanda);border-radius:14px;padding:13px 16px;font-weight:600;margin-bottom:10px}.sv-c small{display:block;font-weight:800;color:var(--sf-magenta);margin-bottom:3px}
.sv-ops{display:grid;gap:7px}.sv-ops .a3-op{padding:9px 13px}.sv-ops small{color:var(--tinta-suave)}
/* posta */
.po-fila{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:26px;margin:16px 0 14px}
.po-p{position:relative;font:inherit;border:1.5px solid var(--lavanda-2);border-radius:14px;background:#fff;padding:12px 6px;text-align:center;font-weight:700;font-size:.9rem;color:var(--tinta);transition:background .3s,border-color .3s,opacity .3s}
button.po-p{cursor:pointer}button.po-p:hover{border-color:#B9A3DC;box-shadow:var(--sombra-s)}.po-p small{display:block;font-weight:500;color:var(--tinta-suave);line-height:1.3;margin-top:3px}
.po-p svg{display:block;width:40px;height:40px;margin:0 auto 5px}.po-p+.po-p::before{content:"";position:absolute;left:-20px;top:calc(50% - 5px);width:9px;height:9px;border:solid #B83A7A;border-width:3px 3px 0 0;transform:rotate(45deg)}
.po-p.va{background:var(--ok-fondo);border-color:#7DBFAF}.po-p.no{background:var(--aviso-fondo);border-color:#E0A84A}.po-p.esp{opacity:.45}.po-p.ya::after{content:"✓";position:absolute;right:7px;top:3px;color:#2F7F70;font-weight:800}
.po-p.cli{border-style:dashed;background:var(--fondo)}
/* reclamo */
.re-cols{display:grid;grid-template-columns:210px 1fr;gap:20px;align-items:start;margin-top:12px}.re-cols.sin{grid-template-columns:1fr}
.re-cara{position:relative;background:linear-gradient(#FDF3E3,#F7E3C2);border-radius:18px;overflow:hidden}.re-cara img{display:block;width:100%;height:auto;opacity:0;transition:opacity .45s;position:absolute;left:0;bottom:0}.re-cara img:first-child{position:relative}.re-cara img.si{opacity:1}
.re-ani{margin-top:10px;font-size:.88rem;font-weight:700}.re-bar{height:13px;border-radius:7px;background:var(--lavanda);overflow:hidden;margin-top:5px}.re-bar i{display:block;height:100%;border-radius:7px;background:linear-gradient(90deg,#F0A24A,#4FA897);transition:width .6s}
.re-g{border-radius:15px;padding:11px 15px;margin-bottom:9px;max-width:92%;width:fit-content}.re-g small{display:block;font-weight:800;font-size:.78rem;margin-bottom:1px}
.re-g.cl{background:var(--aviso-fondo);border-bottom-left-radius:4px}.re-g.cl small{color:#8A5200}.re-g.yo{background:var(--lavanda);border-bottom-right-radius:4px;margin-left:auto}.re-g.yo small{color:var(--sf-violeta)}
.re-o{display:grid;gap:8px;margin-top:12px}.re-pas{font-weight:800;color:var(--sf-magenta);font-size:.9rem;margin:12px 0 0}
/* bandeja */
.ba-t{border:1.5px solid var(--lavanda-2);border-radius:18px;overflow:hidden;margin:12px 0}.ba-t header{background:linear-gradient(90deg,#4B4FA3,#5B2A86);color:#fff;font-weight:700;padding:10px 16px;display:flex;justify-content:space-between;gap:10px}
.ba-cu{padding:15px 16px;background:var(--fondo)}.ba-cu .re-g{max-width:88%}.ba-ops{display:grid;grid-template-columns:1fr 1fr;gap:9px}.ba-ops .a3-op{justify-content:center;font-weight:700}
.ba-tach{text-decoration:line-through;opacity:.55}
@media (max-width:720px){
  .cs-fila{grid-template-columns:1fr;gap:9px}.cs-f{display:flex;flex-direction:column-reverse;text-align:left;font-size:.88rem}.cs-vaso{height:30px;border-top:3px solid #C9BDE6;border-radius:12px;margin:3px 0 0}.cs-vaso i{top:0;right:auto;height:auto;width:var(--p,0%);background:linear-gradient(90deg,var(--a),var(--b))}.cs-vaso span{bottom:1px;font-size:.82rem}
  .ev-cab{grid-template-columns:66px 1fr;gap:12px}.ev-cab img{width:66px}.ev-glo{padding:11px 12px}.ev-ops,.ba-ops{grid-template-columns:1fr}.ev-gu{grid-template-columns:1fr!important;gap:8px}.ev-gu .a3-op{display:grid;grid-template-columns:52px 1fr;column-gap:12px;text-align:left;align-content:center;padding:8px 12px}.ev-gu svg{grid-row:1/3;width:52px;margin:0}.ev-gu b{align-self:end}.ev-gu small{align-self:start}
  .pm-ops{gap:6px}.pm-ops .a3-op{padding:10px 4px;font-size:.86rem}
  .sv-cols{grid-template-columns:1fr}.sv-cols svg{max-width:300px;margin:0 auto}.sv-t{font-size:19px}
  .po-fila{grid-template-columns:1fr;gap:20px}.po-p{display:grid;grid-template-columns:44px 1fr;column-gap:10px;text-align:left;align-items:center;padding:9px 12px}.po-p svg{grid-row:1/3;margin:0}.po-p small{margin:0}.po-p+.po-p::before{left:30px;top:-17px;transform:rotate(135deg)}
  .re-cols{grid-template-columns:1fr}.re-cara{width:150px;margin:0 auto}
}
@media (prefers-reduced-motion:reduce){.cs-vaso i,.pm-cel,.sv-r,.re-bar i,.re-cara img{transition:none}}
`;
if (!document.getElementById('estilos-adm6')) { const e = document.createElement('style'); e.id = 'estilos-adm6'; e.textContent = ESTILOS; document.head.appendChild(e); }

const quieto = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const caja = (cls, etq, b, resuelto, cuerpo) => `<div class="interactivo ${cls} ${resuelto ? 'resuelto' : ''}"><div class="etq">${esc(b.etiqueta || etq)}</div>
  ${b.titulo ? `<h3>${esc(b.titulo)}</h3>` : ''}${b.consigna ? `<div class="consigna">${md(b.consigna)}</div>` : ''}${b.intro ? `<p class="ayuda">${md(b.intro)}</p>` : ''}${cuerpo}</div>`;
const cerrar = (r, marcar) => { if (!r.classList.contains('resuelto')) { r.classList.add('resuelto'); marcar(); } };
const mezclar = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const idx = a => mezclar(a.map((_, k) => k));

/* ------------------------------------------------------------------ cascada */
// Cada venta suma fichas, que van llenando los recipientes en orden. Datos inventados.
export function bCascada(w, b, resuelto, marcar) {
  const V = b.vasos, tot = V.reduce((s, v) => s + v.fichas, 0), C = [['#8F95DB', '#4B4FA3'], ['#D77FAE', '#A32C67'], ['#F5B06E', '#C2500C'], ['#A48BC9', '#5B2A86'], ['#7CC4B4', '#2F7F70']];
  w.innerHTML = caja('cascada', '🎸 Vendé y mirá', b, resuelto, `<div class="cs-top"><div class="acciones"><button type="button" class="btn chico"></button></div><div class="cs-tot" aria-live="polite"></div></div><div class="cs-fila">${V.map((v, i) => `<div class="cs-f" style="--a:${C[i][0]};--b:${C[i][1]}"><div class="cs-vaso"><i></i><span></span></div>${esc(v.nombre)}</div>`).join('')}</div><div class="cs-r" aria-live="polite" style="margin-top:12px"></div>`);
  const r = w.firstElementChild, bt = r.querySelector('.btn'), F = [...r.querySelectorAll('.cs-f')], rr = r.querySelector('.cs-r'); let n = resuelto ? tot : 0;
  const ver = () => { let q = n; F.forEach((f, i) => { const x = Math.min(q, V[i].fichas); q -= x; f.style.setProperty('--p', x / V[i].fichas * 100 + '%'); f.querySelector('span').textContent = `${x} de ${V[i].fichas}`; f.classList.toggle('si', x === V[i].fichas); });
    r.querySelector('.cs-tot').innerHTML = `Entraron <b>${n}</b> fichas`; bt.textContent = n >= tot ? 'Volver a empezar' : n ? 'Otra venta +' : 'Hacer la primera venta +'; bt.classList.toggle('sec', n >= tot);
    const llenos = F.filter(f => f.classList.contains('si')).length; rr.innerHTML = !n ? '' : n >= tot ? `<div class="fb ok a3-entra"><b>Lo que comprobaste:</b> ${md(b.cierre)}</div>` : `<div class="cv-c a3-entra" style="margin:0">${md(b.pasos[Math.min(llenos, b.pasos.length - 1)])}</div>`;
    if (n >= tot) cerrar(r, marcar); };
  bt.onclick = () => { n = n >= tot ? 0 : Math.min(tot, n + b.por_venta); ver(); }; ver(); return true;
}

/* ------------------------------------------------------------------ entrevista */
const GUI = k => { const mast = (y, l) => `<path d="M55.500 ${y} h9 V${l} h-9z" fill="#4A2A18"/><path d="M53 ${y - 22} q7 -6 14 0 l-1.500 24 h-11z" fill="#6B3D22"/>${[0, 1, 2].map(i => `<path d="M49 ${y - 17 + i * 6} h22" stroke="#C9C2DD" stroke-width="2.500" stroke-linecap="round"/>`).join('')}<path d="M57.500 ${y} V${l + 62} M60 ${y} V${l + 62} M62.500 ${y} V${l + 62}" stroke="#F4EBDD" stroke-width=".8"/>`;
  if (k === 'electrica') return `<svg viewBox="0 0 120 210" aria-hidden="true"><path d="M44 116 Q22 104 30 126 Q36 140 30 154 Q22 192 60 196 Q98 192 90 154 Q84 140 92 118 Q96 100 76 116 Q60 126 44 116z" fill="#C2185B"/><path d="M50 130 Q40 170 58 184 Q86 180 78 134z" fill="#fff" opacity=".9"/><path d="M50 146 h20 M50 160 h20" stroke="#1B1A4A" stroke-width="5" stroke-linecap="round"/><path d="M52 176 h16" stroke="#8F89B5" stroke-width="4" stroke-linecap="round"/>${mast(34, 118)}</svg>`;
  const [a, c] = k === 'criolla' ? ['#E2A45C', '#B9722E'] : ['#8C4A24', '#5A2C12'];
  return `<svg viewBox="0 0 120 210" aria-hidden="true"><path d="M60 94 Q32 92 33 114 Q34 128 38 134 Q24 146 25 166 Q27 198 60 198 Q93 198 95 166 Q96 146 82 134 Q86 128 87 114 Q88 92 60 94z" fill="${a}" stroke="${c}" stroke-width="4"/><circle cx="60" cy="136" r="13" fill="#2B1710" stroke="#F4EBDD" stroke-width="2.500"/><path d="M46 176 h28" stroke="${c}" stroke-width="6" stroke-linecap="round"/>${k === 'acustica' ? '<path d="M76 134 q12 10 5 26 q-12 -4 -13 -14z" fill="#2B1710"/>' : ''}${mast(30, 122)}</svg>`; };
export function bEntrevista(w, b, resuelto, marcar) {
  w.innerHTML = caja('entrevista', '💬 Preguntá antes de ofrecer', b, resuelto, `<div class="ev-cab"><img src="${esc(b.img)}" alt="${esc(b.alt)}"><div class="ev-glo" aria-live="polite"></div></div><div class="ev-z"></div>`);
  const r = w.firstElementChild, g = r.querySelector('.ev-glo'), z = r.querySelector('.ev-z'), O = idx(b.preguntas); let H = [];
  const ficha = () => `<div class="ev-fic"><h4>Lo que averiguaste</h4>${H.some(k => b.preguntas[k].dato) ? `<ul>${H.filter(k => b.preguntas[k].dato).map(k => `<li>${md(b.preguntas[k].dato)}</li>`).join('')}</ul>` : `<span class="cn-vac">${H.length ? 'Todavía no hay datos que ayuden a elegir.' : 'Acá se van a anotar los datos que te sirvan.'}</span>`}</div>`;
  const preg = () => { z.innerHTML = `<p style="font-weight:700;margin:0 0 8px">${H.length < b.max ? `Elegí una pregunta. Te ${b.max - H.length === 1 ? 'queda 1' : `quedan ${b.max - H.length}`}.` : 'Ya hiciste tus preguntas.'}</p><div class="ev-ops">${O.map(k => `<button type="button" class="a3-op ${H.includes(k) ? 'on' : ''}" data-k="${k}" ${H.includes(k) || H.length >= b.max ? 'disabled' : ''}>${esc(b.preguntas[k].texto)}</button>`).join('')}</div>${ficha()}${H.length >= b.max ? `<div class="acciones"><button type="button" class="btn chico">Recomendar una guitarra →</button></div>` : ''}`;
    z.querySelectorAll('.a3-op').forEach(x => x.onclick = () => { const k = +x.dataset.k; H.push(k); g.innerHTML = md(b.preguntas[k].respuesta); preg(); }); const s = z.querySelector('.acciones .btn'); if (s) s.onclick = reco; };
  const reco = () => { z.innerHTML = `${ficha()}<p style="font-weight:700;margin:0 0 8px">${esc(b.recomendar)}</p><div class="ev-gu">${b.productos.map((p, k) => `<button type="button" class="a3-op" data-k="${k}">${GUI(p.dibujo)}<b>${esc(p.nombre)}</b><small>${esc(p.detalle)}</small></button>`).join('')}</div><div class="ev-r" aria-live="polite"></div>`;
    z.querySelectorAll('.a3-op').forEach(x => x.onclick = () => { const p = b.productos[x.dataset.k], rr = z.querySelector('.ev-r'); if (p.bien) { fin(H.filter(k => b.preguntas[k].dato).length); cerrar(r, marcar); return; }
      rr.innerHTML = `<div class="fb aviso a3-entra"><b>Pensalo otra vez.</b> ${md(p.nota)}</div><div class="acciones"><button type="button" class="btn chico sec">Volver a preguntar</button></div>`; rr.querySelector('button').onclick = () => { H = []; g.innerHTML = md(b.saludo); preg(); }; }); };
  const fin = c => { const p = b.productos.find(q => q.bien); g.innerHTML = md(b.gracias); z.innerHTML = `<div class="ev-gu" style="grid-template-columns:minmax(0,220px)"><div class="a3-op on" style="cursor:default">${GUI(p.dibujo)}<b>${esc(p.nombre)}</b><small>${esc(p.detalle)}</small></div></div><div class="fb ok a3-entra"><b>¡Esa es!</b> ${md(c === 0 ? b.sin_datos : b.explicacion)}</div><div class="acciones"><button type="button" class="btn chico sec">Probar con otras preguntas</button></div>`; z.querySelector('.btn').onclick = () => { H = []; g.innerHTML = md(b.saludo); preg(); }; };
  if (resuelto) fin(3); else { g.innerHTML = md(b.saludo); preg(); } return true;
}

/* ------------------------------------------------------------------ promesa */
export function bPromesa(w, b, resuelto, marcar) {
  const X = d => 8 + (d - 1) / (b.dias - 1) * 84, V = new Set(resuelto ? b.opciones.map((_, k) => k) : []);
  w.innerHTML = caja('promesa', '📅 Elegí qué prometer', b, resuelto, `<div class="pm-ops">${b.opciones.map((o, k) => `<button type="button" class="a3-op" data-k="${k}">${esc(o.texto)}</button>`).join('')}</div>
    <div class="pm-via" role="img" aria-label="${esc(b.alt)}"><div class="pm-lin"></div>${Array.from({ length: b.dias }, (_, i) => `<div class="pm-d" style="left:${X(i + 1)}%"><span>Día ${i + 1}</span></div>`).join('')}<div class="pm-ban"><span>Lo prometido</span></div><div class="pm-cel" style="left:${X(1)}%"><svg viewBox="0 0 38 62"><rect x="2" y="2" width="34" height="58" rx="7" fill="#1B1A4A"/><rect x="6" y="8" width="26" height="43" rx="2" fill="#8CCBB0"/><path d="M12 29 l5 6 l9 -12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19" cy="55.500" r="2.200" fill="#fff"/></svg></div></div><div class="pm-r" aria-live="polite"></div>`);
  const r = w.firstElementChild, rr = r.querySelector('.pm-r'), cel = r.querySelector('.pm-cel'), ban = r.querySelector('.pm-ban'), B = [...r.querySelectorAll('.pm-ops .a3-op')]; let t;
  const ya = () => B.forEach((x, k) => x.classList.toggle('ya', V.has(k)));
  const fin = () => `<div class="fb ok a3-entra"><b>Lo que comprobaste:</b> ${md(b.cierre)}</div>`;
  B.forEach((x, k) => x.onclick = () => { clearTimeout(t); const o = b.opciones[k]; B.forEach(y => y.classList.toggle('on', y === x)); rr.innerHTML = ''; ban.style.left = X(o.dia) + '%'; ban.classList.add('si'); ban.classList.toggle('izq', o.dia >= b.dias - 1);
    cel.style.transition = 'none'; cel.style.left = X(1) + '%'; void cel.offsetWidth; cel.style.transition = ''; cel.style.left = X(b.listo) + '%';
    t = setTimeout(() => { V.add(k); ya(); const todas = V.size === b.opciones.length; rr.innerHTML = `<div class="cv-c a3-entra" style="margin:0 0 10px"><small>${esc(o.siente)}</small>${md(o.explicacion)}</div>${todas ? fin() : '<p class="ayuda">Probá también las otras promesas y compará.</p>'}`; if (todas) cerrar(r, marcar); }, quieto() ? 0 : 1450); });
  ya(); if (resuelto) rr.innerHTML = fin(); return true;
}

/* ------------------------------------------------------------------ estrella */
export function bEstrella(w, b, resuelto, marcar) {
  const D = b.dimensiones, C = ['#4B4FA3', '#B83A7A', '#C2500C', '#2F7F70', '#5B2A86'], P = (g, d) => { const a = (-90 + g) * Math.PI / 180; return [170 + d * Math.cos(a), 165 + d * Math.sin(a)].map(v => +v.toFixed(1)); };
  w.innerHTML = caja('estrella', '⭐ Encendé la estrella', b, resuelto, `<div class="sv-cols"><svg viewBox="-32 10 404 300" role="img" aria-label="${esc(b.alt)}">${D.map((d, i) => { const g = i * 72, t = P(g, i === 1 || i === 4 ? 154 : 128); return `<path class="sv-r" data-i="${i}" style="--c:${C[i]}" d="M170 165 L${P(g - 36, 46)} L${P(g, 112)} L${P(g + 36, 46)}z" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>${d.corto.split('|').map((l, k, a) => `<text class="sv-t" data-i="${i}" x="${t[0]}" y="${t[1] + (k - (a.length - 1) / 2) * 17 + 5}">${esc(l)}</text>`).join('')}`; }).join('')}<circle cx="170" cy="165" r="17" fill="#fff"/><text x="170" y="171" text-anchor="middle" font-size="16" font-weight="800" fill="#5B2A86" class="sv-n"></text></svg><div class="sv-z" aria-live="polite"></div></div>`);
  const r = w.firstElementChild, z = r.querySelector('.sv-z'), luz = i => { r.querySelectorAll(`[data-i="${i}"].sv-r,[data-i="${i}"].sv-t`).forEach(e => e.classList.add('si')); }; let n = 0;
  const num = () => { r.querySelector('.sv-n').textContent = n; };
  const fin = () => { z.innerHTML = `<div class="fb ok a3-entra">${md(b.cierre)}</div><ul style="margin:10px 0 0;padding-left:20px">${D.map(d => `<li><b>${esc(d.nombre)}:</b> ${esc(d.texto)}</li>`).join('')}</ul>`; };
  const ver = () => { const q = b.casos[n]; num(); z.innerHTML = `<div class="sv-c a3-entra"><small>Comentario ${n + 1} de ${b.casos.length}</small>${md(q.texto)}</div><div class="sv-ops">${D.map((d, k) => `<button type="button" class="a3-op" data-k="${k}"><span><b>${esc(d.nombre)}</b> <small>${esc(d.texto)}</small></span></button>`).join('')}</div><div class="sv-f"></div>`;
    const f = z.querySelector('.sv-f'), B = z.querySelectorAll('.a3-op'); B.forEach(x => x.onclick = () => { if (+x.dataset.k !== q.dim) { f.innerHTML = `<div class="fb aviso"><b>Pensalo otra vez.</b> ${md(q.pista)}</div>`; return; }
      B.forEach(y => { y.disabled = true; }); x.classList.add('on'); luz(q.dim); n++; num(); f.innerHTML = `<div class="fb ok a3-entra">${md(q.explicacion)}</div><div class="acciones"><button type="button" class="btn chico">${n === b.casos.length ? 'Terminar' : 'Siguiente comentario →'}</button></div>`; f.querySelector('button').onclick = () => { if (n < b.casos.length) ver(); else { fin(); cerrar(r, marcar); } }; }); };
  if (resuelto) { n = b.casos.length; D.forEach((_, i) => luz(i)); num(); fin(); } else ver(); return true;
}

/* ------------------------------------------------------------------ posta */
const POS = {
  recepcion: '<path d="M6 26 h36 v16 H6z" fill="#5B2A86"/><path d="M3 21 h42 v6 H3z" fill="#8F6DBB"/><path d="M15 4 h18 v15 H15z" fill="#EFEAFB" stroke="#5B2A86" stroke-width="2.500"/><path d="M19 9 h10 M19 14 h6" stroke="#5B2A86" stroke-width="2"/>',
  repuestos: '<path d="M5 16 L24 7 L43 16 V36 L24 45 L5 36z" fill="#E2A45C"/><path d="M5 16 L24 25 L43 16 M24 25 V45" fill="none" stroke="#A97230" stroke-width="2.500"/><path d="M14 11.500 L33 21 v7" fill="none" stroke="#fff" stroke-width="3"/>',
  taller: '<path d="M30 5 a11 11 0 0 0 -9 15 L6 35 a4.500 4.500 0 0 0 7 7 L28 27 a11 11 0 0 0 14 -14 l-7 6 l-6 -1 l-1 -6z" fill="#2F7F70"/>',
  entrega: '<rect x="13" y="4" width="22" height="38" rx="5" fill="#1B1A4A"/><rect x="16" y="9" width="16" height="26" fill="#8CCBB0"/><path d="M19 22 l4 5 l7 -9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="24" cy="38.500" r="1.600" fill="#fff"/>',
  cliente: '<circle cx="24" cy="13" r="9" fill="#C2500C"/><path d="M8 42 V36 a16 13 0 0 1 32 0 V42z" fill="#C2500C"/>',
};
export function bPosta(w, b, resuelto, marcar) {
  const P = b.postas, V = new Set(resuelto ? P.map((_, k) => k) : []);
  w.innerHTML = caja('posta', '🤝 Tocá un eslabón', b, resuelto, `<div class="po-fila">${P.map((p, k) => `<button type="button" class="po-p" data-k="${k}"><svg viewBox="0 0 48 48" aria-hidden="true">${POS[p.id]}</svg><span>${esc(p.nombre)}</span><small>${esc(p.tarea)}</small></button>`).join('')}<div class="po-p cli"><svg viewBox="0 0 48 48" aria-hidden="true">${POS.cliente}</svg><span>Cliente externo</span><small>${esc(b.cliente)}</small></div></div><div class="po-r" aria-live="polite"></div>`);
  const r = w.firstElementChild, E = [...r.querySelectorAll('.po-p')], rr = r.querySelector('.po-r'); let T = [];
  const ya = () => E.forEach((e, k) => e.classList.toggle('ya', V.has(k))), fin = () => `<div class="fb ok a3-entra"><b>Lo que comprobaste:</b> ${md(b.cierre)}</div>`;
  E.slice(0, P.length).forEach((x, k) => x.onclick = () => { T.forEach(clearTimeout); T = []; rr.innerHTML = ''; E.forEach(e => e.classList.remove('va', 'no', 'esp')); const m = quieto() ? 0 : 380;
    for (let i = 0; i < k; i++) T.push(setTimeout(() => E[i].classList.add('va'), m * i));
    T.push(setTimeout(() => { E[k].classList.add('no'); E.slice(k + 1).forEach(e => e.classList.add('esp')); V.add(k); ya(); const todas = V.size === P.length;
      rr.innerHTML = `<div class="cv-c a3-entra" style="margin:0 0 10px"><small>Si falla ${esc(P[k].nombre.toLowerCase())}</small>${md(P[k].falla)}</div>${todas ? fin() : `<p class="ayuda">Ya probaste ${V.size} de ${P.length}. Tocá otro eslabón.</p>`}`; if (todas) cerrar(r, marcar); }, m * k)); });
  ya(); if (resuelto) rr.innerHTML = fin(); return true;
}

/* ------------------------------------------------------------------ reclamo */
// Con "caras" (cuatro imágenes, de enojado a contento) se ve al cliente; sin ellas, queda solo el medidor.
export function bReclamo(w, b, resuelto, marcar) {
  const T = b.turnos, hay = !!b.caras;
  w.innerHTML = caja('reclamo', '🗣️ Atendé el reclamo', b, resuelto, `<div class="re-cols ${hay ? '' : 'sin'}"><div><div class="re-cara" ${hay ? '' : 'hidden'}>${hay ? b.caras.map((c, i) => `<img src="${esc(c)}" alt="${i ? '' : esc(b.alt)}">`).join('') : ''}</div><div class="re-ani"><span></span><div class="re-bar"><i></i></div></div></div><div><div class="re-ch" aria-live="polite"></div><div class="re-z"></div></div></div>`);
  const r = w.firstElementChild, ch = r.querySelector('.re-ch'), z = r.querySelector('.re-z'); let n = 0;
  const animo = v => { const e = Math.max(0, Math.min(3, v)); r.querySelectorAll('.re-cara img').forEach((m, i) => m.classList.toggle('si', i === e)); r.querySelector('.re-ani span').textContent = `${b.cliente}: ${b.animos[e]}`; r.querySelector('.re-bar i').style.width = 10 + e * 30 + '%'; };
  const glo = (q, t) => { const d = document.createElement('div'); d.className = `re-g ${q} a3-entra`; d.innerHTML = `<small>${q === 'cl' ? esc(b.cliente) : 'Vos'}</small>${md(t)}`; ch.appendChild(d); };
  const fin = () => { animo(3); z.innerHTML = `<div class="fb ok a3-entra">${md(b.cierre)}</div><div class="acciones"><button type="button" class="btn chico sec">Atenderlo de nuevo</button></div>`; z.querySelector('.btn').onclick = () => { ch.innerHTML = ''; n = 0; ver(); }; };
  const ver = () => { const q = T[n]; animo(q.animo); glo('cl', q.cliente);
    z.innerHTML = `<p class="re-pas">Paso ${n + 1} de ${T.length}. ¿Qué le respondés?</p><div class="re-o">${idx(q.opciones).map(k => `<button type="button" class="a3-op" data-k="${k}">${esc(q.opciones[k].texto)}</button>`).join('')}</div><div class="re-f"></div>`;
    const f = z.querySelector('.re-f'); z.querySelectorAll('.a3-op').forEach(x => x.onclick = () => { const o = q.opciones[x.dataset.k]; if (!o.bien) { animo(q.animo - 1); f.innerHTML = `<div class="fb aviso a3-entra"><b>Probá con otra respuesta.</b> ${md(o.nota)}</div>`; return; }
      glo('yo', o.texto); animo(T[n + 1]?.animo ?? 3); z.innerHTML = `<div class="fb ok a3-entra"><b>${esc(q.paso)}.</b> ${md(o.nota)}</div><div class="acciones"><button type="button" class="btn chico">${n === T.length - 1 ? 'Terminar' : 'Seguir →'}</button></div>`;
      z.querySelector('button').onclick = () => { n++; if (n < T.length) ver(); else { glo('cl', b.despedida); fin(); cerrar(r, marcar); } }; }); };
  if (resuelto) { T.forEach(q => { glo('cl', q.cliente); glo('yo', q.opciones.find(o => o.bien).texto); }); glo('cl', b.despedida); fin(); } else ver(); return true;
}

/* ------------------------------------------------------------------ bandeja */
export function bBandeja(w, b, resuelto, marcar) {
  w.innerHTML = caja('bandeja', '✉️ ¿La enviás así?', b, resuelto, '<div class="ba-z"></div>'); const r = w.firstElementChild, z = r.querySelector('.ba-z'), M = b.mensajes; let n = 0;
  const fin = () => { z.innerHTML = `<div class="fb ok a3-entra">${md(b.cierre)}</div><div class="acciones"><button type="button" class="btn chico sec">Revisarlas de nuevo</button></div>`; z.querySelector('.btn').onclick = () => { n = 0; ver(); }; };
  const ver = () => { const q = M[n]; z.innerHTML = `<div class="ba-t a3-entra"><header><span>${esc(b.cuenta)}</span><span>${n + 1} de ${M.length}</span></header><div class="ba-cu"><div class="re-g cl"><small>Cliente</small>${md(q.pregunta)}</div><div class="re-g yo"><small>Borrador</small><span class="ba-b">${md(q.borrador)}</span></div><div class="ba-n"></div></div></div><div class="ba-ops"><button type="button" class="a3-op" data-v="1">Enviarla así</button><button type="button" class="a3-op" data-v="0">Escribirla de otra manera</button></div><div class="ba-f" aria-live="polite"></div>`;
    const f = z.querySelector('.ba-f'), B = z.querySelectorAll('.a3-op'); B.forEach(x => x.onclick = () => { if ((x.dataset.v === '1') !== q.sirve) { f.innerHTML = `<div class="fb aviso"><b>Leela otra vez.</b> ${md(q.pista)}</div>`; return; }
      B.forEach(y => { y.disabled = true; }); x.classList.add('on'); if (!q.sirve) { z.querySelector('.ba-b').classList.add('ba-tach'); z.querySelector('.ba-n').innerHTML = `<div class="re-g yo a3-entra" style="background:var(--ok-fondo)"><small>Nueva respuesta</small>${md(q.mejor)}</div>`; }
      f.innerHTML = `<div class="fb ok a3-entra">${md(q.explicacion)}</div><div class="acciones"><button type="button" class="btn chico">${n === M.length - 1 ? 'Terminar' : 'Siguiente mensaje →'}</button></div>`; f.querySelector('button').onclick = () => { n++; if (n < M.length) ver(); else { fin(); cerrar(r, marcar); } }; }); };
  resuelto ? fin() : ver(); return true;
}
