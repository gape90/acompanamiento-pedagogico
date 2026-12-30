import { AJUSTES } from './config.js';
// Aviso propio de la plataforma (no el confirm del navegador) para avanzar con actividades sin realizar.
// confirmarAvance(falta) → Promise<boolean>: true si el estudiante elige "Continuar".
export function confirmarAvance(falta) {
  if (AJUSTES.MODO_PRUEBA) return Promise.resolve(true);
  if (!falta || falta <= 0) return Promise.resolve(true);
  return new Promise(resolver => {
    const previo = document.activeElement;
    const fondo = document.createElement('div');
    fondo.className = 'modal-fondo aviso-avance';
    const titulo = falta === 1 ? 'Te quedó 1 actividad incompleta o sin realizar' : `Te quedaron ${falta} actividades incompletas o sin realizar`;
    fondo.innerHTML = `<div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="aviso-t" aria-describedby="aviso-d">
      <h3 id="aviso-t">${titulo}</h3>
      <p id="aviso-d">Hacerlas te ayuda a entender el tema y a preparar el trabajo práctico. ¿Querés continuar de todos modos?</p>
      <div class="acciones"><button class="btn sec" data-r="no">Vuelvo a hacerlas</button><button class="btn" data-r="si">Continuar</button></div></div>`;
    const cerrar = r => { document.removeEventListener('keydown', tecla); fondo.remove(); previo?.focus?.(); resolver(r); };
    const tecla = ev => { if (ev.key === 'Escape') cerrar(false); };
    fondo.addEventListener('click', ev => { if (ev.target === fondo) cerrar(false); const b = ev.target.closest('[data-r]'); if (b) cerrar(b.dataset.r === 'si'); });
    document.addEventListener('keydown', tecla);
    document.body.appendChild(fondo);
    fondo.querySelector('[data-r="no"]').focus();
  });
}
