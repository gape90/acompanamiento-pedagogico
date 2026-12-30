import { AJUSTES } from './config.js';
// Aviso propio de la plataforma (no el confirm del navegador) para cuando alguien quiere seguir
// con actividades sin realizar. Nada queda bloqueado: el aviso informa y deja decidir.
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function confirmarAvance(falta) {
  if (AJUSTES.MODO_PRUEBA) return Promise.resolve(true);
  if (!falta || falta < 1) return Promise.resolve(true);
  return new Promise(resolve => {
    const previo = document.activeElement;
    const fondo = document.createElement('div');
    fondo.className = 'aviso-fondo';
    const titulo = falta === 1 ? 'Te quedó 1 actividad incompleta o sin realizar' : `Te quedaron ${falta} actividades incompletas o sin realizar`;
    fondo.innerHTML = `<div class="aviso-caja" role="alertdialog" aria-modal="true" aria-labelledby="aviso-tit" aria-describedby="aviso-txt">
      <h3 id="aviso-tit">${esc(titulo)}</h3>
      <p id="aviso-txt">Hacerlas te ayuda a entender el tema y a preparar el trabajo práctico. ¿Querés continuar de todos modos?</p>
      <div class="aviso-botones"><button type="button" class="btn suave" data-r="no">Vuelvo a hacerlas</button><button type="button" class="btn" data-r="si">Continuar</button></div></div>`;
    document.body.appendChild(fondo);
    const cerrar = r => { document.removeEventListener('keydown', tecla, true); fondo.remove(); if (previo && previo.focus) previo.focus(); resolve(r); };
    const tecla = ev => {
      if (ev.key === 'Escape') { ev.preventDefault(); cerrar(false); }
      if (ev.key === 'Tab') { const bs = [...fondo.querySelectorAll('button')]; const i = bs.indexOf(document.activeElement); ev.preventDefault(); bs[(i + (ev.shiftKey ? -1 : 1) + bs.length) % bs.length].focus(); }
    };
    document.addEventListener('keydown', tecla, true);
    fondo.querySelectorAll('button').forEach(b => b.onclick = () => cerrar(b.dataset.r === 'si'));
    fondo.querySelector('[data-r="no"]').focus();
  });
}
