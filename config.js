/**
 * Configuración de la experiencia "¿Quieres ser mi novi@? — Sorpresa".
 */
window.PRANK_CONFIG = {
  recipientName: "",

  googleScriptUrl:
    "https://script.google.com/macros/s/AKfycbwE6r2dk_CT5niWbkHb_syr3ZCY66AZ6h3XEy_B9FwYUFKCKCR9LUXRjtJ2Osa4KDFx/exec",

  heartPrompts: [
    "Toca el corazón",
    "Cada latido cuenta...",
    "Algo bonito está pasando",
    "Sigue tocando...",
    "Un poquito más...",
    "Ya casi está listo",
    "Falta solo un toque",
    "¡Último latido!"
  ],

  proposal: {
    eyebrow: "Tengo algo que preguntarte...",
    steps: [
      {
        text: "Llevamos tiempo compartiendo momentos increíbles...",
        btn: "Sigue..."
      },
      {
        text: "Y cada día me doy cuenta de lo especial que eres para mí...",
        btn: "¿Y entonces?"
      },
      {
        text: "Así que hoy por fin me animé a decírtelo...",
        btn: "Ver pregunta"
      }
    ],
    question: "¿Quieres ser mi novi@?",
    yesLabel: "Sí, quiero",
    noLabel: "No",
    afterNote: "Luego de responder tendrás una gran sorpresa",
    noConfirmText:
      "¿Me vas a rechazar? Pero dale, todo bien... vuelve a hundir No para confirmar."
  },

  prank: {
    badge: "28 de Diciembre",
    title: "¡Feliz Día de los Inocentes!",
    message:
      "Te aprecio muchísimo, pero tú eres muy pelioner@@@@@ para tener novi@ jajajaja.",
    subtext: "Caíste redondit@ (pero igual te quiero un montón)."
  }
};
