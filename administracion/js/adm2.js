// ACOMPAÑAMIENTO PEDAGÓGICO · recursos y actividades de Administración, clase 2
// medidores (los cinco modos de enfrentar un conflicto), naranja (posición e interés),
// acuerdo (armar un acuerdo que cubra los intereses de las dos partes), ruta (el modelo GROW),
// escalera (cuánto decide cada persona), ruido (el proceso de comunicación) y armar (ordenar una frase).
import { esc, md } from './estado.js';

// Los estilos de estas actividades viajan con el módulo: así el navegador nunca los combina con una versión vieja guardada.
const ESTILOS = `
.recurso2{margin:18px 0;padding:20px 22px;background:#fff;border-radius:var(--radio);box-shadow:var(--sombra-s);border:1px solid var(--lavanda-2)}
.recurso2 h3{margin:0 0 6px}
.recurso2 svg{display:block;width:100%;height:auto}

.recurso2 button,.interactivo.acuerdo button,.interactivo.ruta button{-webkit-tap-highlight-color:transparent}
/* medidores */
.md-tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:14px 0 18px}
.md-tab{display:flex;flex-direction:column;align-items:center;gap:4px;font:inherit;font-size:.92rem;font-weight:700;color:var(--tinta);background:#fff;border:1.5px solid var(--lavanda-2);border-radius:14px;padding:9px 6px 10px;cursor:pointer;transition:border-color .2s,box-shadow .2s,background .2s}
.md-tab svg{width:48px;height:24px}
.md-tab:hover{border-color:#B9A3DC;box-shadow:var(--sombra-s)}
.md-tab.on{border-color:var(--sf-violeta);background:var(--lavanda);color:var(--sf-violeta);box-shadow:inset 0 0 0 1px var(--sf-violeta)}
.md-tab:focus-visible,.ac-op:focus-visible,.rd-r:focus-visible{outline:3px solid var(--sf-naranja);outline-offset:2px}
.md-panel{display:grid;grid-template-columns:220px 1fr;gap:6px 26px;align-items:center}
.recurso2 .md-svg{width:220px;max-width:100%;margin:0 auto}
.md-aro{fill:none;stroke:var(--lavanda-2);stroke-width:1.5;stroke-dasharray:3 5}
.md-ca,.md-cb{transition:r .45s cubic-bezier(.3,1.3,.5,1)}
.md-rot{font-size:15px;font-weight:700;fill:var(--tinta-suave)}
.md-nom{margin:0 0 10px;font-size:1.15rem;color:var(--sf-violeta)}
.md-barra{display:grid;gap:5px;margin-bottom:10px;font-size:.88rem;font-weight:600;color:var(--tinta-suave)}
.md-b{height:10px;border-radius:999px;background:var(--lavanda);overflow:hidden}
.md-b i{display:block;height:100%;border-radius:999px;transition:width .45s ease}
.md-ba{background:linear-gradient(90deg,#8E5CC4,#5B2A86)}
.md-bb{background:linear-gradient(90deg,#F7A15C,#E0601A)}
.md-textos{grid-column:1/-1}
.md-tx{margin:4px 0 10px}
.md-ej{margin:0;padding:12px 14px;background:var(--lavanda);border-radius:12px;font-size:.95rem}
/* naranja */
.nj-botones .btn{margin:0}
.nj-botones .btn[hidden],.nj-leg[hidden]{display:none}
.nj-botones .btn.on{outline:3px solid var(--sf-naranja);outline-offset:2px}
.nj-leg{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:640px;margin:10px auto 0}
.nj-leg>div{background:var(--lavanda);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:2px}
.nj-leg b{color:var(--sf-violeta)}.nj-leg span{font-size:.92rem}
.nj-leg small{margin-top:6px;font-weight:800;color:var(--tinta-suave)}
.nj-m{height:12px;border-radius:999px;background:#fff;overflow:hidden}
.nj-m i{display:block;height:100%;border-radius:999px;background:var(--ok)}
.nj-cap{margin:10px 0 0;padding:12px 14px;background:var(--lavanda);border-radius:14px}
.nj-cap:empty{visibility:hidden}
.nj-listo .nj-leg,.nj-listo .nj-cap{animation:rtIn .4s ease}
@media (prefers-reduced-motion:reduce){.nj-listo .nj-leg,.nj-listo .nj-cap{animation:none}}
/* acuerdo */
.ac-partes{display:grid;grid-template-columns:1fr 40px 1fr;gap:12px;align-items:stretch;margin:10px 0}
.ac-parte{border-radius:16px;padding:14px 16px;background:#fff;border:2px solid var(--lavanda-2)}
.ac-p0{border-top:6px solid var(--sf-violeta)}.ac-p1{border-top:6px solid var(--sf-naranja)}
.ac-parte h4{margin:0 0 4px}
.ac-pos{margin:0 0 8px;font-size:.92rem;color:var(--tinta-suave)}
.ac-parte ul{list-style:none;margin:0;padding:0}
.ac-parte li{display:flex;gap:10px;align-items:flex-start;padding:7px 8px;border-radius:10px;margin-bottom:4px;transition:background .3s}
.ac-ic{flex:0 0 22px;height:22px;border-radius:50%;border:2.5px solid var(--lavanda-2);background:#fff;position:relative;transition:all .3s}
.ac-parte li.cubierto{background:var(--ok-fondo)}
.ac-parte li.cubierto .ac-ic{background:var(--ok);border-color:var(--ok)}
.ac-parte li.cubierto .ac-ic::after{content:"";position:absolute;left:6px;top:2px;width:5px;height:10px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(45deg)}
.ac-parte li.roto{background:var(--aviso-fondo)}
.ac-parte li.roto .ac-ic{border-color:var(--aviso);background:var(--aviso-fondo)}
.ac-parte li.roto .ac-ic::after{content:"!";position:absolute;inset:0;display:grid;place-items:center;font-weight:900;color:var(--aviso);font-size:13px}
.ac-centro{display:grid;place-items:center}.ac-centro svg{width:36px;height:36px}
.ac-grupo{margin:16px 0 0}
.ac-grupo h4{margin:0 0 8px;font-size:1rem}.ac-grupo h4 small{font-weight:600;font-size:.82rem;color:var(--tinta-suave);margin-left:6px}
.ac-ops{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.ac-op{display:flex;gap:11px;align-items:flex-start;text-align:left;font:inherit;font-size:.95rem;line-height:1.4;color:var(--tinta);background:#fff;border:1.5px solid var(--lavanda-2);border-radius:14px;padding:13px 14px;cursor:pointer;transition:border-color .2s,box-shadow .2s,background .2s}
.ac-op:hover{border-color:#B9A3DC;box-shadow:var(--sombra-s)}
.ac-op.on{border-color:var(--sf-violeta);background:var(--lavanda);box-shadow:inset 0 0 0 1px var(--sf-violeta)}
.ac-marca{flex:0 0 20px;height:20px;margin-top:1px;border:2px solid #B9AEDC;border-radius:6px;background:#fff;position:relative;transition:background .2s,border-color .2s}
.ac-op.una .ac-marca{border-radius:50%}
.ac-op.on .ac-marca{background:var(--sf-violeta);border-color:var(--sf-violeta)}
.ac-op.on .ac-marca::after{content:"";position:absolute;left:5px;top:1px;width:4px;height:9px;border:solid #fff;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}
.ac-op.una.on .ac-marca::after{left:4px;top:4px;width:8px;height:8px;border:0;border-radius:50%;background:#fff}
.ac-mesa{background:var(--fondo);border-radius:14px;padding:12px 16px;border:1.5px solid var(--lavanda-2);margin-top:16px}
.ac-mesa h4{margin:0 0 6px}.ac-lista{margin:0;padding-left:20px}.ac-vacio{list-style:none;margin-left:-20px;color:var(--tinta-suave)}
/* ruta */
.rt-svg{display:block;width:100%;max-width:680px;height:auto;margin:6px auto}
.rt-svg.movil{max-width:300px}
.rt-par circle{fill:#fff;stroke:#CFC6E8;stroke-width:4;transition:fill .3s,stroke .3s}
.rt-par text{font-weight:800;font-size:20px;fill:#9C93BD;transition:fill .3s}
.rt-par .rt-nom{font-size:15px;font-weight:700;fill:var(--tinta-suave);paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round}
.interactivo.resuelto .rt-par .rt-nom{stroke:var(--ok-fondo)}
.rt-par.visto circle{stroke:var(--sf-magenta)}.rt-par.visto text{fill:var(--sf-violeta)}
.rt-par.on circle{fill:var(--sf-violeta);stroke:#fff}.rt-par.on text:not(.rt-nom){fill:#fff}
.rt-tarjeta{background:var(--lavanda);border-radius:16px;padding:14px 16px}
.rt-cab{display:flex;gap:14px;align-items:flex-start}
.rt-letra{flex:0 0 46px;height:46px;border-radius:14px;background:var(--sf-violeta);color:#fff;font-weight:800;font-size:1.4rem;display:grid;place-items:center}
.rt-cab h4{margin:0 0 4px}.rt-cab h4 small{font-weight:600;color:var(--tinta-suave)}.rt-cab p{margin:0}
.rt-ej{margin-top:10px;padding:10px 12px;background:#fff;border-radius:12px}
.ruta .acciones .btn:disabled{opacity:.4;cursor:default}
@keyframes rtIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
/* escalera */
.recurso2 .es-svg{max-width:680px;margin:14px auto 6px;overflow:visible}
.recurso2 .es-svg.movil{max-width:340px}
.es-p{cursor:pointer;outline:none}
.es-cuerpo{opacity:.5;transition:opacity .25s,transform .55s cubic-bezier(.3,1.1,.5,1) var(--d);transform-box:fill-box;transform-origin:bottom}
.es-p.hz .es-cuerpo{transform-origin:left;opacity:.72}
.escalera:not(.visible) .es-cuerpo{transform:scaleY(0)}
.escalera:not(.visible) .es-p.hz .es-cuerpo{transform:scaleX(0)}
.es-p:hover .es-cuerpo{opacity:.8}
.es-p.on .es-cuerpo{opacity:1;filter:drop-shadow(0 6px 8px rgba(27,26,74,.25))}
.es-p:focus-visible .es-cuerpo{filter:drop-shadow(0 0 3px #1B1A4A)}
.es-n{font-size:14px;font-weight:800}
.es-nom{font-size:14px;font-weight:600;fill:var(--tinta-suave)}
.es-p.on .es-nom{font-weight:800;fill:var(--tinta)}
.es-nm{font-size:16px;font-weight:700}
.es-r{font-size:14px;font-weight:700}
.es-tarjeta{margin-top:14px;background:var(--fondo);border-left:5px solid;border-radius:12px;padding:14px 18px}
.es-tarjeta h4{display:flex;align-items:center;gap:10px;margin:0 0 8px;font-size:1.08rem}
.es-num{flex:0 0 28px;height:28px;border-radius:50%;color:#fff;font-size:.95rem;display:grid;place-items:center}
.es-tarjeta p{margin:4px 0}
/* ruido */
.rd-ruidos{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 18px}
.rd-r{display:inline-flex;align-items:center;gap:8px;font:inherit;font-size:.93rem;font-weight:700;color:var(--tinta);background:#fff;border:1.5px solid var(--lavanda-2);border-radius:12px;padding:9px 14px 9px 11px;cursor:pointer;transition:border-color .2s,box-shadow .2s,background .2s,color .2s}
.rd-r i{display:grid}.rd-r svg{width:22px;height:22px;color:#9C93BD}
.rd-r:disabled{opacity:.45;cursor:not-allowed}
.rd-r:not(:disabled):hover{border-color:#B9A3DC;box-shadow:var(--sombra-s)}
.rd-r .rd-on,.rd-r.on .rd-off{display:none}.rd-r.on .rd-on{display:grid}
.rd-r.on{background:var(--mal-fondo);border-color:var(--mal);color:#9A2B2B}.rd-r.on svg{color:var(--mal)}
.recurso2 .rd-svg{max-width:700px;margin:0 auto 14px}
.recurso2 .rd-svg.movil{max-width:320px}
.rd-carta{fill:#fff;stroke:var(--lavanda-2);stroke-width:1.5;filter:drop-shadow(0 4px 8px rgba(75,79,163,.14))}
.rd-t1{font-size:11.5px;font-weight:800;letter-spacing:.08em;fill:var(--sf-magenta)}
.rd-t2{font-size:18px;font-weight:800;fill:var(--tinta)}
.rd-t3{font-size:13px;font-weight:500;fill:var(--tinta-suave)}
.rd-t4{font-size:13.5px;font-weight:600;fill:var(--tinta-suave)}
.rd-t5{font-size:13.5px;font-weight:800;fill:#2B6B5E}
.rd-tubo{fill:var(--lavanda);stroke:var(--lavanda-2);stroke-width:1.5;transition:fill .3s,stroke .3s}
.rd-guia{fill:none;stroke:#CFC6E8;stroke-width:2.5;stroke-dasharray:1 8;stroke-linecap:round}
.con-ruido .rd-guia{opacity:0}.con-ruido .rd-tubo{fill:var(--mal-fondo);stroke:#E9B9B9}
.rd-zz path{fill:none;stroke:#D98A8A;stroke-width:4;stroke-linecap:round}
.rd-zz,.rd-chapa{opacity:0;transition:opacity .3s}
.con-ruido .rd-zz,.con-ruido .rd-chapa{opacity:1}
.con-ruido .rd-zz path{transform-box:fill-box;transform-origin:center;animation:rdOnda 1.3s ease-in-out calc(var(--k)*-.17s) infinite}
@keyframes rdOnda{50%{transform:scale(.55)}}
.rd-chapa rect{fill:var(--mal)}.rd-chapa text{font-size:13px;font-weight:700;fill:#fff}
.rd-msj{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.rd-b{display:flex;flex-direction:column;gap:4px;padding:12px 15px;border-radius:14px;background:var(--lavanda);font-size:.96rem}
.rd-b b{font-size:.84rem;color:var(--sf-violeta)}
.rd-rec{background:var(--ok-fondo);transition:background .3s}.rd-rec b{color:#17694A}
.rd-rec.distinto{background:var(--aviso-fondo)}.rd-rec.distinto b{color:#8A5200}
.rd-exp{margin:12px 0 0;min-height:1.5em}
/* armar */
.ar-linea{min-height:64px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px;border-radius:14px;background:var(--fondo);border:2px dashed var(--lavanda-2);margin:10px 0;transition:border-color .3s,background .3s}
.ar-linea.ok{border-style:solid;border-color:var(--ok);background:var(--ok-fondo)}
.ar-vacio{color:var(--tinta-suave);font-size:.92rem}
.ar-banco{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}
.ar-ch{font:inherit;font-weight:700;border:0;border-radius:12px;padding:9px 13px;background:#fff;box-shadow:0 2px 0 var(--lavanda-2),var(--sombra-s);color:var(--tinta);cursor:pointer;transition:transform .15s}
.ar-ch:hover{transform:translateY(-2px)}
.ar-ch.puesta{background:var(--sf-violeta);color:#fff;box-shadow:none}
.ar-linea.ok .ar-ch.puesta{background:var(--ok)}
@media (max-width:720px){
  .recurso2{padding:16px 14px}
  .md-tabs{grid-template-columns:1fr 1fr}.md-tab:last-child{grid-column:1/-1}
  .md-panel{grid-template-columns:1fr}.recurso2 .md-svg{width:190px}
  .nj-leg{gap:8px}.nj-leg>div{padding:8px 10px}
  .ac-partes,.ac-ops,.rd-msj{grid-template-columns:1fr}
  .ac-centro{display:none}
  .md-rot{font-size:20px}
  .rt-par .rt-nom{font-size:18px}
  .es-r{font-size:17px}.es-nm{font-size:17px}
  .rd-t1{font-size:13px}.rd-t3{font-size:15px}.rd-t4,.rd-t5{font-size:15.5px}
}
@media (prefers-reduced-motion:reduce){
  .md-ca,.md-cb,.md-b i,.es-cuerpo{transition:none!important}
  .escalera .es-cuerpo{transform:none!important}
  .con-ruido .rd-zz path{animation:none}
}
`;
if (!document.getElementById('estilos-adm2')) { const e = document.createElement('style'); e.id = 'estilos-adm2'; e.textContent = ESTILOS; document.head.appendChild(e); }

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
// cuánto se ocupa de cada parte, y dos barras con el mismo dato. Los botones llevan el mismo dibujo en chico.
export function bMedidores(w, b) {
  const [ea, eb] = b.ejes;
  const mini = it => `<svg viewBox="0 0 48 24" aria-hidden="true"><circle cx="13" cy="12" r="${3 + it.a * .075}" fill="#5B2A86"/><circle cx="35" cy="12" r="${3 + it.b * .075}" fill="#F0731E"/></svg>`;
  w.innerHTML = recurso('medidores', b, `<div class="md-tabs">${b.items.map((it, i) => `<button type="button" class="md-tab" data-i="${i}">${mini(it)}<span>${esc(it.nombre)}</span></button>`).join('')}</div>
    <div class="md-panel">
      <svg class="md-svg" viewBox="10 28 300 172" aria-hidden="true">
        <defs><radialGradient id="mdA" cx=".35" cy=".3"><stop offset="0" stop-color="#8E5CC4"/><stop offset="1" stop-color="#5B2A86"/></radialGradient>
        <radialGradient id="mdB" cx=".35" cy=".3"><stop offset="0" stop-color="#F7A15C"/><stop offset="1" stop-color="#E0601A"/></radialGradient></defs>
        <circle cx="85" cy="100" r="66" class="md-aro"/><circle cx="235" cy="100" r="66" class="md-aro"/>
        <circle class="md-ca" cx="85" cy="100" r="20" fill="url(#mdA)"/><circle class="md-cb" cx="235" cy="100" r="20" fill="url(#mdB)"/>
        <text x="85" y="190" text-anchor="middle" class="md-rot">Yo</text><text x="235" y="190" text-anchor="middle" class="md-rot">La otra persona</text>
      </svg>
      <div class="md-datos" aria-live="polite"><h4 class="md-nom"></h4>
        <div class="md-barra"><span>${esc(ea)}</span><div class="md-b"><i class="md-ba"></i></div></div>
        <div class="md-barra"><span>${esc(eb)}</span><div class="md-b"><i class="md-bb"></i></div></div></div>
      <div class="md-textos"><p class="md-tx"></p><p class="md-ej"></p></div>
    </div>`);
  const r = w.firstElementChild, ca = r.querySelector('.md-ca'), cb = r.querySelector('.md-cb');
  const ver = i => {
    const it = b.items[i];
    r.querySelectorAll('.md-tab').forEach((t, k) => { t.classList.toggle('on', k === i); t.setAttribute('aria-pressed', k === i); });
    ca.setAttribute('r', 12 + it.a * 0.52); cb.setAttribute('r', 12 + it.b * 0.52);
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
// El ejemplo de la naranja. Al principio se ve solo la naranja. Según lo que se elige, un cuchillo la parte
// al medio, o se pela y se exprime: la cáscara queda para una hermana y el jugo para la otra.
// Lo que se ve y lo que no se define acá, y no en la hoja de estilos.
export function bNaranja(w, b) {
  segunPantalla(w, () => {
    const D = esMovil() ? 85 : 160, L = 320 - D, R = 320 + D, CY = 150;
    const gajos = (cx, s) => [30, 60, 90, 120, 150].map(a => { const t = a * Math.PI / 180; return `M${cx} ${CY} L${(cx + s * 48 * Math.sin(t)).toFixed(1)} ${(CY - 48 * Math.cos(t)).toFixed(1)}`; }).join(' ');
    const media = (cls, s) => `<g class="${cls}"><path d="M320 88 a62 62 0 0 ${s > 0 ? 1 : 0} 0 124z" fill="url(#njP)"/><path d="M${320 + s * 3} 96 a54 54 0 0 ${s > 0 ? 1 : 0} 0 108z" fill="#FFF3DC"/><path d="M${320 + s * 5} 101 a49 49 0 0 ${s > 0 ? 1 : 0} 0 98z" fill="url(#njI)"/><path d="${gajos(320 + s * 5, s)}" stroke="#FFF3DC" stroke-width="2.5" stroke-linecap="round"/></g>`;
    // cáscara en espiral: tramos de atrás (parte clara) y de adelante (parte naranja)
    const vueltas = [0, 1, 2, 3].map(k => ({ y: 88 + k * 32, r: 40 - k * 3 }));
    const atras = vueltas.slice(0, 3).map((v, k) => `<path class="nj-tr" data-o="${k * 2 + 1}" pathLength="1" d="M${R + v.r} ${v.y + 6} Q ${R + 4} ${v.y + 2} ${R - vueltas[k + 1].r} ${vueltas[k + 1].y}" stroke="#FFD9A0"/>`).join('');
    const adelante = vueltas.map((v, k) => `<path class="nj-tr" data-o="${k * 2}" pathLength="1" d="M${R - v.r} ${v.y} Q ${R - 2} ${v.y + 34} ${R + v.r} ${v.y + 6}" stroke="url(#njC)"/>`).join('');
    w.innerHTML = recurso('naranja', b, `<div class="nj-botones" style="display:flex;flex-wrap:wrap;gap:10px;margin:10px 0 18px"><button type="button" class="btn chico" data-m="mitad" aria-pressed="false">${esc(b.boton_mitad)}</button><button type="button" class="btn chico" data-m="interes" aria-pressed="false">${esc(b.boton_interes)}</button><button type="button" class="btn chico sec" data-m="inicio" hidden>Volver a empezar</button></div>
      <svg class="nj-svg" viewBox="${320 - D * 2} 56 ${D * 4} 170" role="img" aria-label="${esc(b.alt)}" style="display:block;width:100%;max-width:640px;margin:0 auto;overflow:hidden">
        <defs>
          <radialGradient id="njP" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#FFB25C"/><stop offset=".7" stop-color="#F0731E"/><stop offset="1" stop-color="#D2560E"/></radialGradient>
          <radialGradient id="njI" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#FFD98A"/><stop offset="1" stop-color="#FFAE3D"/></radialGradient>
          <linearGradient id="njJ" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#FFC15E"/><stop offset="1" stop-color="#F0731E"/></linearGradient>
          <linearGradient id="njC" gradientUnits="userSpaceOnUse" x1="${R - 42}" x2="${R + 42}" y1="0" y2="0"><stop offset="0" stop-color="#D2560E"/><stop offset=".45" stop-color="#FF9440"/><stop offset="1" stop-color="#E0601A"/></linearGradient>
          <linearGradient id="njH" x1="0" x2="1"><stop offset="0" stop-color="#F4F2FB"/><stop offset="1" stop-color="#B9B4D3"/></linearGradient>
          <clipPath id="njK"><path d="M${L - 33} 104 h66 l-7 100 q-1 6 -7 6 h-38 q-6 0 -7 -6z"/></clipPath>
        </defs>
        <g class="nj-vaso"><rect class="nj-jugo" x="${L - 40}" width="80" height="110" fill="url(#njJ)" clip-path="url(#njK)"/><path d="M${L - 36} 100 h72 l-7.5 104 q-1 9 -10 9 h-37 q-9 0 -10 -9z" fill="#CFC8EA" fill-opacity=".18" stroke="#A79DCF" stroke-width="3" stroke-linejoin="round"/><path d="M${L - 24} 114 l5 78" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/></g>
        <g fill="none" stroke-width="15" stroke-linecap="butt" class="nj-casc">${atras}${adelante}</g>
        <g class="nj-pelada"><circle cx="320" cy="${CY}" r="55" fill="url(#njI)" stroke="#FFF3DC" stroke-width="5"/><path d="M320 97 q-34 53 0 106 M320 97 q34 53 0 106 M320 97 v106 M320 97 q-68 53 0 106 M320 97 q68 53 0 106" fill="none" stroke="#FFF3DC" stroke-width="2.5"/></g>
        <g class="nj-entera"><circle cx="320" cy="${CY}" r="62" fill="url(#njP)"/><ellipse cx="298" cy="126" rx="16" ry="9" fill="#fff" opacity=".35"/><path d="M320 90 q1 -10 8 -16" stroke="#2F7365" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M327 76 q18 -16 34 -4 q-14 14 -34 4z" fill="#3E8E7E"/></g>
        ${media('nj-izq', -1)}${media('nj-der', 1)}
        <g class="nj-cuch"><path d="M313 -96 h14 v118 q0 12 -14 20z" fill="url(#njH)" stroke="#8F89B5" stroke-width="1.5"/><rect x="311" y="-160" width="18" height="66" rx="7" fill="#5B2A86"/></g>
      </svg>
      <div class="nj-leg" hidden></div>
      <p class="nj-cap" aria-live="polite"></p>`);
    const r = w.firstElementChild, q = c => r.querySelector(c), leg = q('.nj-leg'), cap = q('.nj-cap');
    const tr = [...r.querySelectorAll('.nj-tr')];
    let anim;
    const ver = (c, o, t) => { const e = q(c); e.style.display = o > 0 ? '' : 'none'; e.setAttribute('opacity', o); if (t !== undefined) e.setAttribute('transform', t); };
    const f = (t, a, z) => { const k = Math.max(0, Math.min(1, (t - a) / (z - a))); return k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
    // Dibuja la escena en el momento t (de 0 a 1)
    const cuadro = (m, t) => {
      const mit = m === 'mitad', int = m === 'interes';
      const corte = mit && t >= .4, abre = f(t, .45, 1), pela = int ? f(t, .02, .5) : 0, va = f(t, .42, .68), jugo = f(t, .6, 1);
      ver('.nj-entera', corte ? 0 : 1 - pela);
      ver('.nj-izq', corte ? 1 : 0, `translate(${-(D - 28) * abre} 0)`); ver('.nj-der', corte ? 1 : 0, `translate(${(D - 28) * abre} 0)`);
      ver('.nj-cuch', mit && t < .75 ? 1 - f(t, .5, .75) : 0, `translate(0 ${-10 + 180 * f(t, 0, .4)})`);
      const e = (1 - .45 * va) * (1 - jugo);
      ver('.nj-pelada', int && e > .02 && pela > 0 ? 1 : 0, `translate(${320 - D * va} ${CY - 62 * va}) scale(${e}) translate(-320 ${-CY})`);
      ver('.nj-vaso', int ? f(t, .3, .5) : 0); q('.nj-jugo').setAttribute('y', 212 - 84 * jugo);
      ver('.nj-casc', int ? 1 : 0);
      tr.forEach(p => { const k = Math.max(0, Math.min(1, pela * 7 - +p.dataset.o)); p.style.strokeDasharray = '1 2'; p.style.strokeDashoffset = 1 - k; p.style.display = k ? '' : 'none'; });
    };
    const tarjeta = (n, t, v) => `<div><b>${esc(n)}</b><span>${esc(t)}</span><small>Consigue lo que necesita: ${v} %</small><div class="nj-m"><i style="width:${v}%"></i></div></div>`;
    const contar = m => {
      const mit = m === 'mitad', v = mit ? 50 : 100;
      leg.innerHTML = tarjeta(b.persona_a, mit ? b.recibe_mitad : b.quiere_a, v) + tarjeta(b.persona_b, mit ? b.recibe_mitad : b.quiere_b, v);
      leg.hidden = false; cap.innerHTML = md(mit ? b.texto_mitad : b.texto_interes); r.classList.add('nj-listo');
    };
    const elegir = m => {
      cancelAnimationFrame(anim);
      leg.hidden = true; r.classList.remove('nj-listo');
      r.querySelectorAll('.nj-botones .btn').forEach(x => { const on = x.dataset.m === m && m !== 'inicio'; x.classList.toggle('on', on); if (x.dataset.m !== 'inicio') x.setAttribute('aria-pressed', on); });
      q('[data-m="inicio"]').hidden = m === 'inicio';
      cap.innerHTML = m === 'inicio' ? md(b.texto_inicio) : '';
      if (m === 'inicio') { cuadro(m, 0); return; }
      if (quieto()) { cuadro(m, 1); contar(m); return; }
      const t0 = performance.now(), dur = m === 'mitad' ? 1500 : 2600;
      const paso = now => { const t = Math.max(0, Math.min(1, (now - t0) / dur)); cuadro(m, t); if (t < 1) anim = requestAnimationFrame(paso); else contar(m); };
      anim = requestAnimationFrame(paso);
    };
    r.querySelectorAll('.nj-botones .btn').forEach(x => x.onclick = () => elegir(x.dataset.m));
    elegir('inicio');
  });
  return false;
}

/* ------------------------------------------------------------------ acuerdo */
// Dos partes con sus intereses. Cada opción cubre algunos intereses y puede dejar otros sin cubrir.
// Las opciones de un mismo grupo (por ejemplo, la forma de pago) se excluyen entre sí.
export function bAcuerdo(w, b, resuelto, marcar) {
  const todos = b.partes.flatMap(p => p.intereses.map(x => x.id));
  const parte = (p, k) => `<div class="ac-parte ac-p${k}"><h4>${esc(p.nombre)}</h4><p class="ac-pos"><b>Pide:</b> ${md(p.posicion)}</p><ul>${p.intereses.map(x => `<li data-id="${x.id}"><span class="ac-ic" aria-hidden="true"></span><span>${md(x.texto)}</span></li>`).join('')}</ul></div>`;
  const op = o => `<button type="button" class="ac-op ${o.grupo ? 'una' : ''}" data-id="${o.id}" aria-pressed="false"><i class="ac-marca" aria-hidden="true"></i><span>${md(o.texto)}</span></button>`;
  w.innerHTML = caja('acuerdo', '🤝 Armá el acuerdo', b, resuelto, `<div class="ac-partes">${parte(b.partes[0], 0)}<div class="ac-centro" aria-hidden="true"><svg viewBox="0 0 40 40" width="36" height="36"><circle cx="20" cy="20" r="19" fill="#EFEAFB"/><path d="M11 16h16m-4-4 4 4-4 4" stroke="#5B2A86" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M29 25H13m4-4-4 4 4 4" stroke="#F0731E" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>${parte(b.partes[1], 1)}</div>
    ${Object.entries(b.grupos || {}).map(([g, n]) => `<div class="ac-grupo"><h4>${esc(n)} <small>Elegí una sola</small></h4><div class="ac-ops">${b.opciones.filter(o => o.grupo === g).map(op).join('')}</div></div>`).join('')}
    <div class="ac-grupo"><h4>Otras propuestas <small>Podés sumar más de una</small></h4><div class="ac-ops">${b.opciones.filter(o => !o.grupo).map(op).join('')}</div></div>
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
// Las paradas del dibujo no se tocan: se avanza en orden, con los botones de abajo.
// En el celular el camino baja en zigzag, para que se lea bien.
export function bRuta(w, b, resuelto, marcar) {
  const vistos = new Set(resuelto ? b.paradas.map((_, i) => i) : []);
  let actual = 0;
  segunPantalla(w, () => {
    const mov = esMovil();
    const P = mov ? 'M150 36 C 270 80, 270 150, 150 185 S 30 290, 150 330 S 270 430, 150 480' : 'M44 150 C 120 60, 200 60, 250 120 S 380 200, 430 130 S 560 60, 606 120';
    const vb = mov ? '0 0 300 520' : '0 30 650 205';
    const ts = [0, 0.33, 0.66, 1];
    const rot = mov ? [[-42, 7, 'end'], [42, 7, 'start'], [-42, 7, 'end'], [42, 7, 'start']] : [[0, 54, 'middle'], [0, -42, 'middle'], [0, 54, 'middle'], [0, -42, 'middle']];
    w.innerHTML = caja('ruta', '🧭 Recorré las etapas', b, vistos.size === b.paradas.length, `<svg class="rt-svg ${mov ? 'movil' : ''}" viewBox="${vb}" role="img" aria-label="${esc(b.alt || '')}">
        <defs><linearGradient id="rtG" x1="0" x2="${mov ? 0 : 1}" y2="${mov ? 1 : 0}"><stop offset="0" stop-color="#4B4FA3"/><stop offset=".5" stop-color="#B83A7A"/><stop offset="1" stop-color="#F0731E"/></linearGradient></defs>
        <path d="${P}" fill="none" stroke="#E2DAF6" stroke-width="26" stroke-linecap="round"/>
        <path class="rt-hecho" d="${P}" fill="none" stroke="url(#rtG)" stroke-width="26" stroke-linecap="round"/>
        <path d="${P}" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="10 12" stroke-linecap="round"/>
        <g class="rt-paradas"></g>
        <circle class="rt-marca" r="31" fill="none" stroke="#F0731E" stroke-width="4.5"/>
      </svg>
      <div class="rt-tarjeta" aria-live="polite"></div>
      <div class="acciones"><button class="btn chico sec" type="button" id="rt-ant">← Etapa anterior</button><button class="btn chico" type="button" id="rt-sig">Siguiente etapa →</button></div>`);
    const r = w.firstElementChild, svg = r.querySelector('svg'), base = svg.querySelector('.rt-hecho');
    const largo = base.getTotalLength(); base.style.strokeDasharray = largo; base.style.strokeDashoffset = largo;
    const pts = ts.map(t => base.getPointAtLength(t * largo));
    svg.querySelector('.rt-paradas').innerHTML = b.paradas.map((p, i) => `<g class="rt-par" data-i="${i}"><circle cx="${pts[i].x}" cy="${pts[i].y}" r="24"/><text x="${pts[i].x}" y="${pts[i].y + 7}" text-anchor="middle">${esc(p.letra)}</text><text class="rt-nom" x="${pts[i].x + rot[i][0]}" y="${pts[i].y + rot[i][1]}" text-anchor="${rot[i][2]}">${esc(p.nombre)}</text></g>`).join('');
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
const TONOS = [['#6B70C9', '#4B4FA3'], ['#8D5BBE', '#5B2A86'], ['#CF5A95', '#A32C67'], ['#F2456F', '#C9103F'], ['#F78B45', '#D9580A']];
export function bEscalera(w, b) {
  let elegido = 0;
  segunPantalla(w, () => {
    const n = b.peldanos.length, mov = esMovil();
    const defs = TONOS.map(([c1, c2], i) => `<linearGradient id="esT${i}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`).join('');
    const g = (i, cls) => `<g class="es-p ${cls}" data-i="${i}" tabindex="0" role="button" aria-label="Peldaño ${i + 1}: ${esc(b.peldanos[i].nombre)}" style="--d:${i * 0.1}s">`;
    const num = (x, y, i) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="es-n" fill="${TONOS[i % 5][1]}">${i + 1}</text>`;
    let svg;
    if (!mov) {
      const base = 234, paso = 128;
      svg = `<svg class="es-svg" viewBox="0 0 680 306" role="group" aria-label="${esc(b.alt || '')}"><defs>${defs}<linearGradient id="esE" gradientUnits="userSpaceOnUse" x1="24" x2="656" y1="0" y2="0"><stop offset="0" stop-color="#4B4FA3"/><stop offset=".5" stop-color="#B83A7A"/><stop offset="1" stop-color="#F0731E"/></linearGradient></defs>
        ${b.peldanos.map((p, i) => { const h = 46 + i * 33, x = 24 + i * paso, y = base - h, l = partir(p.nombre); return `${g(i, '')}<rect class="es-zona" x="${x}" y="${y - 44}" width="120" height="${h + 44}" fill="transparent"/><g class="es-cuerpo"><path d="M${x} ${base} V${y + 14} q0 -14 14 -14 h92 q14 0 14 14 V${base} z" fill="url(#esT${i % 5})"/><path d="M${x + 14} ${y + 1.5} h92" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>${num(x + 60, y + 24, i)}</g>${l.map((t, k) => `<text x="${x + 60}" y="${y - 12 - (l.length - 1 - k) * 16}" text-anchor="middle" class="es-nom">${esc(t)}</text>`).join('')}</g>`; }).join('')}
        <path d="M26 254 H644" stroke="url(#esE)" stroke-width="5" stroke-linecap="round"/><path d="M642 245 L656 254 L642 263 z" fill="#F0731E" stroke="#F0731E" stroke-width="3" stroke-linejoin="round"/>
        <text x="24" y="292" class="es-r" fill="#4B4FA3">${esc(b.rotulo_abajo)}</text><text x="656" y="292" text-anchor="end" class="es-r" fill="#B94A08">${esc(b.rotulo_arriba)}</text></svg>`;
    } else {
      const alto = 48, sep = 56, top = 34;
      svg = `<svg class="es-svg movil" viewBox="0 0 320 ${top + n * sep + 26}" role="group" aria-label="${esc(b.alt || '')}"><defs>${defs}</defs>
        <text x="8" y="16" class="es-r" fill="#B94A08">▲ ${esc(b.rotulo_arriba)}</text>
        ${b.peldanos.map((_, k) => { const i = n - 1 - k, y = top + k * sep; return `${g(i, 'hz')}<g class="es-cuerpo"><rect x="8" y="${y}" width="${200 + i * 26}" height="${alto}" rx="14" fill="url(#esT${i % 5})"/>${num(34, y + 24, i)}<text x="56" y="${y + 29}" class="es-nm" fill="#fff">${esc(b.peldanos[i].nombre)}</text></g></g>`; }).join('')}
        <text x="8" y="${top + n * sep + 16}" class="es-r" fill="#4B4FA3">▼ ${esc(b.rotulo_abajo)}</text></svg>`;
    }
    w.innerHTML = recurso('escalera', b, `${svg}<div class="es-tarjeta" aria-live="polite"></div>`);
    const r = w.firstElementChild, tj = r.querySelector('.es-tarjeta');
    const ver = i => { elegido = i; const p = b.peldanos[i], c = TONOS[i % 5][1]; r.querySelectorAll('.es-p').forEach(x => { x.classList.toggle('on', +x.dataset.i === i); x.setAttribute('aria-pressed', +x.dataset.i === i); });
      tj.style.borderLeftColor = c;
      tj.innerHTML = `<h4><span class="es-num" style="background:${c}">${i + 1}</span>"${esc(p.nombre)}"</h4><p><b>Quién decide:</b> ${md(p.decide)}</p><p><b>${esc(b.rotulo_ejemplo || 'Ejemplo')}:</b> ${md(p.ejemplo)}</p>`; };
    r.querySelectorAll('.es-p').forEach(x => { x.onclick = () => ver(+x.dataset.i); x.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ver(+x.dataset.i); } }; });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { r.classList.add('visible'); io.disconnect(); } }), { threshold: .2 });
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
  let activo = null, enviado = false; // los ruidos se habilitan cuando llega el primer mensaje
  segunPantalla(w, () => {
    const mov = esMovil();
    // Íconos de quien envía (micrófono) y de quien recibe (auriculares), dibujados alrededor del punto 0 0
    const MIC = '<rect x="-5" y="-14" width="10" height="17" rx="5" fill="#fff"/><path d="M-9 -3 a9 9 0 0 0 18 0 M0 6 v6 M-5 12 h10" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>';
    const AUR = '<path d="M-12 4 v-3 a12 12 0 0 1 24 0 v3" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><rect x="-14" y="1" width="7" height="12" rx="3.5" fill="#fff"/><rect x="7" y="1" width="7" height="12" rx="3.5" fill="#fff"/>';
    const caja2 = (x, y, id, ic, t1, t2, t3) => mov
      ? `<g><rect class="rd-carta" x="${x}" y="${y}" width="206" height="92" rx="18"/><circle cx="${x + 42}" cy="${y + 46}" r="26" fill="url(#${id})"/><g transform="translate(${x + 42} ${y + 46})">${ic}</g><text x="${x + 82}" y="${y + 32}" class="rd-t1">${t1}</text><text x="${x + 82}" y="${y + 53}" class="rd-t2">${esc(t2)}</text><text x="${x + 82}" y="${y + 72}" class="rd-t3">${t3}</text></g>`
      : `<g><rect class="rd-carta" x="${x}" y="${y}" width="170" height="146" rx="20"/><circle cx="${x + 85}" cy="${y + 42}" r="28" fill="url(#${id})"/><g transform="translate(${x + 85} ${y + 42})">${ic}</g><text x="${x + 85}" y="${y + 92}" text-anchor="middle" class="rd-t1">${t1}</text><text x="${x + 85}" y="${y + 113}" text-anchor="middle" class="rd-t2">${esc(t2)}</text><text x="${x + 85}" y="${y + 131}" text-anchor="middle" class="rd-t3">${t3}</text></g>`;
    // El ruido se dibuja como las barras de un audio
    const onda = [5, 9, 6, 12, 8, 14, 7, 11, 5, 13, 9, 15, 6, 10, 13, 7, 11, 5, 9, 12, 6];
    const G = mov
      ? { vb: '0 0 320 436', em: [8, 8], re: [8, 256], canal: '<rect class="rd-tubo" x="92" y="112" width="38" height="132" rx="19"/><path class="rd-guia" d="M111 126 V230"/>',
          canalTx: `<text x="144" y="160" class="rd-t4">Canal:</text><text x="144" y="177" class="rd-t4">${esc(b.canal)}</text>`, chapa: [144, 192],
          zz: onda.slice(0, 13).map((h, k) => `<path d="M${111 - h} ${130 + k * 8} h${h * 2}" style="--k:${k}"/>`).join(''),
          desde: [111, 132], hasta: [111, 226], retro: 'M218 302 H278 Q292 302 292 288 V68 Q292 54 278 54 H228',
          retroTx: '<text x="10" y="384" class="rd-t5">Retroalimentación</text><text x="10" y="404" class="rd-t4">La respuesta muestra cómo se entendió.</text>' }
      : { vb: '0 0 680 246', em: [6, 8], re: [504, 8], canal: '<rect class="rd-tubo" x="192" y="66" width="296" height="40" rx="20"/><path class="rd-guia" d="M212 86 H468"/>',
          canalTx: `<text x="340" y="52" text-anchor="middle" class="rd-t4">Canal: ${esc(b.canal)}</text>`, chapa: [306, 118],
          zz: onda.map((h, k) => `<path d="M${230 + k * 11} ${86 - h} v${h * 2}" style="--k:${k}"/>`).join(''),
          desde: [218, 86], hasta: [462, 86], retro: 'M589 158 V194 Q589 210 573 210 H107 Q91 210 91 194 V170',
          retroTx: '<rect x="124" y="192" width="432" height="36" rx="18" fill="#E4F6EE"/><text x="340" y="215" text-anchor="middle" class="rd-t4"><tspan class="rd-t5">Retroalimentación:</tspan> la respuesta muestra cómo se entendió</text>' };
    const parl = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/>${on ? '<path d="M15 9.2a4 4 0 0 1 0 5.6M17.6 6.6a7.6 7.6 0 0 1 0 10.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' : '<path d="M15.5 9.5l5 5m0-5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'}</svg>`;
    w.innerHTML = recurso('ruido', b, `<div class="rd-ruidos" role="group" aria-label="Ruidos">${b.ruidos.map(x => `<button type="button" class="rd-r" data-id="${x.id}" aria-pressed="false" ${enviado ? '' : 'disabled'}><i class="rd-off">${parl(false)}</i><i class="rd-on">${parl(true)}</i><span>${esc(x.nombre)}</span></button>`).join('')}</div>
      <svg class="rd-svg ${mov ? 'movil' : ''}" viewBox="${G.vb}" role="img" aria-label="${esc(b.alt || '')}">
        <defs><linearGradient id="rdG" x1="0" x2="1" y2="1"><stop offset="0" stop-color="#7A45AE"/><stop offset="1" stop-color="#5B2A86"/></linearGradient><linearGradient id="rdH" x1="0" x2="1" y2="1"><stop offset="0" stop-color="#F78B45"/><stop offset="1" stop-color="#D9580A"/></linearGradient>
          <marker id="rdF" markerUnits="userSpaceOnUse" viewBox="0 0 12 12" refX="8" refY="6" markerWidth="15" markerHeight="15" orient="auto"><path d="M2 2 L10 6 L2 10z" fill="#3E8E7E" stroke="#3E8E7E" stroke-width="1.5" stroke-linejoin="round"/></marker></defs>
        <path d="${G.retro}" fill="none" stroke="#3E8E7E" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"/><path d="${G.retro}" fill="none" stroke="none" marker-end="url(#rdF)"/>
        ${caja2(...G.em, 'rdG', MIC, 'EMISOR', b.emisor, 'arma el mensaje')}${caja2(...G.re, 'rdH', AUR, 'RECEPTOR', b.receptor, 'lo interpreta')}
        ${G.canal}${G.canalTx}${G.retroTx}
        <g class="rd-zz">${G.zz}</g><g class="rd-chapa" transform="translate(${G.chapa})"><rect width="68" height="26" rx="13"/><text x="34" y="18" text-anchor="middle">Ruido</text></g>
        <g class="rd-sobre"><rect x="-19" y="-13" width="38" height="26" rx="6" fill="#fff" stroke="#5B2A86" stroke-width="2.2"/><path d="M-16 -10 L0 3 L16 -10" fill="none" stroke="#5B2A86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>
      </svg>
      <div class="rd-msj"><div class="rd-b rd-env"><b>Lo que quiso decir ${esc(b.emisor)}</b><span>${esc(b.mensaje)}</span></div><div class="rd-b rd-rec"><b>Lo que entendió ${esc(b.receptor)}</b><span class="rd-rt"></span></div></div>
      <p class="rd-exp" aria-live="polite"></p>
      <div class="acciones"><button class="btn chico" type="button" id="rd-env">Enviar el mensaje</button></div>`);
    const r = w.firstElementChild, sobre = r.querySelector('.rd-sobre'); let anim;
    const pos = k => sobre.setAttribute('transform', `translate(${G.desde[0] + k * (G.hasta[0] - G.desde[0])} ${G.desde[1] + k * (G.hasta[1] - G.desde[1])})`);
    const llegar = () => {
      enviado = true; r.querySelectorAll('.rd-r').forEach(y => { y.disabled = false; });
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
