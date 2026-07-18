// Runs immediately, independent of React — controls the intro splash screen.
(function () {
  const particleContainer = document.querySelector(".intro-particles");
  const particleCount = 26;

  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement("span");
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = 3 + Math.random() * 4 + "s";
    p.style.animationDelay = Math.random() * 3 + "s";
    p.style.opacity = 0.3 + Math.random() * 0.5;
    particleContainer.appendChild(p);
  }

  // Reveal the store once the intro has played (and once the page has loaded)
  function finishIntro() {
    const intro = document.getElementById("intro");
    const root = document.getElementById("root");
    intro.classList.add("hide");
    root.classList.add("ready");
    setTimeout(() => intro.remove(), 700);
  }

  const MIN_INTRO_TIME = 2600; // ms — matches the progress bar animation
  const start = Date.now();

  window.addEventListener("load", () => {
    const elapsed = Date.now() - start;
    const remaining = Math.max(MIN_INTRO_TIME - elapsed, 0);
    setTimeout(finishIntro, remaining);
  });

  // Safety net: never let the splash screen get stuck
  setTimeout(finishIntro, 5000);
})();
