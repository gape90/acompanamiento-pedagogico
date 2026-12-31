// TUTORÍAS VIRTUALES · configuración general (sin IA). Una carpeta por materia: acá se cambia la materia
export const NOMBRE_PROYECTO = 'Acompañamiento Pedagógico';
export const ESPACIO = 'administracion';
export const MATERIA = 'Administración';   // nombre que va en la carátula del TP
// Texto de la actividad «Observá» (imagen con preguntas), propio de cada materia.
export const ETIQUETA_OBSERVAR = '🔎 Observá como en una organización';

export const AJUSTES = {
  // La autoevaluación general y el TP están siempre disponibles en la portada (nada queda bloqueado).
  TP_LIBRE: true,
  // Versión de GitHub para probar el material: se puede avanzar sin resolver las actividades. En las versiones para Moodle no existe.
  MODO_PRUEBA: true,
  // Intentos fallidos en una carpeta antes de poder marcar «tengo una duda» y seguir.
  INTENTOS_PARA_DUDA: 2,
  // Cantidad mínima de palabras de una respuesta de carpeta (se ajusta por consigna).
  MIN_PALABRAS: 8,
};

export const LOGO_BLANCO = 'img/logo-santafe-blanco.png';
export const LOGO_COLOR = 'img/logo-santafe-color.png';
