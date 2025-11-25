// Frases de la dedicatoria 💛
const phrases = [
  "Gracias por florecer en mi vida, incluso en mis inviernos más fríos. 🌼",
  "Contigo, hasta las noches más oscuras tienen destellos de luz. ✨",
  "Si las flores hablaran, todas sus historias terminarían en ti. 🌸",
  "Eres ese lugar tranquilo donde siempre quiero volver. 🌙",
  "En medio de tanto caos, tú sigues siendo mi jardín favorito. 💚",
  "Mi suerte no fue encontrarte, fue que tú también quisieras quedarte. 🌟",
  "Ojalá pudieras verte con mis ojos: florecerías cada vez que sonríes. 🌷",
  "Tu risa es la melodía que alegra mis días más grises. 🎶",
  "Eres la razón por la que creo en la magia de las pequeñas cosas. ✨",
  "Cada momento contigo es un pétalo más en el jardín de mi vida. 🌹",
  "Tu presencia convierte lo ordinario en extraordinario. 🌟",
    "Y sobre todo, gracias por esots 30 o 31 dias a tu lado, que han sido inolvidables. Te Amo 💖"
];

let currentIndex = 0;

function updatePhrase() {
  const phraseEl = document.getElementById("phraseText");
  if (!phraseEl) return;

  phraseEl.classList.add("is-hidden");
  setTimeout(() => {
    phraseEl.textContent = phrases[currentIndex];
    phraseEl.classList.remove("is-hidden");
  }, 200);
}

window.addEventListener("load", () => {
  // Reactiva animaciones
  document.body.classList.remove("not-loaded");

  const nextBtn = document.getElementById("nextPhrase");
  const copyBtn = document.getElementById("copyPhrase");

  if (!nextBtn || !copyBtn) return;

  // Frase inicial aleatoria
  // Empezar desde la primera frase para mostrar las frases en el orden listado
  currentIndex = 0;
  updatePhrase();

  // Botón "Otra frase"
  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % phrases.length;
    updatePhrase();
  });

  // Botón "Copiar"
  copyBtn.addEventListener("click", async () => {
    const text = phrases[currentIndex] || "";
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        // Fallback por si el navegador no soporta clipboard
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }

      const original = copyBtn.textContent;
      copyBtn.textContent = "¡Copiado!";
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 1200);
    } catch (err) {
      console.error("No se pudo copiar:", err);
    }
  });
});
