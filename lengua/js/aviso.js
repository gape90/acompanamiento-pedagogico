import { AJUSTES } from './config.js';
// Aviso al avanzar con actividades pendientes. Nada queda bloqueado: el estudiante decide si sigue.
// Usa las clases .modal-fondo y .modal, así dentro de Moodle aparece en la parte visible de la pantalla.
export function confirmarAvance(falta) {
  if (AJUSTES.MODO_PRUEBA) return Promise.resolve(true);
  return new Promise(resolver => {
    if (!falta) { resolver(true); return; }
    const fondo = document.createElement('div');
    fondo.className = 'modal-fondo aviso-avance';
    const titulo = falta === 1 ? 'Te quedó 1 actividad incompleta o sin realizar' : `Te quedaron ${falta} actividades incompletas o sin realizar`;
    fondo.innerHTML = `<div class="modal aviso-modal" role="alertdialog" aria-modal="true" aria-labelledby="aviso-t" aria-describedby="aviso-d">
      <div class="aviso-icono" aria-hidden="true">📝</div>
      <h3 id="aviso-t">${titulo}</h3>
      <p id="aviso-d">Hacerlas te ayuda a entender el tema y a preparar el trabajo práctico. ¿Querés continuar de todos modos?</p>
      <div class="aviso-botones"><button type="button" class="btn sec" data-r="0">Vuelvo a hacerlas</button><button type="button" class="btn" data-r="1">Continuar</button></div>
    </div>`;
    const cerrar = r => { document.removeEventListener('keydown', tecla); fondo.remove(); resolver(r); };
    const tecla = ev => { if (ev.key === 'Escape') cerrar(false); };
    fondo.addEventListener('click', ev => { if (ev.target === fondo) cerrar(false); });
    fondo.querySelectorAll('[data-r]').forEach(b => b.onclick = () => cerrar(b.dataset.r === '1'));
    document.addEventListener('keydown', tecla);
    document.body.appendChild(fondo);
    fondo.querySelector('[data-r="0"]').focus();
  });
}
