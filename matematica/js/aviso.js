import { AJUSTES } from './config.js';
// Aviso al avanzar con actividades pendientes. Nada queda bloqueado: el estudiante decide si vuelve o sigue.
// Devuelve una promesa: true si toca "Continuar", false si toca "Vuelvo a hacerlas" o cierra el aviso.
export function confirmarAvance(falta) {
  if (AJUSTES.MODO_PRUEBA) return Promise.resolve(true);
  if (!falta) return Promise.resolve(true);
  return new Promise(resolver => {
    const previo = document.activeElement;
    const fondo = document.createElement('div');
    fondo.className = 'modal-fondo aviso-fondo';
    const titulo = falta === 1 ? 'Te quedó 1 actividad incompleta o sin realizar' : `Te quedaron ${falta} actividades incompletas o sin realizar`;
    fondo.innerHTML = `<div class="modal aviso-avance" role="alertdialog" aria-modal="true" aria-labelledby="aviso-tit" aria-describedby="aviso-txt">
      <div class="aviso-ic" aria-hidden="true">📝</div>
      <h3 id="aviso-tit">${titulo}</h3>
      <p id="aviso-txt">Hacerlas te ayuda a entender el tema y a preparar el trabajo práctico. ¿Querés continuar de todos modos?</p>
      <div class="acciones"><button class="btn sec" type="button" data-r="0">Vuelvo a hacerlas</button><button class="btn" type="button" data-r="1">Continuar</button></div></div>`;
    const cerrar = r => { document.removeEventListener('keydown', tecla); fondo.remove(); try { previo?.focus?.({ preventScroll: true }); } catch {} resolver(r); };
    const tecla = ev => { if (ev.key === 'Escape') cerrar(false); };
    fondo.addEventListener('click', ev => { if (ev.target === fondo) cerrar(false); });
    fondo.querySelectorAll('[data-r]').forEach(b => b.onclick = () => cerrar(b.dataset.r === '1'));
    document.addEventListener('keydown', tecla);
    document.body.appendChild(fondo);
    fondo.querySelector('[data-r="0"]').focus();
  });
}
