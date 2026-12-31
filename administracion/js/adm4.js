// ACOMPAÑAMIENTO PEDAGÓGICO · recursos y actividades de Administración, clase 4
// puesto (vender lo que hay o partir de lo que se necesita), demanda (de la necesidad a la demanda), expediente (etapas de
// una investigación), muestra (a quiénes se pregunta cambia el resultado), encuesta (arreglar preguntas) y quien (tablero
// para armar segmentos). Los botones .a3-op y la entrada .a3-entra vienen de adm3.js.
import { esc, md } from './estado.js';

const ESTILOS = `
/* puesto */
.pu-bts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
.pu-bts .a3-op{justify-content:center;text-align:center;font-weight:700}
.pu-svg{display:block;width:100%;height:auto;border-radius:16px}
.pu-prod,.pu-p{transition:opacity .45s,transform .6s cubic-bezier(.3,1.1,.5,1)}
.pu-filas{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px}
.pu-filas div{background:var(--fondo);border-radius:12px;padding:11px 14px;font-size:.94rem}
.pu-filas b{display:block;font-size:.84rem;color:var(--sf-violeta);margin-bottom:2px}
/* demanda */
.dm-paso{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin:14px 0}
.dm-e{position:relative;border-radius:14px;border:1.5px solid var(--lavanda-2);background:var(--fondo);padding:11px 13px;font-size:.92rem;min-height:84px;color:var(--tinta-suave);transition:all .3s}
.dm-e b{display:block;font-size:1rem;color:var(--tinta)}
.dm-e+.dm-e::before{content:"";position:absolute;left:-17px;top:calc(50% - 6px);width:10px;height:10px;border:solid #B9AEDC;border-width:3px 3px 0 0;transform:rotate(45deg)}
.dm-e.on{background:var(--sf-violeta);border-color:var(--sf-violeta);color:#EDE3FA}.dm-e.on b{color:#fff}
.dm-e.no{background:var(--aviso-fondo);border-color:#EBCB8E;color:#6E4700}.dm-e.no b{color:#6E4700}
.dm-beb{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:10px 0}
.dm-beb .a3-op{flex-direction:column;align-items:center;gap:6px;font-weight:700}
.dm-beb svg.dm-b{width:52px;height:62px}
.dm-f{display:inline-flex;gap:3px;vertical-align:middle}.dm-f i{width:17px;height:17px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFE08A,#F0A81E);border:1.5px solid #C98A12}
.dm-tiene{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-weight:700;margin:10px 0}
/* expediente */
.ex-pest{display:flex;gap:5px;margin:14px 0 0;padding-left:12px}
.ex-t{min-width:46px;padding:7px 12px 9px;border-radius:11px 11px 0 0;background:#E2C9A2;color:#7A5A2B;font-weight:800;text-align:center;font-size:.92rem;opacity:.55;transition:all .25s}
.ex-t.visto{opacity:.85}.ex-t.on{background:#F3DDB7;opacity:1;color:#5B3F16;padding-top:11px;margin-top:-4px}
.ex-c{background:#F3DDB7;border-radius:12px;padding:12px;box-shadow:0 7px 18px rgba(90,60,20,.16)}
.ex-h{background:#fff;border-radius:8px;padding:18px 20px;display:grid;grid-template-columns:66px 1fr;gap:16px;align-items:start}
.ex-h svg{width:66px;height:66px}
.ex-h h4{margin:0 0 5px;font-size:1.15rem}.ex-h p{margin:6px 0}
.ex-ej{background:var(--lavanda);border-radius:10px;padding:10px 13px}
/* muestra */
.mu-ley{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:.9rem;font-weight:600;margin:10px 0 4px}.mu-ley i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:6px;vertical-align:-1px}
.mu-svg{display:block;width:100%;height:auto;background:var(--fondo);border-radius:16px}
.mu-p{transition:opacity .4s}.mu-svg.con .mu-p{opacity:.18}.mu-svg.con .mu-p.si{opacity:1}
.mu-p .mu-r{opacity:0;transition:opacity .4s}.mu-p.si .mu-r{opacity:1}
.mu-ops{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:12px 0}
.mu-bar{display:grid;grid-template-columns:minmax(120px,auto) 1fr 52px;gap:8px 12px;align-items:center;font-size:.92rem;font-weight:700;margin:10px 0}
.mu-b{height:18px;border-radius:9px;background:var(--lavanda);overflow:hidden}.mu-b i{display:block;height:100%;width:0;border-radius:9px;transition:width .7s ease}
/* encuesta */
.eq-hoja{position:relative;background:#fff;border:1.5px solid #D9D2EC;border-radius:12px;padding:30px 20px 18px;margin:24px 0 14px;box-shadow:0 6px 16px rgba(27,26,74,.1)}
.eq-hoja::before{content:"";position:absolute;left:calc(50% - 42px);top:-13px;width:84px;height:25px;border-radius:8px;background:linear-gradient(#A9A4C4,#7F799F)}
.eq-hoja small{display:block;font-weight:800;color:var(--sf-magenta);margin-bottom:4px}
.eq-q{font-size:1.16rem;font-weight:700;margin:0;transition:color .3s}
.eq-q.vieja{text-decoration:line-through;text-decoration-color:var(--sf-magenta);color:var(--tinta-suave);font-size:1rem;font-weight:600}
.eq-n{font-size:1.16rem;font-weight:700;margin:8px 0 0;color:#17694A}
.eq-ops{display:grid;gap:9px}.eq-t{font-weight:700;margin:0 0 8px}
/* quien */
.qn-ped{background:var(--lavanda);border-radius:14px;padding:13px 16px;margin:12px 0}
.qn-ped small{display:block;font-weight:800;color:var(--sf-magenta);margin-bottom:3px}
.qn-filtros{display:grid;grid-template-columns:repeat(2,1fr);gap:12px 18px;margin:12px 0}
.qn-g{font-size:.86rem;font-weight:800;color:var(--tinta-suave)}
.qn-ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.qn-c{font:inherit;font-size:.89rem;font-weight:700;border:1.5px solid var(--lavanda-2);background:#fff;color:var(--tinta);padding:7px 12px;border-radius:999px;cursor:pointer;transition:all .2s}
.qn-c:hover{border-color:#B9A3DC}.qn-c.on{background:var(--sf-violeta);border-color:var(--sf-violeta);color:#fff}
.qn-c:focus-visible{outline:3px solid var(--sf-naranja);outline-offset:2px}
.qn-tab{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;perspective:1100px}
.qn-k{position:relative;transform-style:preserve-3d;transition:transform .6s cubic-bezier(.4,.1,.3,1)}
.qn-k.baja{transform:rotateY(180deg)}
.qn-f{backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#fff;border:1.5px solid var(--lavanda-2);border-radius:16px;overflow:hidden;height:100%;box-shadow:var(--sombra-s);display:flex;flex-direction:column}
.qn-f img{display:block;width:100%;height:auto;aspect-ratio:1/.92;object-fit:contain;object-position:bottom;background:linear-gradient(#EFEAFB,#DDD2F3);padding:8px 8px 0;box-sizing:border-box}
.qn-d{padding:9px 11px 11px;font-size:.83rem;line-height:1.42;color:var(--tinta-suave)}.qn-d b{display:block;font-size:.98rem;color:var(--tinta)}
.qn-v{position:absolute;inset:0;transform:rotateY(180deg);backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:16px;background:repeating-linear-gradient(45deg,#5B2A86 0 12px,#673494 12px 24px);display:grid;place-items:center;text-align:center;padding:8px;color:#fff;font-weight:700;font-size:.92rem;opacity:.8}
.qn-cta{font-weight:700;margin:12px 0 0}
@media (max-width:720px){
  .pu-filas,.mu-ops{grid-template-columns:1fr}
  .dm-paso{grid-template-columns:1fr;gap:20px}.dm-e{min-height:0}.dm-e+.dm-e::before{left:calc(50% - 6px);top:-17px;transform:rotate(135deg)}
  .dm-beb{gap:6px;grid-template-columns:repeat(3,minmax(0,1fr))}.dm-beb .dm-f{flex-wrap:wrap;justify-content:center;gap:2px}.dm-beb .dm-f i{width:13px;height:13px}.dm-beb .a3-op{padding:10px 3px;font-size:.84rem;text-align:center}
  .ex-pest{padding-left:6px;gap:3px}.ex-t{min-width:0;flex:1;padding-left:4px;padding-right:4px}.ex-h{grid-template-columns:1fr;gap:8px;padding:15px}
  .mu-bar{grid-template-columns:1fr 48px;gap:3px 10px}.mu-bar>span:nth-child(3n+1){grid-column:1/-1;margin-top:5px}
  .qn-filtros{grid-template-columns:1fr}.qn-tab{grid-template-columns:1fr 1fr;gap:9px}.qn-d{padding:8px 9px;font-size:.8rem}
}
@media (prefers-reduced-motion:reduce){.qn-k,.pu-prod,.pu-p,.mu-b i{transition:none}}
`;
if (!document.getElementById('estilos-adm4')) { const e = document.createElement('style'); e.id = 'estilos-adm4'; e.textContent = ESTILOS; document.head.appendChild(e); }

const caja = (cls, etq, b, resuelto, cuerpo) => `<div class="interactivo ${cls} ${resuelto ? 'resuelto' : ''}"><div class="etq">${esc(b.etiqueta || etq)}</div>
  ${b.titulo ? `<h3>${esc(b.titulo)}</h3>` : ''}${b.consigna ? `<div class="consigna">${md(b.consigna)}</div>` : ''}${b.intro ? `<p class="ayuda">${md(b.intro)}</p>` : ''}${cuerpo}</div>`;
const cerrar = (r, marcar) => { if (!r.classList.contains('resuelto')) { r.classList.add('resuelto'); marcar(); } };
const mezclar = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const COL = ['#5B2A86', '#C2500C', '#2F7F70', '#A32C67', '#4B4FA3', '#7E5038'];
// Figura simple de una persona, con los pies en 0,0
const persona = (c, extra = '') => `<path d="M-13 0 V-22 a13 13 0 0 1 26 0 V0z" fill="${c}"/><circle cy="-45" r="10.5" fill="${c}"/>${extra}`;

/* ------------------------------------------------------------------ puesto */
export function bPuesto(w, b, resuelto, marcar) {
  const taza = '<path d="M-15 -30 h26 v22 q0 8 -8 8 h-10 q-8 0 -8 -8z" fill="#fff" stroke="#8A5A3C" stroke-width="2.5"/><path d="M11 -25 q11 0 11 8 t-11 8" fill="none" stroke="#8A5A3C" stroke-width="2.5"/><rect x="-13" y="-27" width="22" height="6" fill="#7A4A2A"/><path d="M-8 -36 q-4 -6 0 -11 M2 -36 q-4 -6 0 -11" fill="none" stroke="#B9AEDC" stroke-width="2.5" stroke-linecap="round"/>';
  const botella = c => `<path d="M-6 -54 h12 v9 q8 5 8 14 V-6 q0 6 -6 6 h-16 q-6 0 -6 -6 V-31 q0 -9 8 -14z" fill="${c}" opacity=".92"/><rect x="-7" y="-60" width="14" height="8" rx="2" fill="#1B1A4A"/><rect x="-14" y="-29" width="28" height="14" fill="#fff" opacity=".85"/><path d="M-9 -38 v-3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
  const X = [92, 142, 192, 242];
  w.innerHTML = caja('puesto', '👓 Cambiá la mirada', b, resuelto, `<div class="pu-bts">${b.miradas.map((m, i) => `<button type="button" class="a3-op" data-i="${i}">${esc(m.nombre)}</button>`).join('')}</div>
    <svg class="pu-svg" viewBox="0 0 660 250" role="img" aria-label="${esc(b.alt)}"><rect width="660" height="250" fill="#EAF2FB"/><rect y="188" width="660" height="62" fill="#BFE0C2"/><path d="M0 206 h660" stroke="#fff" stroke-width="3" opacity=".8"/><circle cx="600" cy="48" r="25" fill="#F7B733"/><g stroke="#F7B733" stroke-width="5" stroke-linecap="round">${Array.from({ length: 8 }, (_, k) => { const a = k * Math.PI / 4; return `<path d="M${(600 + 34 * Math.cos(a)).toFixed(1)} ${(48 + 34 * Math.sin(a)).toFixed(1)} L${(600 + 43 * Math.cos(a)).toFixed(1)} ${(48 + 43 * Math.sin(a)).toFixed(1)}"/>`; }).join('')}</g>
      <g stroke="#fff" stroke-width="4" fill="none"><path d="M440 188 v-62 h112 v62"/><path d="M440 126 l112 62 M552 126 l-112 62 M468 126 v62 M496 126 v62 M524 126 v62 M440 146 h112 M440 167 h112" stroke-width="1.2"/></g>
      <rect x="54" y="52" width="8" height="172" fill="#5B2A86"/><rect x="272" y="52" width="8" height="172" fill="#5B2A86"/><rect x="48" y="146" width="238" height="80" rx="6" fill="#7A45AE"/><rect x="42" y="138" width="250" height="13" rx="5" fill="#E2C7A0"/>
      ${X.map(x => `<g class="pu-prod" data-m="0"><g transform="translate(${x} 138)">${taza}</g></g>`).join('')}${X.map((x, k) => `<g class="pu-prod" data-m="1"><g transform="translate(${x} 138)">${botella(['#5FB4E5', '#F78B45', '#5FB4E5', '#6CBF73'][k])}</g></g>`).join('')}
      <path d="M38 62 L54 26 H280 L296 62z" fill="#A32C67"/>${[0, 2, 4, 6].map(k => `<path d="M${38 + k * 36.86} 62 L${54 + k * 32.3} 26 h32.3 L${74.9 + k * 36.86} 62z" fill="#fff"/>`).join('')}${Array.from({ length: 7 }, (_, k) => `<path d="M${38 + k * 36.86} 62 h36.86 a18.4 12 0 0 1 -36.86 0z" fill="${k % 2 ? '#A32C67' : '#fff'}"/>`).join('')}
      ${[0, 1, 2, 3, 4, 5].map(k => `<g class="pu-p" data-k="${k}"><g transform="translate(${330 + k * 48} 232)">${persona(COL[k], '<path d="M-6 -47 q6 6 12 0" fill="none"/>')}</g></g>`).join('')}</svg>
    <div class="pu-filas" aria-live="polite"></div>`);
  const r = w.firstElementChild, vis = new Set(resuelto ? [0, 1] : []);
  const ver = i => { const m = b.miradas[i]; vis.add(i);
    r.querySelectorAll('.a3-op').forEach((x, k) => { x.classList.toggle('on', k === i); x.setAttribute('aria-pressed', k === i); });
    r.querySelectorAll('.pu-prod').forEach(x => { const si = +x.dataset.m === i; x.style.opacity = si ? 1 : 0; x.style.transform = si ? 'none' : 'translateY(-14px)'; });
    r.querySelectorAll('.pu-p').forEach(x => { const si = +x.dataset.k < m.fila; x.style.opacity = si ? 1 : 0; x.style.transform = si ? 'none' : 'translateX(90px)'; x.style.transitionDelay = si ? `${x.dataset.k * 90}ms` : '0ms'; });
    r.querySelector('.pu-filas').innerHTML = m.textos.map((t, k) => `<div class="a3-entra"><b>${esc(b.rotulos[k])}</b>${md(t)}</div>`).join('');
    if (vis.size === 2) cerrar(r, marcar); };
  r.querySelectorAll('.a3-op').forEach(x => x.onclick = () => ver(+x.dataset.i));
  ver(0); return true;
}

/* ------------------------------------------------------------------ demanda */
// Una persona con sed y unas fichas. Según lo que quiere tomar y lo que puede pagar, el deseo se vuelve demanda o no.
const BEB = {
  agua: '<path d="M20 4 h12 v9 q8 5 8 14 V56 q0 5 -5 5 H17 q-5 0 -5 -5 V27 q0 -9 8 -14z" fill="#7CC4EC"/><rect x="18" y="0" width="16" height="8" rx="2" fill="#2E6F96"/><rect x="12" y="30" width="28" height="14" fill="#fff" opacity=".9"/>',
  jugo: '<path d="M10 14 h32 l-4 42 q-1 5 -6 5 H20 q-5 0 -6 -5z" fill="#fff" stroke="#A79DCF" stroke-width="2"/><path d="M11.500 26 h29 l-3 30 q-1 4 -5 4 H20 q-4 0 -5 -4z" fill="#F78B45"/><path d="M28 24 L34 2" stroke="#A32C67" stroke-width="4" stroke-linecap="round"/><circle cx="41" cy="15" r="8" fill="#FFB547" stroke="#F0731E" stroke-width="2.500"/>',
  licuado: '<path d="M9 16 h34 l-5 40 q-1 5 -6 5 H20 q-5 0 -6 -5z" fill="#CF5A95"/><path d="M7 16 q19 -22 38 0z" fill="#FBE3EE" stroke="#CF5A95" stroke-width="1.500"/><path d="M28 6 L32 -1" stroke="#5B2A86" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="34" r="3" fill="#fff" opacity=".6"/><circle cx="30" cy="44" r="3" fill="#fff" opacity=".6"/>',
};
export function bDemanda(w, b, resuelto, marcar) {
  const fichas = n => `<span class="dm-f" aria-label="${n} fichas">${'<i></i>'.repeat(n)}</span>`;
  w.innerHTML = caja('demanda', '🥤 Del deseo a la demanda', b, resuelto, `<div class="dm-tiene">${esc(b.tiene_texto)} ${fichas(b.tiene)}</div>
    <div class="dm-paso" aria-live="polite"><div class="dm-e on"><b>Necesidad</b>${esc(b.necesidad)}</div><div class="dm-e"></div><div class="dm-e"></div></div>
    <p style="font-weight:700;margin:0">${esc(b.pregunta)}</p><div class="dm-beb">${b.bebidas.map((x, i) => `<button type="button" class="a3-op" data-i="${i}"><svg class="dm-b" viewBox="0 -3 52 65" aria-hidden="true">${BEB[x.tipo]}</svg>${esc(x.nombre)}${fichas(x.precio)}</button>`).join('')}</div><div class="dm-r" aria-live="polite"></div>`);
  const r = w.firstElementChild, E = r.querySelectorAll('.dm-e'), vio = { si: resuelto, no: resuelto };
  const limpio = () => { E[1].className = 'dm-e'; E[2].className = 'dm-e'; E[1].innerHTML = '<b>Deseo</b>Todavía no eligió.'; E[2].innerHTML = '<b>Demanda</b>Depende de si puede y está dispuesto a comprarla.'; };
  r.querySelectorAll('.a3-op').forEach(x => x.onclick = () => { const q = b.bebidas[+x.dataset.i], puede = q.precio <= b.tiene; vio[puede ? 'si' : 'no'] = true;
    r.querySelectorAll('.a3-op').forEach(y => y.classList.toggle('on', y === x));
    E[1].className = 'dm-e on'; E[1].innerHTML = `<b>Deseo</b>${esc(q.deseo)}`;
    E[2].className = 'dm-e ' + (puede ? 'on' : 'no'); E[2].innerHTML = `<b>${puede ? 'Demanda' : 'Todavía no es demanda'}</b>${esc(puede ? 'Lo quiere y lo puede pagar.' : 'Lo quiere, pero hoy no lo puede pagar.')}`;
    const falta = !(vio.si && vio.no);
    r.querySelector('.dm-r').innerHTML = `<div class="fb ${puede ? 'ok' : 'aviso'} a3-entra">${md(q.explicacion)}${falta ? `<br><b>${puede ? 'Ahora probá con una bebida que no pueda pagar.' : 'Ahora probá con una que sí pueda pagar.'}</b>` : `<br><b>Lo que comprobaste:</b> ${md(b.cierre)}`}</div>`;
    if (!falta) cerrar(r, marcar); });
  limpio(); return true;
}

/* ------------------------------------------------------------------ expediente */
const IC = [
  '<circle cx="28" cy="28" r="17" fill="#EFEAFB" stroke="#5B2A86" stroke-width="4"/><path d="M41 41 L57 57" stroke="#5B2A86" stroke-width="7" stroke-linecap="round"/><path d="M22 24 q0 -7 7 -7 t6 7 q0 4 -6 6 v3 M29 39 v.5" fill="none" stroke="#B83A7A" stroke-width="4" stroke-linecap="round"/>',
  '<rect x="8" y="12" width="50" height="46" rx="6" fill="#EFEAFB" stroke="#5B2A86" stroke-width="4"/><path d="M8 25 h50 M21 6 v11 M45 6 v11" stroke="#5B2A86" stroke-width="4" stroke-linecap="round"/><path d="M18 40 l6 6 l11 -12" fill="none" stroke="#3E8E7E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
  '<path d="M8 12 h36 q6 0 6 6 v16 q0 6 -6 6 H26 l-11 10 v-10 H8 q-4 0 -4 -4 V16 q0 -4 4 -4z" fill="#EFEAFB" stroke="#5B2A86" stroke-width="4" stroke-linejoin="round"/><path d="M14 22 h26 M14 31 h17" stroke="#B83A7A" stroke-width="4" stroke-linecap="round"/><circle cx="54" cy="48" r="9" fill="#F0731E"/><path d="M54 44 v8 M50 48 h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  '<path d="M8 6 V58 H60" fill="none" stroke="#5B2A86" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="16" y="36" width="9" height="17" rx="2" fill="#4B4FA3"/><rect x="30" y="24" width="9" height="29" rx="2" fill="#B83A7A"/><rect x="44" y="13" width="9" height="40" rx="2" fill="#F0731E"/>',
  '<rect x="6" y="8" width="54" height="36" rx="5" fill="#EFEAFB" stroke="#5B2A86" stroke-width="4"/><path d="M33 44 v8 M21 60 l12 -9 l12 9" fill="none" stroke="#5B2A86" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 34 l11 -10 l8 6 l16 -13" fill="none" stroke="#3E8E7E" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>',
];
export function bExpediente(w, b, resuelto, marcar) {
  w.innerHTML = caja('expediente', '🗂️ Abrí el expediente', b, resuelto, `<div class="ex-pest" aria-hidden="true">${b.etapas.map((_, i) => `<span class="ex-t">${i + 1}</span>`).join('')}</div><div class="ex-c"><div class="ex-h" aria-live="polite"></div></div><div class="acciones"><button type="button" class="btn chico sec" id="ex-a">← Etapa anterior</button><button type="button" class="btn chico" id="ex-s">Siguiente etapa →</button></div>`);
  const r = w.firstElementChild, u = b.etapas.length - 1; let i = 0, max = resuelto ? u : 0;
  const ver = () => { const e = b.etapas[i]; max = Math.max(max, i);
    r.querySelectorAll('.ex-t').forEach((x, k) => { x.classList.toggle('on', k === i); x.classList.toggle('visto', k <= max); });
    r.querySelector('.ex-h').innerHTML = `<svg class="a3-entra" viewBox="0 0 66 66" aria-hidden="true">${IC[i]}</svg><div class="a3-entra"><h4>${i + 1}. ${esc(e.nombre)}</h4><p>${md(e.texto)}</p><p class="ex-ej"><b>${esc(b.rotulo_ejemplo)}:</b> ${md(e.ejemplo)}</p></div>`;
    r.querySelector('#ex-a').disabled = i === 0; r.querySelector('#ex-s').disabled = i === u; if (max === u) cerrar(r, marcar); };
  r.querySelector('#ex-a').onclick = () => { if (i) { i--; ver(); } }; r.querySelector('#ex-s').onclick = () => { if (i < u) { i++; ver(); } };
  ver(); return true;
}

/* ------------------------------------------------------------------ muestra */
// Un barrio inventado con tres grupos. Según a quiénes se les pregunta, el resultado se parece o no a la realidad.
export function bMuestra(w, b, resuelto, marcar) {
  const C = ['#5B2A86', '#C2500C', '#2F7F70'], total = b.grupos.reduce((a, g) => a + g.cantidad, 0);
  const col = window.matchMedia?.('(max-width: 720px)').matches ? 10 : 12, paso = col === 10 ? 40 : 49.5, alto = Math.ceil(total / col) * 47 + 15;
  // orden fijo y mezclado, siempre el mismo
  const g = b.grupos.flatMap((q, k) => Array(q.cantidad).fill(k)), ord = g.map((v, k) => [v, (k * 37) % total]).sort((x, y) => x[1] - y[1]).map(x => x[0]);
  const real = Math.round(b.grupos.reduce((a, q) => a + q.a_favor, 0) / total * 100);
  w.innerHTML = caja('muestra', '🎯 Elegí a quiénes preguntar', b, resuelto, `<div class="mu-ley">${b.grupos.map((q, k) => `<span><i style="background:${C[k]}"></i>${esc(q.nombre)}</span>`).join('')}</div>
    <svg class="mu-svg" viewBox="0 0 ${col === 10 ? 400 : 600} ${alto}" role="img" aria-label="${esc(b.alt)}">${ord.map((k, n) => `<g class="mu-p" data-g="${k}" transform="translate(${(col === 10 ? 20 : 28) + n % col * paso} ${49 + Math.floor(n / col) * 47}) scale(.68)"><rect class="mu-r" x="-23" y="-61" width="46" height="67" rx="14" fill="#fff" stroke="#F0731E" stroke-width="4"/>${persona(C[k])}</g>`).join('')}</svg>
    <div class="mu-ops">${b.opciones.map((o, i) => `<button type="button" class="a3-op" data-i="${i}">${esc(o.texto)}</button>`).join('')}</div>
    <div class="mu-bar"><span>${esc(b.rotulo_encuesta)}</span><div class="mu-b"><i class="mu-e" style="background:#F0731E"></i></div><span class="mu-en">–</span><span>${esc(b.rotulo_real)}</span><div class="mu-b"><i class="mu-re" style="background:#5B2A86"></i></div><span class="mu-rn">?</span></div><div class="mu-x" aria-live="polite"></div>`);
  const r = w.firstElementChild, svg = r.querySelector('.mu-svg'), x = r.querySelector('.mu-x'), vis = new Set();
  const final = () => { r.querySelector('.mu-re').style.width = real + '%'; r.querySelector('.mu-rn').textContent = real + ' %'; };
  const ver = i => { const o = b.opciones[i], n = o.muestra.reduce((a, c) => a + c, 0), v = Math.round(o.a_favor / n * 100), q = [...o.muestra]; vis.add(i); svg.classList.add('con');
    r.querySelectorAll('.mu-ops .a3-op').forEach((y, k) => y.classList.toggle('on', k === i));
    // las personas consultadas se reparten por todo el dibujo, no solo en las primeras filas
    b.grupos.forEach((gr, k) => { const L = [...r.querySelectorAll(`.mu-p[data-g="${k}"]`)], el = new Set(Array.from({ length: q[k] }, (_, j) => Math.floor((j + .5) * L.length / q[k]))); L.forEach((p, j) => p.classList.toggle('si', el.has(j))); });
    r.querySelector('.mu-e').style.width = v + '%'; r.querySelector('.mu-en').textContent = v + ' %';
    const listo = r.classList.contains('resuelto');
    x.innerHTML = `<div class="fb ${listo && o.correcta ? 'ok' : 'aviso'} a3-entra">${md(o.texto_resultado)}</div>`;
    if (vis.size === b.opciones.length && !listo) { x.innerHTML += `<p style="font-weight:700;margin:12px 0 8px">${esc(b.pregunta)}</p><div class="eq-ops">${b.opciones.map((p, k) => `<button type="button" class="a3-op" data-q="${k}">${esc(p.texto)}</button>`).join('')}</div><div class="mu-f"></div>`;
      x.querySelectorAll('[data-q]').forEach(y => y.onclick = () => { const p = b.opciones[+y.dataset.q], f = x.querySelector('.mu-f'); if (!p.correcta) { f.innerHTML = `<div class="fb aviso"><b>Pensalo otra vez.</b> ${md(b.pista)}</div>`; return; } y.classList.add('on'); final(); f.innerHTML = `<div class="fb ok a3-entra"><b>¡Muy bien!</b> ${md(b.explicacion)}</div>`; x.querySelectorAll('[data-q]').forEach(z => { z.disabled = true; }); cerrar(r, marcar); }); } };
  r.querySelectorAll('.mu-ops .a3-op').forEach(y => y.onclick = () => ver(+y.dataset.i));
  if (resuelto) { b.opciones.forEach((_, i) => vis.add(i)); final(); x.innerHTML = `<div class="fb ok"><b>Ya lo resolviste.</b> ${md(b.explicacion)}</div>`; }
  return true;
}

/* ------------------------------------------------------------------ encuesta */
// Tres preguntas con un problema cada una: primero se lo reconoce y después se elige cómo reescribirla.
export function bEncuesta(w, b, resuelto, marcar) {
  w.innerHTML = caja('encuesta', '✍️ Arreglá la encuesta', b, resuelto, '<div class="eq-z" aria-live="polite"></div>');
  const r = w.firstElementChild, z = r.querySelector('.eq-z'); let n = 0;
  const fin = () => { z.innerHTML = `<div class="eq-hoja"><small>La encuesta, lista para usar</small>${b.preguntas.map((q, k) => `<p class="eq-n">${k + 1}. ${esc(q.arreglos[q.arreglo])}</p>`).join('')}</div><div class="fb ok">${md(b.cierre)}</div><div class="acciones"><button type="button" class="btn chico sec">Arreglarla de nuevo</button></div>`; z.querySelector('button').onclick = () => { n = 0; ver(); }; };
  const ver = () => { const q = b.preguntas[n];
    z.innerHTML = `<div class="eq-hoja a3-entra"><small>Pregunta ${n + 1} de ${b.preguntas.length}</small><p class="eq-q">${esc(q.texto)}</p><p class="eq-n" hidden></p></div><div class="eq-p"></div><div class="eq-r"></div>`;
    const p = z.querySelector('.eq-p'), rr = z.querySelector('.eq-r');
    const elegir = (t, ops, ok, pista, sigue) => { p.innerHTML = `<p class="eq-t">${esc(t)}</p><div class="eq-ops">${mezclar(ops.map((_, k) => k)).map(k => `<button type="button" class="a3-op" data-k="${k}">${esc(ops[k])}</button>`).join('')}</div>`;
      p.querySelectorAll('.a3-op').forEach(x => x.onclick = () => { if (+x.dataset.k !== ok) { rr.innerHTML = `<div class="fb aviso"><b>Pensalo otra vez.</b> ${md(pista)}</div>`; return; } sigue(); }); };
    elegir('1. ¿Qué problema tiene esta pregunta?', b.problemas, q.problema, q.pista_problema, () => { rr.innerHTML = `<div class="fb ok a3-entra"><b>${esc(b.problemas[q.problema])}.</b> ${md(q.explica_problema)}</div>`;
      elegir('2. ¿Cómo conviene escribirla?', q.arreglos, q.arreglo, q.pista_arreglo, () => { p.innerHTML = ''; z.querySelector('.eq-q').classList.add('vieja'); const nu = z.querySelector('.eq-n'); nu.textContent = q.arreglos[q.arreglo]; nu.hidden = false; nu.classList.add('a3-entra');
        rr.innerHTML = `<div class="fb ok a3-entra"><b>Mucho mejor.</b> ${md(q.explica_arreglo)}</div><div class="acciones"><button type="button" class="btn chico">${n === b.preguntas.length - 1 ? 'Ver la encuesta completa' : 'Siguiente pregunta →'}</button></div>`;
        rr.querySelector('button').onclick = () => { n++; if (n < b.preguntas.length) ver(); else { fin(); cerrar(r, marcar); } }; }); }); };
  resuelto ? fin() : ver(); return true;
}

/* ------------------------------------------------------------------ quien */
// Tablero de clientes: cada filtro da vuelta a quienes no lo cumplen. Hay que dejar a la vista el segmento de cada propuesta.
export function bQuien(w, b, resuelto, marcar) {
  const carta = p => `<div class="qn-k" data-id="${p.id}"><div class="qn-f"><img src="${esc(p.img)}" alt="" width="340" height="340"><div class="qn-d"><b>${esc(p.nombre)}, ${p.edad}</b>${esc(p.zona)}<br>${esc(p.turno)}<br>${esc(p.busca)}</div></div><div class="qn-v" aria-hidden="true">Fuera del segmento</div></div>`;
  w.innerHTML = caja('quien', '🔎 Armá el segmento', b, resuelto, `<div class="qn-ped" aria-live="polite"></div>
    <div class="qn-filtros">${b.criterios.map((c, i) => `<div><span class="qn-g">${esc(c.nombre)}</span><div class="qn-ch">${c.opciones.map((o, k) => `<button type="button" class="qn-c" data-c="${i}" data-k="${k}" aria-pressed="false">${esc(o.texto)}</button>`).join('')}</div></div>`).join('')}</div>
    <div class="qn-tab">${b.personas.map(carta).join('')}</div><p class="qn-cta" aria-live="polite"></p>
    <div class="acciones"><button type="button" class="btn chico" id="qn-cmp">Comprobar</button><button type="button" class="btn chico sec" id="qn-lim">Mostrar a todas las personas</button></div><div class="qn-r" aria-live="polite"></div>`);
  const r = w.firstElementChild, ped = r.querySelector('.qn-ped'), rr = r.querySelector('.qn-r'), cmp = r.querySelector('#qn-cmp'); let n = resuelto ? b.rondas.length : 0, sel = {};
  const cumple = (p, o) => o.min !== undefined ? p.edad >= o.min && p.edad <= o.max : p[o.campo] === o.valor;
  const quedan = () => b.personas.filter(p => Object.entries(sel).every(([c, k]) => cumple(p, b.criterios[c].opciones[k])));
  const pintar = () => { const q = new Set(quedan().map(p => p.id)); r.querySelectorAll('.qn-k').forEach(k => { const f = !q.has(k.dataset.id); k.classList.toggle('baja', f); k.setAttribute('aria-hidden', f); });
    r.querySelectorAll('.qn-c').forEach(x => { const on = sel[x.dataset.c] === +x.dataset.k; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    r.querySelector('.qn-cta').textContent = Object.keys(sel).length ? `Quedan a la vista: ${q.size ? [...b.personas].filter(p => q.has(p.id)).map(p => p.nombre).join(', ') : 'nadie cumple todos esos criterios a la vez'}.` : 'Están a la vista las ocho personas.'; };
  const ronda = () => { sel = {}; rr.innerHTML = ''; cmp.hidden = n >= b.rondas.length; ped.innerHTML = n < b.rondas.length ? `<small>Propuesta ${n + 1} de ${b.rondas.length}</small>${md(b.rondas[n].propuesta)}` : `<small>Armaste los ${b.rondas.length} segmentos</small>${md(b.cierre)}`; pintar(); };
  r.querySelectorAll('.qn-c').forEach(x => x.onclick = () => { const c = x.dataset.c, k = +x.dataset.k; if (sel[c] === k) delete sel[c]; else sel[c] = k; if (!cmp.disabled) rr.innerHTML = ''; pintar(); });
  r.querySelector('#qn-lim').onclick = () => { sel = {}; pintar(); };
  cmp.onclick = () => { const q = b.rondas[n], ids = quedan().map(p => p.id), t = new Set(q.segmento), nom = id => b.personas.find(p => p.id === id).nombre;
    if (!Object.keys(sel).length) { rr.innerHTML = '<div class="fb aviso"><b>Elegí al menos un criterio.</b> Tocá los botones de arriba y mirá qué tarjetas se dan vuelta.</div>'; return; }
    const sobra = ids.filter(i => !t.has(i)), falta = q.segmento.filter(i => !ids.includes(i));
    if (sobra.length || falta.length) { rr.innerHTML = `<div class="fb aviso"><b>Seguí ajustando.</b> ${falta.length ? `La propuesta también es para ${esc(falta.map(nom).join(' y '))}: algún criterio no incluye a todo el grupo.` : `Todavía queda a la vista ${esc(nom(sobra[0]))}.`} ${md(q.pista)}</div>`; return; }
    cmp.disabled = true; rr.innerHTML = `<div class="fb ok a3-entra"><b>¡Ese es el segmento!</b> ${md(q.explicacion)}</div><div class="acciones"><button type="button" class="btn chico">${n === b.rondas.length - 1 ? 'Terminar' : 'Siguiente propuesta →'}</button></div>`;
    rr.querySelector('button').onclick = () => { cmp.disabled = false; n++; ronda(); if (n >= b.rondas.length) cerrar(r, marcar); }; };
  ronda(); return true;
}
