// ACOMPAÑAMIENTO PEDAGÓGICO · configuración general (sin IA). Cada paquete lleva una sola materia.
export const NOMBRE_PROYECTO = 'Acompañamiento Pedagógico';
export const ESPACIO = 'matematica';
export const NOMBRE_ESPACIO = 'Matemática';

export const AJUSTES = {
  // Nada queda bloqueado: el TP y la autoevaluación general están siempre disponibles en el recorrido.
  TP_LIBRE: true,
  // Versión de GitHub para probar el material: se puede avanzar sin resolver las actividades. En las versiones para Moodle no existe.
  MODO_PRUEBA: true,
  // Intentos fallidos en una carpeta antes de poder marcar "tengo una duda" y seguir.
  INTENTOS_PARA_DUDA: 2,
  // Cantidad mínima de palabras de una respuesta de carpeta (se ajusta por consigna).
  MIN_PALABRAS: 8,
};

export const LOGO_BLANCO = 'img/logo-santafe-blanco.png';
export const LOGO_COLOR = 'img/logo-santafe-color.png';
