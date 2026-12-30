import { AJUSTES } from './config.js';
// Aviso propio de la plataforma al tocar "Siguiente" con actividades pendientes (no usa el confirm del navegador).
// Devuelve una promesa: true si el estudiante elige "Continuar", false si elige "Vuelvo a hacerlas".
import { ventana } from './estado.js';

export function confirmarAvance(falta) {
  if (AJUSTES.MODO_PRUEBA) return Promise.resolve(true);
  return new Promise(resolver => {
    const titulo = falta === 1 ? 'Te quedó 1 actividad incompleta o sin realizar' : `Te quedaron ${falta} actividades incompletas o sin realizar`;
    const c = ventana('av-t');
    c.innerHTML = `<div class="tarjeta">
      <h2 id="av-t">${titulo}</h2>
      <p>Hacerlas te ayuda a entender el tema y a preparar el trabajo práctico. ¿Querés continuar de todos modos?</p>
      <div class="acciones"><button class="btn sec" id="av-no">Vuelvo a hacerlas</button><button class="btn" id="av-si">Continuar</button></div></div>`;
    const cerrar = v => { document.removeEventListener('keydown', esc); c.remove(); resolver(v); };
    const esc = ev => { if (ev.key === 'Escape') cerrar(false); };
    document.addEventListener('keydown', esc);
    c.querySelector('#av-no').onclick = () => cerrar(false);
    c.querySelector('#av-si').onclick = () => cerrar(true);
    c.querySelector('#av-no').focus({ preventScroll: true });
  });
}
