// ACOMPAÑAMIENTO PEDAGÓGICO · recursos y actividades de Administración, clase 3
// ciclo (las cuatro funciones de quien gerencia), semana (decisiones con consecuencias), plaza (ubicar en una ilustración
// las cinco fuerzas), noticias (a qué factor del entorno corresponde cada titular), foda (dos preguntas y la tarjeta va
// a su lugar), vidrieras (tres locales que muestran su estrategia) y encastre (estrategia + estructura + cultura).
import { esc, md } from './estado.js';

const ESTILOS = `
.a3{margin:18px 0}
.recurso3{margin:18px 0;padding:20px 22px;background:#fff;border-radius:var(--radio);box-shadow:var(--sombra-s);border:1px solid var(--lavanda-2)}
.recurso3 h3{margin:0 0 6px}
.a3-op{display:flex;gap:11px;align-items:flex-start;text-align:left;font:inherit;font-size:.96rem;line-height:1.4;color:var(--tinta);background:#fff;border:1.5px solid var(--lavanda-2);border-radius:14px;padding:13px 14px;cursor:pointer;transition:border-color .2s,box-shadow .2s,background .2s}
.a3-op:hover:not(:disabled){border-color:#B9A3DC;box-shadow:var(--sombra-s)}
.a3-op.on{border-color:var(--sf-violeta);background:var(--lavanda);box-shadow:inset 0 0 0 1px var(--sf-violeta)}
.a3-op:disabled{cursor:default}.a3-op:disabled:not(.on){opacity:.55}
.a3-op:focus-visible,.pz-z:focus-visible,.vd-v:focus-visible{outline:3px solid var(--sf-naranja);outline-offset:2px}
.a3-entra{animation:a3in .35s ease}
@keyframes a3in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
/* ciclo */
.cc-cols{display:grid;grid-template-columns:minmax(230px,300px) 1fr;gap:24px;align-items:center}
.cc-svg{display:block;width:100%;height:auto}
.cc-seg{opacity:.32;transition:opacity .35s}.cc-seg.visto{opacity:.62}.cc-seg.on{opacity:1;filter:drop-shadow(0 4px 7px rgba(27,26,74,.28))}
.cc-seg text{font-size:14px;font-weight:800;fill:#fff}
.cc-c1{font-size:13px;font-weight:700;fill:var(--tinta-suave)}.cc-c2{font-size:27px;font-weight:800;fill:var(--sf-violeta)}
.cc-tj{border-left:5px solid;border-radius:12px;background:var(--fondo);padding:15px 18px}
.cc-tj h4{margin:0 0 6px;font-size:1.15rem}.cc-tj p{margin:6px 0}
.cc-preg{font-weight:700}
/* semana */
.sm-dias{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:12px 0}
.sm-d{padding:8px 10px;border-radius:12px;background:var(--fondo);border:1.5px solid var(--lavanda-2);font-size:.82rem;color:var(--tinta-suave);text-align:center;transition:all .25s}
.sm-d b{display:block;font-size:.95rem;color:var(--tinta)}
.sm-d.on{background:var(--sf-violeta);border-color:var(--sf-violeta);color:#E9DDF8}.sm-d.on b{color:#fff}
.sm-d.hecho{background:var(--lavanda);border-color:#CDBBEA}
.sm-ind{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:0 0 14px}
.sm-i{font-size:.88rem;font-weight:700;color:var(--tinta-suave)}
.sm-b{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-top:5px}
.sm-b i{height:10px;border-radius:4px;background:var(--lavanda-2);transition:background .4s}
.sm-b i.ll{background:linear-gradient(90deg,#4FA897,#3E8E7E)}
.sm-sit{background:var(--lavanda);border-radius:14px;padding:14px 16px;margin-bottom:12px}
.sm-ops{display:grid;gap:9px}
.sm-res{margin-top:12px;padding:13px 16px;border-radius:14px;background:var(--fondo);border:1.5px solid var(--lavanda-2)}
/* plaza */
.pz-pista{background:var(--lavanda);border-radius:14px;padding:13px 16px;margin:10px 0}
.pz-pista small{display:block;font-weight:800;color:var(--sf-magenta);margin-bottom:3px}
.pz-lienzo{position:relative;border-radius:16px;overflow:hidden;line-height:0;background:var(--fondo);isolation:isolate}
.pz-lienzo img{width:100%;height:auto;display:block}
.pz-foco{position:absolute;border-radius:22px;box-shadow:0 0 0 2000px rgba(27,26,74,0);transition:box-shadow .5s,left .45s,top .45s,width .45s,height .45s;pointer-events:none}
.pz-lienzo.foco .pz-foco{box-shadow:0 0 0 2000px rgba(27,26,74,.58),0 0 0 4px #fff}
.pz-z{position:absolute;border:0;background:transparent;border-radius:22px;padding:0;cursor:pointer;transition:background .2s}
.pz-z:hover{background:rgba(255,255,255,.2)}
.pz-n{position:absolute;transform:translate(-50%,-50%) scale(0);width:32px;height:32px;border-radius:50%;background:#fff;color:var(--sf-violeta);border:3px solid var(--sf-violeta);font-weight:800;font-size:.95rem;line-height:1;display:grid;place-items:center;pointer-events:none;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
.pz-n.si{transform:translate(-50%,-50%) scale(1)}
.pz-res{margin-top:12px}
.pz-lista{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0;padding:0;list-style:none}
.pz-lista li{display:flex;align-items:center;gap:7px;padding:6px 12px 6px 7px;border-radius:999px;background:var(--fondo);border:1.5px solid var(--lavanda-2);font-size:.88rem;font-weight:700}
.pz-lista i{font-style:normal;width:22px;height:22px;border-radius:50%;background:var(--sf-violeta);color:#fff;display:grid;place-items:center;font-size:.78rem}
/* noticias */
.nt-diario{background:#FFFDF6;border:1.5px solid #E6DCC3;border-radius:6px;padding:16px 20px 18px;margin:12px 0;box-shadow:0 6px 16px rgba(27,26,74,.09)}
.nt-cab{display:flex;justify-content:space-between;gap:10px;font-size:.78rem;color:#6B6048;border-bottom:3px double #CDBF9C;padding-bottom:7px;margin-bottom:11px}
.nt-cab b{font-size:.95rem;color:#3B3423}
.nt-tit{font-family:Georgia,"Times New Roman",serif;font-weight:700;font-size:1.42rem;line-height:1.22;color:#2B2618;margin:0 0 6px}
.nt-baj{margin:0;color:#574D38}
.nt-ops{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}
.nt-ops .a3-op{flex-direction:column;align-items:center;text-align:center;gap:5px;font-weight:700;padding:12px 8px}
.nt-ops svg{width:30px;height:30px;color:var(--sf-violeta)}
.nt-ops .a3-op.probada{opacity:.45}
/* foda */
.fd-tj{background:#fff;border:2px solid var(--sf-violeta);border-radius:16px;padding:15px 18px;font-size:1.05rem;font-weight:600;box-shadow:var(--sombra);margin:12px 0 10px}
.fd-tj small{display:block;font-size:.78rem;font-weight:800;color:var(--sf-magenta);margin-bottom:3px}
.fd-preg{font-weight:700;margin:0 0 8px}
.fd-ops{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.fd-ops .a3-op{display:block}.fd-ops .a3-op b{display:block}
.fd-tabla{display:grid;grid-template-columns:auto 1fr 1fr;gap:8px;margin-top:16px}
.fd-eje{font-size:.82rem;font-weight:800;color:var(--tinta-suave);text-align:center;align-self:end}
.fd-ejv{writing-mode:vertical-rl;transform:rotate(180deg);font-size:.82rem;font-weight:800;color:var(--tinta-suave);text-align:center;align-self:center}
.fd-c{border-radius:14px;padding:11px 13px;min-height:92px;border:1.5px solid;transition:box-shadow .3s}
.fd-c h4{margin:0 0 6px;font-size:.98rem}
.fd-c ul{margin:0;padding-left:17px;font-size:.9rem}.fd-c li{margin-bottom:3px}
.fd-c.nuevo{box-shadow:0 0 0 3px var(--sf-naranja)}
.fd-F{background:#E4F6EE;border-color:#9FD8C0}.fd-D{background:#FFF3DC;border-color:#EBCB8E}.fd-O{background:#E9ECFB;border-color:#B7BEEB}.fd-A{background:#FCEAF2;border-color:#EDB3CF}
/* vidrieras */
.vd-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:14px}
.vd-l{display:flex;flex-direction:column;gap:10px}
.vd-v{border:0;background:none;padding:0;cursor:pointer;border-radius:16px;display:block;width:100%}
.vd-v svg{display:block;width:100%;height:auto}
.vd-pers{transition:transform .8s cubic-bezier(.4,0,.2,1)}
.vd-l.abierto .vd-pers{transform:translateY(-104px)}
.vd-ayuda{font-size:13px;font-weight:700;fill:#fff}
.vd-t{display:none;font-size:.94rem}
.vd-l.abierto .vd-t{display:block;animation:a3in .4s ease .3s both}
.vd-t h4{margin:0 0 4px;font-size:1.05rem}.vd-t p{margin:6px 0}
/* encastre */
.en-est{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.en-e{font-size:.86rem;font-weight:700;padding:6px 13px;border-radius:999px;background:var(--fondo);border:1.5px solid var(--lavanda-2);color:var(--tinta-suave)}
.en-e.on{background:var(--sf-violeta);border-color:var(--sf-violeta);color:#fff}.en-e.hecho{background:var(--ok-fondo);border-color:#9FD8C0;color:#0E5B3C}
.en-pzs{display:grid;grid-template-columns:repeat(3,1fr);gap:30px;margin:8px 0 18px;transition:gap .5s cubic-bezier(.3,1.3,.5,1)}
.en-p{position:relative;border-radius:14px;padding:15px 18px 15px 26px;color:#fff;min-height:128px;transition:background .3s,transform .3s}
.en-p small{display:block;font-weight:800;opacity:.9;margin-bottom:4px}
.en-p span{font-size:.93rem;line-height:1.38;display:block}
.en-p::after{content:"";position:absolute;right:-13px;top:calc(50% - 15px);width:30px;height:30px;border-radius:50%;background:inherit;z-index:2}
.en-p:last-child::after{display:none}
.en-p+.en-p::before{content:"";position:absolute;left:-17px;top:calc(50% - 17px);width:34px;height:34px;border-radius:50%;background:#fff;z-index:1}
.interactivo.resuelto .en-p+.en-p::before{background:var(--ok-fondo)}
.en-1{background:#5B2A86}.en-2{background:#A32C67}.en-3{background:#B94A08}
.en-p.vacia{background:#A79DCF}
.en-pzs.unidas{gap:3px}
.en-pzs.unidas .en-p+.en-p::before{display:none}
.en-pzs.unidas .en-p{padding-left:32px}
.en-p.nova{animation:enNo .4s}
@keyframes enNo{25%{transform:translateX(9px)}60%{transform:translateX(-5px)}}
.en-cols{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.en-cols h4{margin:0 0 8px;font-size:1rem}.en-cols .a3-op{width:100%;margin-bottom:8px}
@media (max-width:720px){
  .recurso3{padding:16px 14px}
  .cc-cols{grid-template-columns:1fr;gap:12px}.cc-svg{max-width:260px;margin:0 auto}
  .sm-dias{grid-template-columns:1fr 1fr}.sm-ind{grid-template-columns:1fr;gap:8px}
  .pz-n{width:26px;height:26px;font-size:.82rem;border-width:2px}
  .pz-z,.pz-foco{border-radius:12px}
  .nt-ops{grid-template-columns:1fr 1fr}.nt-tit{font-size:1.2rem}.nt-diario{padding:13px 14px}
  .fd-tabla{grid-template-columns:1fr}.fd-eje,.fd-ejv{display:none}.fd-c{min-height:0}
  .vd-grid{grid-template-columns:1fr;gap:22px}.vd-v{max-width:290px;margin:0 auto}
  .en-pzs{grid-template-columns:1fr;gap:26px}.en-p{min-height:0;padding:20px 16px 18px}
  .en-p::after{right:auto;left:calc(50% - 15px);top:auto;bottom:-13px}
  .en-p+.en-p::before{left:calc(50% - 17px);top:-17px}
  .en-pzs.unidas .en-p{padding:24px 16px 18px}
  .en-cols{grid-template-columns:1fr;gap:6px}
}
@media (prefers-reduced-motion:reduce){.a3-entra,.vd-l.abierto .vd-t,.en-p.nova{animation:none}.vd-pers,.en-pzs,.pz-foco,.pz-n{transition:none}}
`;
if (!document.getElementById('estilos-adm3')) { const e = document.createElement('style'); e.id = 'estilos-adm3'; e.textContent = ESTILOS; document.head.appendChild(e); }

const caja = (cls, etq, b, resuelto, cuerpo) => `<div class="interactivo ${cls} ${resuelto ? 'resuelto' : ''}"><div class="etq">${esc(b.etiqueta || etq)}</div>
  ${b.titulo ? `<h3>${esc(b.titulo)}</h3>` : ''}${b.consigna ? `<div class="consigna">${md(b.consigna)}</div>` : ''}${b.intro ? `<p class="ayuda">${md(b.intro)}</p>` : ''}${cuerpo}</div>`;
const cerrar = (r, marcar) => { if (!r.classList.contains('resuelto')) { r.classList.add('resuelto'); marcar(); } };
const mezclar = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const TONOS = ['#4B4FA3', '#5B2A86', '#A32C67', '#C2500C'];

/* ------------------------------------------------------------------ ciclo */
// Las cuatro funciones en un círculo. Se recorre en orden, con el botón: después de la última vuelve a la primera.
const ICONOS = [
  '<path d="M-9 13 V-13 L10 -7 L-9 -1"/>',
  '<rect x="-12" y="-11" width="10" height="9" rx="2"/><rect x="2" y="-11" width="10" height="9" rx="2"/><rect x="-5" y="4" width="10" height="9" rx="2"/><path d="M-7 -2 V1 H7 V-2 M0 1 V4"/>',
  '<path d="M-12 -4 H-6 L7 -11 V11 L-6 4 H-12 Z M-6 4 V12 M11 -4 Q14 0 11 4"/>',
  '<rect x="-10" y="-11" width="20" height="24" rx="3"/><path d="M-5 1 L-1 6 L6 -3 M-4 -11 V-14 H4 V-11"/>',
];
export function bCiclo(w, b, resuelto, marcar) {
  const C = 160, Re = 150, Ri = 72, g = 2.2, rad = a => (a - 90) * Math.PI / 180;
  const pt = (r, a) => `${(C + r * Math.cos(rad(a))).toFixed(1)} ${(C + r * Math.sin(rad(a))).toFixed(1)}`;
  const seg = b.funciones.map((f, i) => { const a0 = i * 90 + g, a1 = (i + 1) * 90 - g, m = rad(i * 90 + 45), x = C + 111 * Math.cos(m), y = C + 111 * Math.sin(m);
    return `<g class="cc-seg" data-i="${i}"><path d="M${pt(Re, a0)} A${Re} ${Re} 0 0 1 ${pt(Re, a1)} L${pt(Ri, a1)} A${Ri} ${Ri} 0 0 0 ${pt(Ri, a0)} Z" fill="${TONOS[i]}" stroke="${TONOS[i]}" stroke-width="5" stroke-linejoin="round"/><g transform="translate(${x} ${y - 9})" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${ICONOS[i]}</g><text x="${x}" y="${y + 24}" text-anchor="middle">${esc(f.nombre)}</text></g>`; }).join('');
  const fl = [90, 180, 270, 360].map(a => `<g transform="translate(${pt(111, a).replace(' ', ' ')}) rotate(${a})"><circle r="12" fill="#fff" stroke="#E2DAF6" stroke-width="1.5"/><path d="M-3 -5 L3 0 L-3 5" fill="none" stroke="#5B2A86" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('');
  w.innerHTML = caja('ciclo', '🔁 Recorré el ciclo', b, resuelto, `<div class="cc-cols"><svg class="cc-svg" viewBox="0 0 320 320" role="img" aria-label="${esc(b.alt || '')}">${seg}${fl}<text x="160" y="152" text-anchor="middle" class="cc-c1">Función</text><text x="160" y="181" text-anchor="middle" class="cc-c2"></text></svg>
    <div><div class="cc-tj" aria-live="polite"></div><div class="acciones"><button type="button" class="btn chico" id="cc-sig"></button></div></div></div>`);
  const r = w.firstElementChild, vis = new Set(resuelto ? [0, 1, 2, 3] : []); let i = 0;
  const ver = () => { const f = b.funciones[i], t = r.querySelector('.cc-tj'); vis.add(i);
    r.querySelectorAll('.cc-seg').forEach((x, k) => { x.classList.toggle('on', k === i); x.classList.toggle('visto', vis.has(k)); });
    r.querySelector('.cc-c2').textContent = `${i + 1} de 4`; t.style.borderLeftColor = TONOS[i];
    t.innerHTML = `<div class="a3-entra"><h4>${esc(f.nombre)}</h4><p>${md(f.texto)}</p><p class="cc-preg">${esc(f.pregunta)}</p><p><b>${esc(b.rotulo_ejemplo)}:</b> ${md(f.ejemplo)}</p></div>`;
    r.querySelector('#cc-sig').textContent = i === 3 ? 'El ciclo vuelve a empezar ↻' : 'Siguiente función →';
    if (vis.size === 4) cerrar(r, marcar); };
  r.querySelector('#cc-sig').onclick = () => { i = (i + 1) % 4; ver(); };
  ver(); return true;
}

/* ------------------------------------------------------------------ semana */
// Una decisión por cada función. Cada opción mueve los indicadores del negocio y muestra su consecuencia.
export function bSemana(w, b, resuelto, marcar) {
  w.innerHTML = caja('semana', '🍦 Tomá las decisiones', b, resuelto, `<div class="sm-dias">${b.dias.map(d => `<div class="sm-d">${esc(d.cuando)}<b>${esc(d.funcion)}</b></div>`).join('')}</div>
    <div class="sm-ind">${b.indicadores.map(x => `<div class="sm-i"><span>${esc(x)}</span><div class="sm-b">${'<i></i>'.repeat(5)}</div></div>`).join('')}</div><div class="sm-z" aria-live="polite"></div>`);
  const r = w.firstElementChild, z = r.querySelector('.sm-z'); let v, n;
  const barras = () => r.querySelectorAll('.sm-i').forEach((e, k) => { e.querySelectorAll('i').forEach((x, j) => x.classList.toggle('ll', j < v[k])); e.setAttribute('aria-label', `${b.indicadores[k]}: ${v[k]} de 5`); });
  const dias = () => r.querySelectorAll('.sm-d').forEach((e, k) => { e.classList.toggle('on', k === n); e.classList.toggle('hecho', k < n); });
  const fin = () => { dias(); const tot = v.reduce((a, c) => a + c, 0), f = b.finales.find(x => tot >= x.desde);
    z.innerHTML = `<div class="fb ok a3-entra"><b>${esc(f.titulo)}</b> ${md(f.texto)}<br><br>${md(b.cierre)}</div><div class="acciones"><button type="button" class="btn chico sec">Probar otras decisiones</button></div>`;
    z.querySelector('button').onclick = empezar; cerrar(r, marcar); };
  const paso = () => { dias(); const d = b.dias[n];
    z.innerHTML = `<div class="a3-entra"><div class="sm-sit">${md(d.situacion)}</div><div class="sm-ops">${mezclar(d.opciones.map((_, k) => k)).map(k => `<button type="button" class="a3-op" data-k="${k}">${md(d.opciones[k].texto)}</button>`).join('')}</div><div class="sm-r"></div></div>`;
    z.querySelectorAll('.a3-op').forEach(x => x.onclick = () => { const o = d.opciones[+x.dataset.k];
      z.querySelectorAll('.a3-op').forEach(y => { y.disabled = true; }); x.classList.add('on');
      v = v.map((c, k) => Math.max(1, Math.min(5, c + o.efecto[k]))); barras();
      z.querySelector('.sm-r').innerHTML = `<div class="sm-res a3-entra"><b>Qué pasó:</b> ${md(o.consecuencia)}</div><div class="acciones"><button type="button" class="btn chico">${n === b.dias.length - 1 ? 'Ver cómo salió la semana' : 'Seguir con la semana →'}</button></div>`;
      z.querySelector('.sm-r button').onclick = () => { n++; n < b.dias.length ? paso() : fin(); }; }); };
  const empezar = () => { v = b.indicadores.map(() => 3); n = 0; barras(); paso(); };
  empezar(); return true;
}

/* ------------------------------------------------------------------ plaza */
// Con cada pista hay que encontrar en la ilustración a quién se refiere. Al ubicarla, se ilumina y aparece la fuerza.
export function bPlaza(w, b, resuelto, marcar) {
  const pos = z => `left:${z[0]}%;top:${z[1]}%;width:${z[2]}%;height:${z[3]}%`;
  w.innerHTML = caja('plaza', '👆 Tocá en la ilustración', b, resuelto, `<div class="pz-pista" aria-live="polite"></div>
    <div class="pz-lienzo"><img src="${esc(b.src)}" alt="${esc(b.alt)}" width="1536" height="1024"><div class="pz-foco"></div>
      ${b.zonas.map((z, i) => `<button type="button" class="pz-z" data-i="${i}" style="${pos(z.caja)}" aria-label="${esc(z.nombre)}"></button>`).join('')}${b.pistas.map((p, k) => { const z = b.zonas[p.zona].caja; return `<span class="pz-n" data-k="${k}" style="left:${z[0] + z[2] / 2}%;top:${Math.max(z[1] + 5, 13)}%">${k + 1}</span>`; }).join('')}</div>
    <div class="pz-res" aria-live="polite"></div><ul class="pz-lista"></ul>`);
  const r = w.firstElementChild, li = r.querySelector('.pz-lienzo'), foco = r.querySelector('.pz-foco'), res = r.querySelector('.pz-res'), pista = r.querySelector('.pz-pista');
  let n = resuelto ? b.pistas.length : 0, espera = false;
  const lista = () => { const h = b.pistas.slice(0, espera ? n + 1 : n); r.querySelector('.pz-lista').innerHTML = h.map((p, k) => `<li><i>${k + 1}</i>${esc(p.fuerza)}</li>`).join(''); h.forEach((_, k) => r.querySelector(`.pz-n[data-k="${k}"]`).classList.add('si')); };
  const iluminar = i => { const z = b.zonas[i].caja; Object.assign(foco.style, { left: z[0] + '%', top: z[1] + '%', width: z[2] + '%', height: z[3] + '%' }); li.classList.add('foco'); };
  const contar = k => `<div class="fb ok a3-entra"><b>${k + 1}. ${esc(b.pistas[k].fuerza)}.</b> ${md(b.pistas[k].explicacion)}</div>`;
  const pintar = () => { li.classList.remove('foco'); espera = false; res.innerHTML = ''; lista();
    if (n < b.pistas.length) { pista.innerHTML = `<small>Pista ${n + 1} de ${b.pistas.length}</small>${md(b.pistas[n].pista)}`; return; }
    pista.innerHTML = `<small>Ubicaste las cinco fuerzas</small>${md(b.cierre)} Si querés repasar, tocá cualquiera en la ilustración.`; };
  r.querySelectorAll('.pz-z').forEach(x => x.onclick = () => { const i = +x.dataset.i; if (espera) return;
    if (n >= b.pistas.length) { const k = b.pistas.findIndex(p => p.zona === i); if (k < 0) { li.classList.remove('foco'); res.innerHTML = `<div class="fb aviso">${md(b.zonas[i].ayuda)}</div>`; } else { iluminar(i); res.innerHTML = contar(k); } return; }
    if (b.pistas[n].zona !== i) { res.innerHTML = `<div class="fb aviso a3-entra"><b>Seguí buscando.</b> ${md(b.zonas[i].ayuda)}</div>`; return; }
    espera = true; iluminar(i); lista();
    res.innerHTML = contar(n) + `<div class="acciones"><button type="button" class="btn chico">${n === b.pistas.length - 1 ? 'Ver la plaza completa' : 'Siguiente pista →'}</button></div>`;
    res.querySelector('button').onclick = () => { n++; pintar(); if (n >= b.pistas.length) cerrar(r, marcar); }; });
  pintar(); return true;
}

/* ------------------------------------------------------------------ noticias */
const FACT = [
  '<path d="M4 10 L12 4 L20 10 Z M6 10 V18 M10 10 V18 M14 10 V18 M18 10 V18 M4 20 H20"/>',
  '<circle cx="12" cy="12" r="8.5"/><path d="M15 9 Q12 6.5 9.8 8.6 Q8.6 11 12 12 Q15.6 13 14.3 15.4 Q12 17.5 9 15 M12 5.5 V18.5"/>',
  '<circle cx="8.5" cy="8.5" r="3"/><circle cx="16" cy="9.5" r="2.4"/><path d="M3 19 Q3 13.5 8.5 13.5 Q14 13.5 14 19 M15.5 14 Q20.5 14 21 19"/>',
  '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18 H13 M10 7 H14"/>',
];
export function bNoticias(w, b, resuelto, marcar) {
  w.innerHTML = caja('noticias', '📰 Leé los titulares', b, resuelto, '<div class="nt-z" aria-live="polite"></div>');
  const r = w.firstElementChild, z = r.querySelector('.nt-z'); let n = 0;
  const fin = () => { z.innerHTML = `<div class="fb ok"><b>Leíste los ${b.noticias.length} titulares.</b> ${md(b.cierre)}</div><div class="acciones"><button type="button" class="btn chico sec">Leerlos de nuevo</button></div>`; z.querySelector('button').onclick = () => { n = 0; ver(); }; };
  const ver = () => { const q = b.noticias[n];
    z.innerHTML = `<div class="nt-diario a3-entra"><div class="nt-cab"><b>${esc(b.diario)}</b><span>Diario inventado · Titular ${n + 1} de ${b.noticias.length}</span></div><p class="nt-tit">${esc(q.titular)}</p><p class="nt-baj">${esc(q.bajada)}</p></div>
      <div class="nt-ops">${b.factores.map((f, i) => `<button type="button" class="a3-op" data-i="${i}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${FACT[i]}</svg>${esc(f)}</button>`).join('')}</div><div class="nt-r"></div>`;
    const rr = z.querySelector('.nt-r');
    z.querySelectorAll('.a3-op').forEach(x => x.onclick = () => {
      if (+x.dataset.i !== q.factor) { x.classList.add('probada'); x.disabled = true; rr.innerHTML = `<div class="fb aviso"><b>Pensalo otra vez.</b> ${md(q.pista)}</div>`; return; }
      x.classList.add('on'); z.querySelectorAll('.a3-op').forEach(y => { y.disabled = true; });
      rr.innerHTML = `<div class="fb ok a3-entra"><b>Es un factor ${esc(b.factores[q.factor].toLowerCase())}.</b> ${md(q.explicacion)}</div><div class="acciones"><button type="button" class="btn chico">${n === b.noticias.length - 1 ? 'Terminar' : 'Siguiente titular →'}</button></div>`;
      rr.querySelector('button').onclick = () => { n++; if (n < b.noticias.length) ver(); else { fin(); cerrar(r, marcar); } }; }); };
  resuelto ? fin() : ver(); return true;
}

/* ------------------------------------------------------------------ foda */
// Cada situación se ubica con dos preguntas: ¿es de adentro o de afuera?, ¿ayuda o complica?
export function bFoda(w, b, resuelto, marcar) {
  const C = { F: ['Fortalezas', 1, 1], D: ['Debilidades', 1, 0], O: ['Oportunidades', 0, 1], A: ['Amenazas', 0, 0] };
  const cel = k => `<div class="fd-c fd-${k}" data-c="${k}"><h4>${C[k][0]}</h4><ul></ul></div>`;
  w.innerHTML = caja('foda', '🧩 Armá el tablero', b, resuelto, `<div class="fd-z" aria-live="polite"></div>
    <div class="fd-tabla"><span></span><span class="fd-eje">Ayuda al negocio</span><span class="fd-eje">Complica al negocio</span><span class="fd-ejv">De adentro</span>${cel('F')}${cel('D')}<span class="fd-ejv">De afuera</span>${cel('O')}${cel('A')}</div>`);
  const r = w.firstElementChild, z = r.querySelector('.fd-z'); let n = 0;
  const poner = (q, nuevo) => { r.querySelectorAll('.fd-c').forEach(x => x.classList.remove('nuevo')); const c = r.querySelector(`.fd-c[data-c="${q.lugar}"]`); c.querySelector('ul').insertAdjacentHTML('beforeend', `<li class="${nuevo ? 'a3-entra' : ''}">${esc(q.corto)}</li>`); if (nuevo) c.classList.add('nuevo'); };
  const fin = () => { r.querySelectorAll('.fd-c').forEach(x => x.classList.remove('nuevo')); z.innerHTML = `<div class="fb ok"><b>El tablero está completo.</b> ${md(b.cierre)}</div>`; };
  const ver = () => { const q = b.items[n], [nom, dentro, ayuda] = C[q.lugar];
    z.innerHTML = `<div class="fd-tj a3-entra"><small>Situación ${n + 1} de ${b.items.length}</small>${md(q.texto)}</div><div class="fd-p"></div><div class="fd-r"></div>`;
    const p = z.querySelector('.fd-p'), rr = z.querySelector('.fd-r');
    const preguntar = (t, ops, ok, pista, seguir) => { p.innerHTML = `<p class="fd-preg">${t}</p><div class="fd-ops">${ops.map((o, i) => `<button type="button" class="a3-op" data-i="${i}"><b>${o[0]}</b>${o[1]}</button>`).join('')}</div>`;
      p.querySelectorAll('.a3-op').forEach(x => x.onclick = () => { if (+x.dataset.i !== ok) { rr.innerHTML = `<div class="fb aviso"><b>Pensalo otra vez.</b> ${md(pista)}</div>`; return; } rr.innerHTML = ''; seguir(); }); };
    preguntar('1. ¿Es de adentro o de afuera del negocio?', [['De adentro', 'El food truck lo puede cambiar'], ['De afuera', 'Pasa en el entorno, no depende del food truck']], dentro ? 0 : 1, dentro ? 'Preguntate si el equipo del food truck puede cambiarlo por su cuenta.' : 'Preguntate quién lo decide: ¿el food truck o alguien más?', () =>
      preguntar('2. ¿Ayuda o complica al negocio?', [['Ayuda', 'Le conviene al negocio'], ['Complica', 'Le trae un problema']], ayuda ? 0 : 1, 'Imaginá qué le pasa al food truck un domingo si esto sigue así.', () => {
        poner(q, true); p.innerHTML = '';
        rr.innerHTML = `<div class="fb ok a3-entra"><b>Va en ${nom}.</b> ${md(q.explicacion)}</div><div class="acciones"><button type="button" class="btn chico">${n === b.items.length - 1 ? 'Ver el tablero completo' : 'Siguiente situación →'}</button></div>`;
        rr.querySelector('button').onclick = () => { n++; if (n < b.items.length) ver(); else { fin(); cerrar(r, marcar); } }; })); };
  if (resuelto) { b.items.forEach(q => poner(q)); fin(); } else ver();
  return true;
}

/* ------------------------------------------------------------------ vidrieras */
// Tres heladerías con la persiana baja. Al tocarlas, se levanta y muestran cómo compiten.
const PROD = {
  costos: '<g><path d="M-52 6 h26 l-5 30 h-16z M-13 6 h26 l-5 30 h-16z M26 6 h26 l-5 30 h-16z" fill="#fff" stroke="#B9AEDC" stroke-width="1.5"/><path d="M-53 6 a14 13 0 0 1 28 0z" fill="#F6E3B4"/><path d="M-14 6 a14 13 0 0 1 28 0z" fill="#8A5A3C"/><path d="M25 6 a14 13 0 0 1 28 0z" fill="#F49AB5"/></g>',
  diferenciacion: '<g><path d="M-17 4 L0 42 L17 4z" fill="#E2A45C"/><path d="M-10 4 L5 31 M4 4 L-6 28 M15 8 L-1 40" stroke="#B87A38" stroke-width="1.5"/><circle cx="-10" cy="-4" r="13" fill="#7A45AE"/><circle cx="11" cy="-4" r="13" fill="#3E8E7E"/><circle cx="0" cy="-20" r="14" fill="#F78B45"/><path d="M-6 -27 l3 4 M4 -30 l2 5 M8 -20 l4 2 M-9 -18 l4 1" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M-44 -14 l3 7 7 1 -5 5 1 7 -6 -4 -6 4 1 -7 -5 -5 7 -1z M44 -14 l3 7 7 1 -5 5 1 7 -6 -4 -6 4 1 -7 -5 -5 7 -1z" fill="#F7B733"/></g>',
  enfoque: '<g><path d="M-19 8 h38 l-6 30 h-26z" fill="#fff" stroke="#B9AEDC" stroke-width="1.5"/><path d="M-20 8 a20 18 0 0 1 40 0z" fill="#BFE3C8"/><path d="M0 -10 Q2 -30 22 -31 Q22 -12 0 -10z" fill="#3E8E7E"/><path d="M2 -12 L17 -26" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><path d="M-52 14 Q-50 -3 -34 -4 Q-34 13 -52 14z M52 14 Q50 -3 34 -4 Q34 13 52 14z" fill="#8CCBB0"/><path d="M-50 12 L-38 0 M50 12 L38 0" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></g>',
};
export function bVidrieras(w, b, resuelto, marcar) {
  const frente = (l, i) => { const c = TONOS[[0, 2, 1][i]], id = 'vd' + i; return `<svg viewBox="0 0 220 214" aria-hidden="true"><defs><clipPath id="${id}"><rect x="24" y="72" width="172" height="104" rx="4"/></clipPath></defs>
    <rect x="10" y="22" width="200" height="184" rx="12" fill="#F3EEFB"/><rect x="10" y="22" width="200" height="30" rx="12" fill="${c}"/><rect x="10" y="38" width="200" height="14" fill="${c}"/><text x="110" y="43" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">${esc(l.nombre)}</text>
    <rect x="24" y="72" width="172" height="104" rx="4" fill="#fff"/><g clip-path="url(#${id})"><rect x="24" y="152" width="172" height="24" fill="#E2C7A0"/><g transform="${l.tipo === 'costos' ? 'translate(110 103) scale(1.36)' : 'translate(110 120) scale(1.08)'}">${PROD[l.tipo]}</g>
      <g class="vd-pers"><rect x="24" y="72" width="172" height="104" fill="#8F89B5"/>${Array.from({ length: 9 }, (_, k) => `<path d="M24 ${83 + k * 11} h172" stroke="#7A749F" stroke-width="2"/>`).join('')}<text x="110" y="129" text-anchor="middle" class="vd-ayuda">Tocá para abrir</text></g></g>
    <path d="M14 52 h192 v14 ${Array.from({ length: 8 }, () => 'a12 10 0 0 1 -24 0').join(' ')} z" fill="${c}"/>${[1, 3, 5, 7].map(k => `<path d="M${14 + k * 24} 52 h24 v14 a12 10 0 0 1 -24 0z" fill="#fff"/>`).join('')}
    <rect x="24" y="72" width="172" height="104" rx="4" fill="none" stroke="${c}" stroke-width="3"/><rect x="18" y="182" width="184" height="24" rx="5" fill="${c}" opacity=".22"/></svg>`; };
  w.innerHTML = caja('vidrieras', '🏪 Abrí los tres locales', b, resuelto, `<div class="vd-grid">${b.locales.map((l, i) => `<div class="vd-l ${resuelto ? 'abierto' : ''}"><button type="button" class="vd-v" aria-label="Abrir ${esc(l.nombre)}">${frente(l, i)}</button><div class="vd-t"><h4>${esc(l.estrategia)}</h4><p>${md(l.texto)}</p><p><b>A quién le vende:</b> ${md(l.publico)}</p><p><b>Por qué la eligen:</b> ${md(l.motivo)}</p><p><b>Qué riesgo corre:</b> ${md(l.riesgo)}</p></div></div>`).join('')}</div>`);
  const r = w.firstElementChild;
  r.querySelectorAll('.vd-v').forEach(x => x.onclick = () => { x.parentElement.classList.add('abierto'); if (r.querySelectorAll('.vd-l.abierto').length === b.locales.length) cerrar(r, marcar); });
  return true;
}

/* ------------------------------------------------------------------ encastre */
// La estrategia de cada local solo encaja con la estructura y la cultura que la sostienen.
export function bEncastre(w, b, resuelto, marcar) {
  w.innerHTML = caja('encastre', '🧩 Hacé que encajen', b, resuelto, `<div class="en-est">${b.rondas.map(q => `<span class="en-e">${esc(q.nombre)}</span>`).join('')}</div><div class="en-z"></div>`);
  const r = w.firstElementChild, z = r.querySelector('.en-z'); let n = 0;
  const estado = () => r.querySelectorAll('.en-e').forEach((e, k) => { e.classList.toggle('on', k === n); e.classList.toggle('hecho', k < n); });
  const fin = () => { n = b.rondas.length; estado(); z.innerHTML = `<div class="fb ok"><b>Las tres heladerías quedaron armadas.</b> ${md(b.cierre)}</div><div class="acciones"><button type="button" class="btn chico sec">Armarlas de nuevo</button></div>`; z.querySelector('button').onclick = () => { n = 0; ver(); }; };
  const ver = () => { estado(); const q = b.rondas[n]; let e = null, c = null;
    const ops = (l, t) => mezclar(l.map((_, k) => k)).map(k => `<button type="button" class="a3-op" data-t="${t}" data-k="${k}">${md(l[k].texto)}</button>`).join('');
    z.innerHTML = `<div class="a3-entra"><div class="en-pzs"><div class="en-p en-1"><small>Estrategia</small><span>${md(q.estrategia)}</span></div><div class="en-p en-2 vacia" data-p="e"><small>Estructura</small><span>Elegí una de abajo</span></div><div class="en-p en-3 vacia" data-p="c"><small>Cultura</small><span>Elegí una de abajo</span></div></div>
      <div class="en-cols"><div><h4>¿Cómo se organiza el trabajo?</h4>${ops(b.estructuras, 'e')}</div><div><h4>¿Qué valora el equipo?</h4>${ops(b.culturas, 'c')}</div></div><div class="acciones"><button type="button" class="btn chico" id="en-cmp">Comprobar</button></div><div class="en-r" aria-live="polite"></div></div>`;
    const rr = z.querySelector('.en-r'), pz = z.querySelector('.en-pzs'), P = t => z.querySelector(`[data-p="${t}"]`);
    z.querySelectorAll('.a3-op').forEach(x => x.onclick = () => { const t = x.dataset.t, k = +x.dataset.k; if (t === 'e') e = k; else c = k;
      z.querySelectorAll(`.a3-op[data-t="${t}"]`).forEach(y => y.classList.toggle('on', y === x)); P(t).classList.remove('vacia', 'nova'); P(t).querySelector('span').innerHTML = md((t === 'e' ? b.estructuras : b.culturas)[k].texto); rr.innerHTML = ''; });
    z.querySelector('#en-cmp').onclick = () => {
      if (e === null || c === null) { rr.innerHTML = '<div class="fb aviso"><b>Falta una pieza.</b> Elegí cómo se organiza el trabajo y qué valora el equipo.</div>'; return; }
      const mal = [e !== n && 'e', c !== n && 'c'].filter(Boolean);
      if (mal.length) { mal.forEach(t => { P(t).classList.remove('nova'); void P(t).offsetWidth; P(t).classList.add('nova'); });
        rr.innerHTML = `<div class="fb aviso"><b>${mal.length === 1 ? 'Una pieza ya encaja.' : 'Estas piezas todavía no encajan.'}</b> ${md(mal[0] === 'e' ? q.pista_estructura : q.pista_cultura)}</div>`; return; }
      pz.classList.add('unidas'); z.querySelectorAll('.a3-op,#en-cmp').forEach(y => { y.disabled = true; }); z.querySelector('.en-cols').style.display = 'none'; z.querySelector('#en-cmp').parentElement.style.display = 'none';
      rr.innerHTML = `<div class="fb ok a3-entra"><b>¡Encajan!</b> ${md(q.explicacion)}</div><div class="acciones"><button type="button" class="btn chico">${n === b.rondas.length - 1 ? 'Terminar' : 'Siguiente heladería →'}</button></div>`;
      rr.querySelector('button').onclick = () => { n++; if (n < b.rondas.length) ver(); else { fin(); cerrar(r, marcar); } }; }; };
  resuelto ? fin() : ver(); return true;
}
