// Contatori dell'hero (anni di esperienza, collaborazioni) e indicatore di scroll.
// Sostituisce number-animation-2.js e number-animation-3.js, che si sovrascrivevano a vicenda
// le funzioni globali (per questo il "+" dopo "50" non compariva).
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function countUp(id, stepMs, withPlus) {
    const el = document.getElementById(id);
    if (!el) return;
    const end = Number(el.textContent);
    const finish = () => {
      el.textContent = end;
      if (withPlus) el.classList.add("animated");
    };
    if (reduceMotion) return finish();

    let i = 0;
    el.textContent = 0;
    const timer = setInterval(() => {
      i += 1;
      el.textContent = i;
      if (i >= end) {
        clearInterval(timer);
        finish();
      }
    }, stepMs);
  }

  countUp("nbr", 60, false);
  countUp("nbr-2", 80, true);

  // Nasconde l'animazione "scroll down" appena l'utente scorre la pagina
  const lottiePlayer = document.getElementById("lottie-player");
  if (lottiePlayer) {
    window.addEventListener(
      "scroll",
      () => {
        lottiePlayer.style.display = window.scrollY > window.innerHeight * 0.1 ? "none" : "block";
      },
      { passive: true }
    );
  }
})();
