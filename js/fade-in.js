// Animazione di comparsa per gli elementi .watch e .title.
// Ogni elemento è opzionale: non tutte le pagine li contengono
// (prima lo script andava in errore su Fine Art, Contatti e Galleria).
(function () {
  // Elementi .watch: classe "in-page" quando sono visibili
  const observer = new IntersectionObserver(
    (items) => {
      items.forEach((item) => {
        item.target.classList.toggle("in-page", item.isIntersecting);
      });
    },
    { threshold: 0.9 }
  );
  document.querySelectorAll(".watch").forEach((el) => observer.observe(el));

  // Titolo .title: compare una volta entrato nel viewport
  const title = document.querySelector(".title");
  if (title) {
    const titlePosition = title.getBoundingClientRect().top;
    const showTitle = () => {
      if (titlePosition < window.pageYOffset + window.innerHeight) {
        title.classList.add("in-page");
        window.removeEventListener("scroll", showTitle);
      }
    };
    window.addEventListener("scroll", showTitle, { passive: true });
  }

  // Numeri del "social proof" ed elemento .fade-out dopo il primo schermo
  const numeriProofs = document.querySelectorAll(".numeri-proof");
  const fadeOutElement = document.querySelector(".fade-out");
  if (numeriProofs.length || fadeOutElement) {
    const reveal = () => {
      if (window.pageYOffset > window.innerHeight) {
        numeriProofs.forEach((el) => (el.style.opacity = 1));
        if (fadeOutElement) fadeOutElement.classList.add("fade-in");
        window.removeEventListener("scroll", reveal);
      }
    };
    window.addEventListener("scroll", reveal, { passive: true });
  }
})();
