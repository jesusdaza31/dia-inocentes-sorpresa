/**
 * Configuración de la experiencia "¿Quieres ser mi novia? — Día de los Inocentes".
 * Pega aquí la URL de tu Web App de Google Apps Script para guardar
 * silenciosamente la respuesta en tu hoja de Google Sheets.
 */
window.PRANK_CONFIG = {
  // Déjalo "" si no quieres mostrar nombre arriba de los corazoncitos,
  // o escribe su nombre / apodo (ej. "Valeria").
  recipientName: "",

  // Pega aquí la URL de implementación de tu Google Apps Script:
  // Ejemplo: "https://script.google.com/macros/s/AKfycb.../exec"
  googleScriptUrl: "https://script.google.com/macros/s/AKfycbwE6r2dk_CT5niWbkHb_syr3ZCY66AZ6h3XEy_B9FwYUFKCKCR9LUXRjtJ2Osa4KDFx/exec",

  heartPrompts: [
    "Toca el corazón",
    "Cada latido cuenta...",
    "Algo bonito está pasando",
    "Un poquito más...",
    "Ya casi está listo",
    "Falta solo un toque",
    "¡Último latido!"
  ],

  proposal: {
    eyebrow: "Tengo algo que preguntarte",
    message:
      "Llevamos tiempo compartiendo momentos increíbles y cada día me doy cuenta de lo especial que eres para mí. Así que hoy me animé a decírtelo...",
    question: "¿Quieres ser mi novia?",
    yesLabel: "Sí, quiero",
    noLabel: "No"
  },

  prank: {
    badge: "28 de Diciembre",
    title: "¡Feliz Día de los Inocentes!",
    message:
      "Te aprecio muchísimo, pero tú eres muy pelioneraaa para tener novio jajajaja.",
    subtext: "Caíste redondita (pero igual te quiero un montón)."
  }
};
