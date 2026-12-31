// ACOMPAÑAMIENTO PEDAGÓGICO · recursos y actividades de Administración, clase 5
// capas (niveles de un producto), combinador (de la idea a la innovación), ciclovida (etapas de un producto), precio
// (simulador), canal (armar el camino hasta el cliente), anuncio (en un celular), mezcla (las cuatro P) y balde
// (atraer clientes o cuidarlos). Los botones .a3-op y la entrada .a3-entra vienen de adm3.js.
import { esc, md } from './estado.js';

const ESTILOS = `
/* capas */
.cp-cols{display:grid;grid-template-columns:1.1fr 1fr;gap:22px;align-items:center;margin-top:12px}
.cp-svg{display:block;width:100%;height:auto;background:linear-gradient(#F7F4FD,#EFEAFB);border-radius:18px}
.cp-g{opacity:0;transform:translateY(10px);transition:opacity .6s,transform .6s}.cp-g.si{opacity:1;transform:none}.cp-mol{transition:opacity .6s}.cp-g:has(+.cp-g.si) .cp-mol{opacity:0}
.cp-l{list-style:none;margin:0;padding:0;display:grid;gap:9px}
.cp-l li{border:1.5px solid var(--lavanda-2);border-radius:14px;padding:11px 14px;opacity:.5;transition:all .3s;background:#fff}
.cp-l li.si{opacity:1;border-color:#B9A3DC}.cp-l li.on{border-color:var(--sf-violeta);background:var(--lavanda)}
.cp-l b{display:block;color:var(--sf-violeta)}.cp-l span{font-size:.94rem}
/* combinador */
.cb-maq{background:linear-gradient(160deg,#5B2A86,#4B4FA3);border-radius:18px;padding:18px;margin:12px 0}
.cb-ro{display:grid;grid-template-columns:1fr 34px 1fr;gap:8px;align-items:center}
.cb-r{background:#fff;border-radius:13px;height:88px;overflow:hidden;text-align:center;box-shadow:inset 0 5px 9px rgba(27,26,74,.16),inset 0 -5px 9px rgba(27,26,74,.16)}
.cb-r div{transition:transform 1.1s cubic-bezier(.2,.8,.2,1)}
.cb-r p{height:88px;margin:0;padding:8px 12px;display:grid;place-items:center;font-weight:700;line-height:1.28;box-sizing:border-box}
.cb-rot{display:grid;grid-template-columns:1fr 34px 1fr;gap:8px;color:#EDE3FA;font-size:.84rem;font-weight:700;text-align:center;margin-bottom:7px}
.cb-mas{color:#fff;font-size:1.9rem;font-weight:800;text-align:center}
.cb-idea{background:var(--aviso-fondo);border:1.5px solid #EBCB8E;border-radius:14px;padding:13px 16px;font-weight:600;margin-bottom:10px}.cb-idea small{display:block;color:#8A5200;font-weight:800;margin-bottom:2px}
.cb-ops{display:grid;grid-template-columns:1fr 1fr;gap:9px}
/* ciclo de vida */
.cv-svg{display:block;width:100%;height:auto;background:var(--fondo);border-radius:16px;margin-top:12px}
.cv-z{fill:transparent;transition:fill .3s}.cv-z.on{fill:#EFEAFB}
.cv-linea{fill:none;stroke:url(#cvG);stroke-width:7;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.8s ease}.cv-svg.visto .cv-linea{stroke-dashoffset:0}
.cv-p{opacity:0;transform:scale(.2);transform-box:fill-box;transform-origin:center;transition:all .4s cubic-bezier(.3,1.6,.5,1)}.cv-p.si{opacity:1;transform:none}
.cv-bts{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:8px 0 12px}
.cv-bts .a3-op{display:block;text-align:center;font-weight:700;padding:10px 6px}
.cv-c{background:var(--lavanda);border-radius:14px;padding:13px 16px;font-weight:600;margin-top:12px}.cv-c small{display:block;color:var(--sf-magenta);font-weight:800;margin-bottom:3px}
/* precio */
.pr-caja{margin:12px 0;padding:16px 20px;border:1.5px solid var(--lavanda-2);border-radius:16px;background:var(--fondo)}
.pr-val{font-weight:800;font-size:1.25rem;text-align:center;color:var(--sf-violeta)}
.pr-caja input{width:100%;accent-color:#5B2A86;height:30px;margin:4px 0 0;cursor:pointer}
.pr-ref{position:relative;height:50px;margin:0 9px}
.pr-ref span{position:absolute;top:0;transform:translateX(-50%);font-size:.8rem;font-weight:700;text-align:center;line-height:1.22;color:var(--tinta-suave);width:88px;padding-top:11px}
.pr-ref span::before{content:"";position:absolute;left:calc(50% - 1.5px);top:0;width:3px;height:9px;background:currentColor;border-radius:2px}
.pr-ref .ult{transform:translateX(calc(-100% + 2px));text-align:right}.pr-ref .ult::before{left:auto;right:0}
.pr-res{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.pr-res div{background:#fff;border:1.5px solid var(--lavanda-2);border-radius:13px;padding:10px 12px;text-align:center;font-size:.86rem;font-weight:600;color:var(--tinta-suave)}
.pr-res b{display:block;font-size:1.45rem;color:var(--tinta)}.pr-res .mal b{color:#A32C2C}
.pr-g{height:16px;border-radius:8px;background:var(--lavanda);overflow:hidden;margin-top:11px}.pr-g i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#4FA897,#2F7F70);transition:width .35s}
/* canal */
.cn-ped{background:var(--lavanda);border-radius:14px;padding:13px 16px;margin:12px 0}.cn-ped small{display:block;font-weight:800;color:var(--sf-magenta);margin-bottom:3px}
.cn-via{position:relative;display:flex;gap:34px;align-items:stretch;min-height:104px;border:2px dashed var(--lavanda-2);border-radius:16px;padding:14px;margin-bottom:12px;background:var(--fondo)}
.cn-e{position:relative;flex:1;max-width:190px;border:0;font:inherit;background:#fff;border-radius:13px;box-shadow:var(--sombra-s);padding:10px 8px;text-align:center;font-weight:700;font-size:.9rem;color:var(--tinta);cursor:pointer}
.cn-e svg,.cn-b svg{display:block;width:42px;height:42px;margin:0 auto 4px}
.cn-e+.cn-e::before{content:"";position:absolute;left:-27px;top:calc(50% - 6px);width:11px;height:11px;border:solid #B83A7A;border-width:3.5px 3.5px 0 0;transform:rotate(45deg)}
.cn-vac{color:var(--tinta-suave);align-self:center}
.cn-bco{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}.cn-bco .a3-op{display:block;text-align:center;font-weight:700;font-size:.9rem;padding:10px 6px}
.cn-caja{position:absolute;width:32px;height:32px;top:6px;left:0;z-index:3;pointer-events:none}
/* anuncio */
.an-cols{display:grid;grid-template-columns:270px 1fr;gap:24px;align-items:start;margin-top:12px}
.an-tel{background:#1B1A4A;border-radius:34px;padding:13px 10px;box-shadow:0 14px 30px rgba(27,26,74,.28)}
.an-pan{background:#fff;border-radius:24px;overflow:hidden;min-height:430px;display:flex;flex-direction:column}
.an-cab{display:flex;align-items:center;gap:9px;padding:13px 14px 9px;font-weight:700;font-size:.92rem}.an-cab i{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#F0A24A,#C2500C);display:grid;place-items:center;color:#fff;font-style:normal;font-weight:800}
.an-cab small{display:block;font-weight:500;color:var(--tinta-suave);font-size:.74rem}
.an-img{position:relative;background:linear-gradient(#FCE7C8,#F4C98A)}.an-img svg{display:block;width:100%;height:auto}
.an-tit{position:absolute;left:0;right:0;bottom:0;background:rgba(27,26,74,.82);color:#fff;font-weight:800;padding:10px 12px;font-size:1.02rem;line-height:1.25;min-height:46px}
.an-tx{padding:11px 14px;font-size:.92rem;min-height:66px}.an-cta{margin:auto 14px 16px;background:var(--sf-violeta);color:#fff;border-radius:11px;padding:10px;text-align:center;font-weight:700;font-size:.92rem}
.an-hue{opacity:.45;font-weight:600}
.an-g h4{margin:0 0 7px;font-size:.98rem}.an-g .a3-op{width:100%;margin-bottom:7px;padding:10px 12px}.an-g{margin-bottom:10px}
/* mezcla */
.mz-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0}
.mz-c{border-radius:16px;border:1.5px solid var(--lavanda-2);border-top:6px solid var(--c);padding:13px 15px;background:#fff;transition:background .3s}
.mz-c h4{margin:0 0 2px;color:var(--c)}.mz-c p{margin:0 0 8px;font-size:.86rem;color:var(--tinta-suave)}
.mz-c .a3-op{width:100%;margin-bottom:7px;padding:10px 12px;font-size:.92rem}
.mz-c.bien{background:var(--ok-fondo)}.mz-c.ver{background:var(--aviso-fondo)}.mz-n{font-size:.9rem;font-weight:600;color:#6E4700;margin-top:4px}
/* balde */
.bl-cols{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:12px 0}
.bl-b{display:flex;flex-direction:column;border:1.5px solid var(--lavanda-2);border-radius:16px;padding:13px;text-align:center;background:var(--fondo)}
.bl-b h4{margin:0 0 3px}.bl-b p{margin:0;font-size:.9rem;color:var(--tinta-suave)}.bl-b svg{display:block;width:100%;max-width:230px;margin:auto auto 6px;padding-top:6px}
.bl-b strong{font-size:1.6rem;color:var(--sf-violeta)}
.bl-agua{transition:transform .8s ease}
.bl-gota{animation:blGota 1s linear infinite}.bl-gota.lenta{animation-duration:2.6s}@keyframes blGota{from{transform:translateY(0);opacity:1}to{transform:translateY(30px);opacity:0}}
@media (max-width:720px){
  .cp-cols,.an-cols,.mz-grid{grid-template-columns:1fr}.cb-r,.cb-r p{height:112px}.cb-r p{padding:6px 7px;font-size:.88rem}.cb-ro,.cb-rot{grid-template-columns:1fr 20px 1fr;gap:4px}.cb-maq{padding:12px 9px}.cb-ops{grid-template-columns:1fr}
  .cv-bts{grid-template-columns:repeat(2,minmax(0,1fr))}.cv-bts .a3-op{font-size:.86rem;padding:10px 3px}.cv-svg>text{font-size:32px}.cv-p.si{transform:scale(1.7)}.pr-caja{padding:13px 12px}.pr-res{gap:6px}.pr-res div{padding:8px 4px;font-size:.76rem}.pr-res b{font-size:1.15rem}.pr-ref{height:78px}.pr-ref span{width:70px;font-size:.72rem}.pr-ref span:nth-child(2){padding-top:42px}.pr-ref span:nth-child(2)::before{height:40px}
  .cn-via{flex-direction:column;gap:24px;align-items:center}.cn-e{width:100%;max-width:210px;flex:none}.cn-e+.cn-e::before{left:calc(50% - 6px);top:-21px;transform:rotate(135deg)}.cn-bco{grid-template-columns:1fr 1fr}
  .an-tel{max-width:250px;margin:0 auto}.an-pan{min-height:390px}.bl-cols{gap:8px}.bl-b{padding:9px 5px}.bl-b h4{font-size:.94rem}
}
@media (prefers-reduced-motion:reduce){.cp-g,.cb-r div,.cv-linea,.cv-p,.bl-agua{transition:none}.bl-gota{animation:none}}
`;
if (!document.getElementById('estilos-adm5')) { const e = document.createElement('style'); e.id = 'estilos-adm5'; e.textContent = ESTILOS; document.head.appendChild(e); }

const quieto = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const caja = (cls, etq, b, resuelto, cuerpo) => `<div class="interactivo ${cls} ${resuelto ? 'resuelto' : ''}"><div class="etq">${esc(b.etiqueta || etq)}</div>
  ${b.titulo ? `<h3>${esc(b.titulo)}</h3>` : ''}${b.consigna ? `<div class="consigna">${md(b.consigna)}</div>` : ''}${b.intro ? `<p class="ayuda">${md(b.intro)}</p>` : ''}${cuerpo}</div>`;
const cerrar = (r, marcar) => { if (!r.classList.contains('resuelto')) { r.classList.add('resuelto'); marcar(); } };
const mezclar = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const idx = a => mezclar(a.map((_, k) => k));

/* ------------------------------------------------------------------ capas */
const ZAP = 'M58 152 L62 92 Q64 80 78 82 L104 88 Q120 108 148 113 L226 134 Q276 142 288 162 L288 168 H58 z';
export function bCapas(w, b, resuelto, marcar) {
  w.innerHTML = caja('capas', '👟 Sumá las capas', b, resuelto, `<div class="cp-cols"><svg class="cp-svg" viewBox="0 0 340 260" role="img" aria-label="${esc(b.alt)}">
    <defs><linearGradient id="cpA" x1="0" x2="1"><stop offset="0" stop-color="#5B2A86"/><stop offset=".55" stop-color="#B83A7A"/><stop offset="1" stop-color="#F0731E"/></linearGradient><clipPath id="cpC"><path d="${ZAP}"/></clipPath></defs>
    <g class="cp-g"><g class="cp-mol"><path d="${ZAP}" fill="#fff" stroke="#A79DCF" stroke-width="3" stroke-dasharray="7 7"/><path d="M50 168 H296 Q302 168 300 178 Q298 190 282 190 H68 Q52 190 50 178z" fill="#fff" stroke="#A79DCF" stroke-width="3" stroke-dasharray="7 7"/></g><path d="M34 214 h150 M204 214 h40" stroke="#CFC6E8" stroke-width="5" stroke-linecap="round" stroke-dasharray="16 14"/><path d="M166 66 q-13 -20 -27 -6 q-11 13 27 36 q38 -23 27 -36 q-14 -14 -27 6z" fill="#E5194F" transform="translate(-4 -34)"/></g>
    <g class="cp-g"><path d="${ZAP}" fill="url(#cpA)"/><g clip-path="url(#cpC)"><path d="M60 146 q30 -26 58 -4 t58 2 t60 4 l60 30 H56z" fill="#1B1A4A" opacity=".28"/><circle cx="92" cy="118" r="8" fill="#F7B733"/><circle cx="116" cy="136" r="5" fill="#fff"/><circle cx="76" cy="136" r="5" fill="#8CCBB0"/><path d="M196 138 l8 -8 l5 10 l10 -2 l-6 9 l7 8 l-11 0 l-4 10 l-5 -10 l-11 1 l7 -8z" fill="#F7B733"/><path d="M238 124 H304 V174 H232 Q227 148 238 124z" fill="#fff" opacity=".92"/></g>
      <path d="M50 168 H296 Q302 168 300 178 Q298 190 282 190 H68 Q52 190 50 178z" fill="#fff" stroke="#D9D2EC" stroke-width="1.5"/><path d="M52 180 H299" stroke="#3E8E7E" stroke-width="4"/><path d="M118 103 l13 -15 M136 111 l13 -15 M156 117 l12 -14 M176 122 l11 -13" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M62 92 Q64 80 78 82 L104 88" fill="none" stroke="#1B1A4A" stroke-width="6" stroke-linecap="round"/></g>
    <g class="cp-g"><path d="M22 196 h296 v46 q0 8 -8 8 H30 q-8 0 -8 -8z" fill="#E2C7A0"/><path d="M14 188 h312 v20 H14z" fill="#CFA873"/><rect x="128" y="217" width="84" height="20" rx="5" fill="#fff" opacity=".85"/><path d="M138 227 h40 M184 227 h18" stroke="#A97F48" stroke-width="3.5" stroke-linecap="round"/>
      <g transform="translate(282 62)"><path d="M0 -30 L27 -20 V2 Q24 24 0 34 Q-24 24 -27 2 V-20z" fill="#3E8E7E"/><path d="M-11 1 l8 9 l15 -18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g transform="translate(54 48)"><path d="M-30 -24 h54 q9 0 9 9 v22 q0 9 -9 9 h-28 l-14 13 v-13 h-12 q-9 0 -9 -9 v-22 q0 -9 9 -9z" fill="#4B4FA3"/><circle cx="-16" cy="-4" r="4.500" fill="#fff"/><circle cx="-1" cy="-4" r="4.500" fill="#fff"/><circle cx="14" cy="-4" r="4.500" fill="#fff"/></g></g></svg>
    <div><ol class="cp-l">${b.capas.map(c => `<li><b>${esc(c.nombre)}</b><span></span></li>`).join('')}</ol><div class="acciones"><button type="button" class="btn chico">Sumar la capa siguiente +</button></div></div></div>`);
  const r = w.firstElementChild, G = r.querySelectorAll('.cp-g'), L = r.querySelectorAll('.cp-l li'), bt = r.querySelector('.btn'); let n = resuelto ? 3 : 1;
  const ver = () => { G.forEach((g, k) => g.classList.toggle('si', k < n)); L.forEach((l, k) => { l.classList.toggle('si', k < n); l.classList.toggle('on', k === n - 1); l.querySelector('span').innerHTML = k < n ? md(b.capas[k].texto) : ''; });
    bt.textContent = n === 3 ? 'Volver a empezar' : 'Sumar la capa siguiente +'; bt.classList.toggle('sec', n === 3); if (n === 3) cerrar(r, marcar); };
  bt.onclick = () => { n = n === 3 ? 1 : n + 1; ver(); };
  ver(); return true;
}

/* ------------------------------------------------------------------ combinador */
export function bCombinador(w, b, resuelto, marcar) {
  const giros = 3, tira = c => `<div>${Array.from({ length: giros + 1 }, () => b.rondas.map(q => `<p>${esc(q[c])}</p>`).join('')).join('')}</div>`;
  w.innerHTML = caja('combinador', '🎰 Combiná ideas', b, resuelto, `<div class="cb-maq"><div class="cb-rot"><span>${esc(b.rotulos[0])}</span><span></span><span>${esc(b.rotulos[1])}</span></div><div class="cb-ro"><div class="cb-r">${tira('necesidad')}</div><div class="cb-mas">+</div><div class="cb-r">${tira('cambio')}</div></div></div><div class="cb-z" aria-live="polite"></div>`);
  const r = w.firstElementChild, z = r.querySelector('.cb-z'), T = r.querySelectorAll('.cb-r div'), m = b.rondas.length; let n = 0;
  const poner = (vuelta, anim) => T.forEach((t, k) => { t.style.transition = anim ? '' : 'none'; t.style.transitionDelay = anim ? `${k * .18}s` : '0s'; t.style.transform = `translateY(-${(vuelta * m + n) / (m * (giros + 1)) * 100}%)`; });
  const fin = () => { z.innerHTML = `<div class="fb ok"><b>Lo que comprobaste:</b> ${md(b.cierre)}</div><div class="acciones"><button type="button" class="btn chico sec">Combinar de nuevo</button></div>`; z.querySelector('button').onclick = () => { n = 0; inicio(); }; };
  const inicio = () => { poner(0, false); z.innerHTML = `<div class="acciones"><button type="button" class="btn chico">${n ? 'Combinar otra vez' : 'Combinar'}</button></div>`; z.querySelector('button').onclick = girar; };
  const girar = () => { z.innerHTML = ''; void T[0].offsetWidth; poner(giros, true); setTimeout(idea, quieto() ? 0 : 1350); };
  const idea = () => { const q = b.rondas[n];
    z.innerHTML = `<div class="a3-entra"><div class="cb-idea"><small>Idea ${n + 1} de ${m}</small>${md(q.idea)}</div><p style="font-weight:700;margin:0 0 8px">${esc(b.pregunta)}</p><div class="cb-ops">${b.respuestas.map((t, k) => `<button type="button" class="a3-op" data-k="${k}">${esc(t)}</button>`).join('')}</div><div class="cb-f"></div></div>`;
    const f = z.querySelector('.cb-f'); z.querySelectorAll('.a3-op').forEach(x => x.onclick = () => { if ((+x.dataset.k === 0) !== q.sirve) { f.innerHTML = `<div class="fb aviso"><b>Pensalo otra vez.</b> ${md(b.pista)}</div>`; return; }
      x.classList.add('on'); z.querySelectorAll('.a3-op').forEach(y => { y.disabled = true; });
      f.innerHTML = `<div class="fb ok a3-entra">${md(q.explicacion)}</div><div class="acciones"><button type="button" class="btn chico">${n === m - 1 ? 'Terminar' : 'Otra combinación →'}</button></div>`;
      f.querySelector('button').onclick = () => { n++; if (n < m) { poner(0, false); girar(); } else { n = m - 1; fin(); cerrar(r, marcar); } }; }); };
  if (resuelto) { n = m - 1; poner(0, false); fin(); } else inicio();
  return true;
}

/* ------------------------------------------------------------------ ciclo de vida */
export function bCiclovida(w, b, resuelto, marcar) {
  const X = [40, 185, 335, 490, 640], P = [[112, 196], [262, 122], [412, 66], [566, 128]], E = b.etapas;
  w.innerHTML = caja('ciclovida', '📈 Ubicá la situación', b, resuelto, `<svg class="cv-svg" viewBox="0 0 660 262" role="img" aria-label="${esc(b.alt)}"><defs><linearGradient id="cvG" gradientUnits="userSpaceOnUse" x1="40" x2="640" y1="0" y2="0"><stop offset="0" stop-color="#4B4FA3"/><stop offset=".4" stop-color="#B83A7A"/><stop offset=".7" stop-color="#F0731E"/><stop offset="1" stop-color="#8F89B5"/></linearGradient></defs>
      ${E.map((_, i) => `<rect class="cv-z" data-i="${i}" x="${X[i]}" y="14" width="${X[i + 1] - X[i]}" height="210"/>`).join('')}${X.slice(1, 4).map(x => `<path d="M${x} 20 V224" stroke="#D5CBEB" stroke-width="2" stroke-dasharray="5 6"/>`).join('')}
      <path d="M40 14 V224 H646" fill="none" stroke="#8F89B5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M640 217 l10 7 l-10 7 M33 22 l7 -10 l7 10" fill="none" stroke="#8F89B5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="646" y="252" text-anchor="end" font-size="17" font-weight="700" fill="#4A4870">Tiempo</text><text x="56" y="38" font-size="17" font-weight="700" fill="#4A4870">Ventas</text>
      <path class="cv-linea" pathLength="1" d="M44 214 C 110 208, 150 192, 188 172 C 250 138, 282 80, 338 70 C 390 60, 440 62, 490 78 C 540 94, 590 150, 632 176"/>${P.map((p, i) => `<g class="cv-p" data-i="${i}"><circle cx="${p[0]}" cy="${p[1]}" r="17" fill="#fff" stroke="#5B2A86" stroke-width="4"/><text x="${p[0]}" y="${p[1] + 6.500}" text-anchor="middle" font-size="18" font-weight="800" fill="#5B2A86"></text></g>`).join('')}</svg>
    <div class="cv-c" aria-live="polite"></div><div class="cv-bts" style="margin-top:12px">${E.map((e, i) => `<button type="button" class="a3-op" data-i="${i}">${esc(e.nombre)}</button>`).join('')}</div><div class="cv-r" aria-live="polite"></div>`);
  const r = w.firstElementChild, svg = r.querySelector('svg'), c = r.querySelector('.cv-c'), rr = r.querySelector('.cv-r'), B = r.querySelectorAll('.cv-bts .a3-op'); let n = 0; const cu = [0, 0, 0, 0];
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { svg.classList.add('visto'); io.disconnect(); } }), { threshold: .3 }); io.observe(svg);
  const zona = i => r.querySelectorAll('.cv-z').forEach((z, k) => z.classList.toggle('on', k === i));
  const poner = i => { cu[i]++; const p = r.querySelector(`.cv-p[data-i="${i}"]`); p.classList.add('si'); p.querySelector('text').textContent = cu[i]; };
  const fin = () => { zona(-1); c.innerHTML = `<small>Ubicaste las ${b.casos.length} situaciones</small>Tocá una etapa para repasar qué pasa en ella.`; rr.innerHTML = `<div class="fb ok">${md(b.cierre)}</div>`; B.forEach((x, k) => { x.disabled = false; x.classList.remove('on'); x.onclick = () => { zona(k); B.forEach(y => y.classList.toggle('on', y === x)); rr.innerHTML = `<div class="fb ok a3-entra"><b>${esc(E[k].nombre)}.</b> ${md(E[k].texto)}</div>`; }; }); };
  const ver = () => { const q = b.casos[n]; zona(-1); c.innerHTML = `<small>Situación ${n + 1} de ${b.casos.length}</small>${md(q.texto)}`; rr.innerHTML = '';
    B.forEach((x, k) => { x.disabled = false; x.classList.remove('on'); x.onclick = () => { if (k !== q.etapa) { rr.innerHTML = `<div class="fb aviso"><b>Pensalo otra vez.</b> ${md(q.pista)}</div>`; return; }
      x.classList.add('on'); B.forEach(y => { y.disabled = true; }); zona(k); poner(k); rr.innerHTML = `<div class="fb ok a3-entra"><b>${esc(E[k].nombre)}.</b> ${md(q.explicacion)}</div><div class="acciones"><button type="button" class="btn chico">${n === b.casos.length - 1 ? 'Terminar' : 'Siguiente situación →'}</button></div>`;
      rr.querySelector('button').onclick = () => { n++; if (n < b.casos.length) ver(); else { fin(); cerrar(r, marcar); } }; }; }); };
  if (resuelto) { b.casos.forEach(q => poner(q.etapa)); fin(); } else ver();
  return true;
}

/* ------------------------------------------------------------------ precio */
// Con cada precio cambian las unidades vendidas y lo que queda por unidad. Datos inventados, en fichas.
export function bPrecio(w, b, resuelto, marcar) {
  const { costo, competencia, maximo, por_ficha } = b, vende = p => Math.max(0, (maximo - p) * por_ficha), gana = p => (p - costo) * vende(p), lista = Array.from({ length: maximo }, (_, k) => k + 1), mejor = lista.reduce((a, p) => gana(p) > gana(a) ? p : a, costo), tope = gana(mejor);
  const X = p => (p - 1) / (maximo - 1) * 100;
  w.innerHTML = caja('precio', '🏷️ Poné el precio', b, resuelto, `<div class="pr-caja"><div class="pr-val"></div><input type="range" min="1" max="${maximo}" step="1" aria-label="Precio de la caja de alfajores, en fichas"><div class="pr-ref"><span style="left:${X(costo)}%;color:#A32C2C">Costo</span><span style="left:${X(competencia)}%;color:#2F7F70">Competencia</span><span style="left:100%;color:#5B2A86" class="ult">Valor percibido</span></div></div>
    <div class="pr-res"><div>Cajas vendidas<b class="v"></b></div><div>Queda por caja<b class="u"></b></div><div>Ganancia total<b class="g"></b></div></div><div class="pr-g"><i></i></div><div class="acciones"><button type="button" class="btn chico">Comprobar este precio</button></div><div class="pr-r" aria-live="polite"></div>`);
  const r = w.firstElementChild, i = r.querySelector('input'), rr = r.querySelector('.pr-r'), q = c => r.querySelector(c);
  const ver = () => { const p = +i.value, g = gana(p); i.setAttribute('aria-valuetext', `${p} fichas`); q('.pr-val').textContent = `Precio: ${p} ${p === 1 ? 'ficha' : 'fichas'}`; q('.v').textContent = vende(p); q('.u').textContent = p - costo; q('.g').textContent = g; q('.u').parentElement.classList.toggle('mal', p < costo); q('.g').parentElement.classList.toggle('mal', g < 0); q('.pr-g i').style.width = Math.max(0, g / tope * 100) + '%'; };
  i.oninput = () => { rr.innerHTML = ''; ver(); };
  q('.acciones .btn').onclick = () => { const p = +i.value, M = b.mensajes; if (p === mejor) { rr.innerHTML = `<div class="fb ok a3-entra"><b>¡Ese es!</b> ${md(M.mejor)}</div>`; cerrar(r, marcar); return; }
    rr.innerHTML = `<div class="fb aviso a3-entra"><b>Seguí probando.</b> ${md(p < costo ? M.pierde : p === costo ? M.empata : p >= maximo ? M.nadie : p < mejor ? M.bajo : M.alto)}</div>`; };
  i.value = resuelto ? mejor : 2; ver(); if (resuelto) rr.innerHTML = `<div class="fb ok"><b>Ya lo resolviste.</b> ${md(b.mensajes.mejor)}</div>`;
  return true;
}

/* ------------------------------------------------------------------ canal */
const ESL = {
  productor: '<path d="M8 22 h32 v14 q0 5 -5 5 H13 q-5 0 -5 -5z" fill="#A32C67"/><path d="M4 22 h40" stroke="#7E1F4E" stroke-width="4" stroke-linecap="round"/><path d="M17 15 q-4 -5 0 -10 M25 15 q-4 -5 0 -10 M33 15 q-4 -5 0 -10" fill="none" stroke="#B9AEDC" stroke-width="3" stroke-linecap="round"/>',
  distribuidora: '<path d="M2 14 h25 v21 H2z" fill="#4B4FA3"/><path d="M27 20 h9 l9 8 v7 H27z" fill="#8F95DB"/><circle cx="12" cy="37" r="5" fill="#1B1A4A"/><circle cx="35" cy="37" r="5" fill="#1B1A4A"/>',
  comercio: '<path d="M7 21 h34 v20 H7z" fill="#EFEAFB" stroke="#5B2A86" stroke-width="2.500"/><path d="M4 8 h40 l2 12 H2z" fill="#F0731E"/><path d="M13 8 l-2 12 M24 8 v12 M35 8 l2 12" stroke="#fff" stroke-width="3"/><rect x="13" y="27" width="10" height="14" fill="#5B2A86"/><rect x="27" y="27" width="10" height="8" fill="#8CCBB0"/>',
  cliente: '<circle cx="24" cy="13" r="9" fill="#2F7F70"/><path d="M8 42 V36 a16 13 0 0 1 32 0 V42z" fill="#2F7F70"/>',
};
export function bCanal(w, b, resuelto, marcar) {
  const ic = k => `<svg viewBox="0 0 48 48" aria-hidden="true">${ESL[k]}</svg>`, nom = k => b.eslabones.find(e => e.id === k).nombre;
  w.innerHTML = caja('canal', '🚚 Armá el canal', b, resuelto, '<div class="cn-z"></div>'); const r = w.firstElementChild, z = r.querySelector('.cn-z'); let n = 0, via = [], anim;
  const eslabon = k => `<button type="button" class="cn-e" data-k="${k}">${ic(k)}${esc(nom(k))}</button>`;
  const fin = () => { z.innerHTML = b.rondas.map(q => `<p style="font-weight:700;margin:14px 0 6px">${esc(q.nombre)}</p><div class="cn-via" style="border-style:solid">${q.camino.map(k => `<div class="cn-e" style="cursor:default">${ic(k)}${esc(nom(k))}</div>`).join('')}</div>`).join('') + `<div class="fb ok">${md(b.cierre)}</div><div class="acciones"><button type="button" class="btn chico sec">Armarlos de nuevo</button></div>`; z.querySelector('.btn').onclick = () => { n = 0; ver(); }; };
  const viajar = () => { const v = z.querySelector('.cn-via'), E = [...v.querySelectorAll('.cn-e')], c = document.createElement('div'); c.className = 'cn-caja'; c.innerHTML = '<svg viewBox="0 0 32 32"><rect x="3" y="8" width="26" height="20" rx="3" fill="#E2A45C"/><path d="M3 13 h26 M16 8 v20" stroke="#A97230" stroke-width="3"/></svg>'; v.appendChild(c);
    const P = E.map(e => [e.offsetLeft + e.offsetWidth / 2 - 16, e.offsetTop - 12]); if (quieto()) { c.style.transform = `translate(${P.at(-1)[0]}px,${P.at(-1)[1]}px)`; return; }
    const t0 = performance.now(), dur = 700 * (P.length - 1); c.style.top = '0'; const paso = now => { if (!c.isConnected) return; const t = Math.max(0, Math.min(.9999, (now - t0) / dur)) * (P.length - 1), i = Math.floor(t), f = t - i, e = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2; c.style.transform = `translate(${P[i][0] + (P[i + 1][0] - P[i][0]) * e}px,${P[i][1] + (P[i + 1][1] - P[i][1]) * e}px)`; if (now - t0 < dur) anim = requestAnimationFrame(paso); }; anim = requestAnimationFrame(paso); };
  const ver = () => { const q = b.rondas[n]; cancelAnimationFrame(anim); via = [];
    z.innerHTML = `<div class="cn-ped a3-entra"><small>Canal ${n + 1} de ${b.rondas.length}</small>${md(q.situacion)}</div><div class="cn-via"></div><div class="cn-b0"><div class="cn-bco cn-b"></div><div class="acciones"><button type="button" class="btn chico" data-a="c">Comprobar</button><button type="button" class="btn chico sec" data-a="v">Vaciar</button></div></div><div class="cn-r" aria-live="polite"></div>`;
    const V = z.querySelector('.cn-via'), rr = z.querySelector('.cn-r'), bc = z.querySelector('.cn-bco');
    const pintar = () => { V.innerHTML = via.length ? via.map(eslabon).join('') : '<span class="cn-vac">Tocá los eslabones de abajo, en orden, desde quien produce hasta quien compra.</span>'; bc.innerHTML = b.eslabones.map(e => `<button type="button" class="a3-op" data-k="${e.id}" ${via.includes(e.id) ? 'disabled' : ''}>${ic(e.id)}${esc(e.nombre)}</button>`).join('');
      V.querySelectorAll('.cn-e').forEach(x => x.onclick = () => { via = via.filter(k => k !== x.dataset.k); rr.innerHTML = ''; pintar(); }); bc.querySelectorAll('.a3-op').forEach(x => x.onclick = () => { via.push(x.dataset.k); rr.innerHTML = ''; pintar(); }); };
    z.querySelector('[data-a="v"]').onclick = () => { via = []; rr.innerHTML = ''; pintar(); };
    z.querySelector('[data-a="c"]').onclick = () => { if (via.join() !== q.camino.join()) { rr.innerHTML = `<div class="fb aviso"><b>Seguí armándolo.</b> ${!via.length ? 'Todavía no elegiste eslabones.' : md(q.pista)}</div>`; return; }
      z.querySelector('.cn-b0').remove(); V.querySelectorAll('.cn-e').forEach(x => { x.onclick = null; x.style.cursor = 'default'; }); viajar();
      rr.innerHTML = `<div class="fb ok a3-entra"><b>${esc(q.nombre)}.</b> ${md(q.explicacion)}</div><div class="acciones"><button type="button" class="btn chico">${n === b.rondas.length - 1 ? 'Comparar los tres' : 'Siguiente canal →'}</button></div>`; rr.querySelector('button').onclick = () => { n++; if (n < b.rondas.length) ver(); else { fin(); cerrar(r, marcar); } }; };
    pintar(); };
  resuelto ? fin() : ver(); return true;
}

/* ------------------------------------------------------------------ anuncio */
export function bAnuncio(w, b, resuelto, marcar) {
  const fact = (x, y, g) => `<g transform="translate(${x} ${y}) rotate(${g})"><path d="M-46 14 Q-50 -26 0 -30 Q50 -26 46 14 Q40 22 32 12 Q22 -2 0 -3 Q-22 -2 -32 12 Q-40 22 -46 14z" fill="#D9822B"/><path d="M-46 14 Q-50 -26 0 -30 Q50 -26 46 14" fill="none" stroke="#F0B05C" stroke-width="5" stroke-linecap="round"/><path d="M-27 -21 L-20 0 M-9 -29 L-7 -3 M9 -29 L7 -3 M27 -21 L20 0" stroke="#A85C14" stroke-width="3.500" stroke-linecap="round"/></g>`;
  w.innerHTML = caja('anuncio', '📱 Armá la publicación', b, resuelto, `<div class="an-cols"><div class="an-tel"><div class="an-pan"><div class="an-cab"><i>${esc(b.marca[0])}</i><span>${esc(b.marca)}<small>Publicación</small></span></div><div class="an-img"><svg viewBox="0 0 250 190" aria-hidden="true"><ellipse cx="125" cy="132" rx="106" ry="17" fill="#C98A45" opacity=".45"/><ellipse cx="125" cy="126" rx="102" ry="16" fill="#fff"/>${fact(78, 104, -8)}${fact(172, 104, 8)}${fact(125, 78, 0)}<path d="M108 36 q-5 -8 0 -15 M125 32 q-5 -8 0 -15 M142 36 q-5 -8 0 -15" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg><div class="an-tit"></div></div><div class="an-tx"></div><div class="an-cta"></div></div></div>
    <div>${b.partes.map((p, i) => `<div class="an-g"><h4>${i + 1}. ${esc(p.nombre)}</h4>${idx(p.opciones).map(k => `<button type="button" class="a3-op" data-p="${i}" data-k="${k}">${esc(p.opciones[k].texto)}</button>`).join('')}</div>`).join('')}<div class="acciones"><button type="button" class="btn chico">Comprobar</button></div><div class="an-r" aria-live="polite"></div></div></div>`);
  const r = w.firstElementChild, rr = r.querySelector('.an-r'), L = ['.an-tit', '.an-tx', '.an-cta'], sel = b.partes.map(p => resuelto ? p.opciones.findIndex(o => o.bien) : -1);
  const ver = () => { L.forEach((q, i) => { const e = r.querySelector(q), k = sel[i]; e.textContent = k < 0 ? b.partes[i].hueco : b.partes[i].opciones[k].texto; e.classList.toggle('an-hue', k < 0); }); r.querySelectorAll('.a3-op').forEach(x => x.classList.toggle('on', sel[x.dataset.p] === +x.dataset.k)); };
  r.querySelectorAll('.a3-op').forEach(x => x.onclick = () => { sel[x.dataset.p] = +x.dataset.k; if (!r.classList.contains('resuelto')) rr.innerHTML = ''; ver(); });
  r.querySelector('.acciones .btn').onclick = () => { const f = sel.indexOf(-1); if (f >= 0) { rr.innerHTML = `<div class="fb aviso"><b>Falta una parte.</b> Elegí: ${esc(b.partes[f].nombre.toLowerCase())}.</div>`; return; }
    const m = sel.findIndex((k, i) => !b.partes[i].opciones[k].bien); if (m >= 0) { rr.innerHTML = `<div class="fb aviso a3-entra"><b>Revisá esta parte: ${esc(b.partes[m].nombre.toLowerCase())}.</b> ${md(b.partes[m].opciones[sel[m]].nota)}</div>`; return; }
    rr.innerHTML = `<div class="fb ok a3-entra"><b>¡Lista para publicar!</b> ${md(b.explicacion)}</div>`; cerrar(r, marcar); };
  if (resuelto) rr.innerHTML = `<div class="fb ok"><b>Ya la armaste.</b> ${md(b.explicacion)}</div>`;
  ver(); return true;
}

/* ------------------------------------------------------------------ mezcla */
export function bMezcla(w, b, resuelto, marcar) {
  const C = ['#5B2A86', '#A32C67', '#2F7F70', '#C2500C'];
  w.innerHTML = caja('mezcla', '🎛️ Combiná las cuatro P', b, resuelto, `<div class="mz-grid">${b.pes.map((p, i) => `<div class="mz-c" data-p="${i}" style="--c:${C[i]}"><h4>${esc(p.nombre)}</h4><p>${esc(p.pregunta)}</p>${idx(p.opciones).map(k => `<button type="button" class="a3-op" data-k="${k}">${esc(p.opciones[k].texto)}</button>`).join('')}<div class="mz-n"></div></div>`).join('')}</div><div class="acciones"><button type="button" class="btn chico">Comprobar la mezcla</button></div><div class="mz-r" aria-live="polite"></div>`);
  const r = w.firstElementChild, D = [...r.querySelectorAll('.mz-c')], rr = r.querySelector('.mz-r'), sel = b.pes.map(p => resuelto ? p.opciones.findIndex(o => o.bien) : -1);
  const ver = () => D.forEach((d, i) => d.querySelectorAll('.a3-op').forEach(x => x.classList.toggle('on', +x.dataset.k === sel[i])));
  D.forEach((d, i) => d.querySelectorAll('.a3-op').forEach(x => x.onclick = () => { sel[i] = +x.dataset.k; d.classList.remove('bien', 'ver'); d.querySelector('.mz-n').textContent = ''; rr.innerHTML = ''; ver(); }));
  const todo = () => D.forEach(d => d.classList.add('bien'));
  r.querySelector('.acciones .btn').onclick = () => { if (sel.includes(-1)) { rr.innerHTML = `<div class="fb aviso"><b>Falta elegir.</b> Todavía no decidiste: ${esc(b.pes[sel.indexOf(-1)].nombre.toLowerCase())}.</div>`; return; }
    let ok = 0; sel.forEach((k, i) => { const o = b.pes[i].opciones[k]; D[i].classList.toggle('bien', !!o.bien); D[i].classList.toggle('ver', !o.bien); D[i].querySelector('.mz-n').innerHTML = o.bien ? '' : md(o.nota); ok += !!o.bien; });
    if (ok === 4) { rr.innerHTML = `<div class="fb ok a3-entra"><b>¡Las cuatro P van para el mismo lado!</b> ${md(b.explicacion)}</div>`; cerrar(r, marcar); } else rr.innerHTML = `<div class="fb aviso a3-entra"><b>Ya combinan ${ok} de 4.</b> Mirá la ayuda en las que están en amarillo y cambialas.</div>`; };
  if (resuelto) { todo(); rr.innerHTML = `<div class="fb ok"><b>Ya la resolviste.</b> ${md(b.explicacion)}</div>`; }
  ver(); return true;
}

/* ------------------------------------------------------------------ balde */
// Dos negocios durante seis meses: uno solo atrae clientes; el otro atrae menos, pero los cuida.
export function bBalde(w, b, resuelto, marcar) {
  const cap = 30, bal = (i, c, lenta) => `<svg viewBox="0 0 200 190" aria-hidden="true"><defs><clipPath id="bl${i}"><path d="M42 44 H158 L145 152 Q144 160 136 160 H64 Q56 160 55 152z"/></clipPath></defs><path d="M46 44 Q100 -22 154 44" fill="none" stroke="#8F89B5" stroke-width="5"/><g clip-path="url(#bl${i})"><rect x="30" y="40" width="140" height="124" fill="#fff"/><g class="bl-agua"><path d="M20 160 q20 -9 40 0 t40 0 t40 0 t40 0 V310 H20z" fill="${c}"/></g></g><path d="M42 44 H158 L145 152 Q144 160 136 160 H64 Q56 160 55 152z" fill="none" stroke="#5B2A86" stroke-width="5" stroke-linejoin="round"/><path d="M36 44 H164" stroke="#5B2A86" stroke-width="8" stroke-linecap="round"/>${(lenta ? [100] : [74, 100, 126]).map((x, k) => `<circle cx="${x}" cy="154" r="5" fill="#1B1A4A"/><path class="bl-gota ${lenta ? 'lenta' : ''}" style="animation-delay:${k * -.35}s" d="M${x} 162 q6 8 0 12 q-6 -4 0 -12z" fill="${c}"/>`).join('')}</svg>`;
  w.innerHTML = caja('balde', '🪣 Pasá los meses', b, resuelto, `<div class="bl-cols">${b.negocios.map((q, i) => `<div class="bl-b"><h4>${esc(q.nombre)}</h4><p>${esc(q.texto)}</p>${bal(i, ['#F7A15C', '#5FB4A3'][i], i === 1)}<strong>0</strong><p>clientes que vuelven</p></div>`).join('')}</div><p class="bl-m" style="font-weight:700;margin:0" aria-live="polite"></p><div class="acciones"><button type="button" class="btn chico">Pasar un mes →</button></div><div class="bl-r" aria-live="polite"></div>`);
  const r = w.firstElementChild, bt = r.querySelector('.acciones .btn'), A = r.querySelectorAll('.bl-agua'), S = r.querySelectorAll('.bl-b strong'); let m = 0, v = [0, 0];
  const mes = () => { m++; v = v.map((c, i) => Math.round((c + b.negocios[i].nuevos) * b.negocios[i].quedan)); };
  const ver = () => { v.forEach((c, i) => { A[i].style.transform = `translateY(${c ? -c / cap * 112 : 14}px)`; S[i].textContent = c; }); r.querySelector('.bl-m').textContent = m ? `Mes ${m} de ${b.meses}` : 'Todavía no pasó ningún mes.'; bt.textContent = m === b.meses ? 'Volver a empezar' : 'Pasar un mes →'; bt.classList.toggle('sec', m === b.meses);
    r.querySelector('.bl-r').innerHTML = m === b.meses ? `<div class="fb ok a3-entra"><b>Lo que comprobaste:</b> ${md(b.cierre)}</div>` : ''; if (m === b.meses) cerrar(r, marcar); };
  bt.onclick = () => { if (m === b.meses) { m = 0; v = [0, 0]; } else mes(); ver(); };
  if (resuelto) while (m < b.meses) mes();
  ver(); return true;
}
