(() => {
  const lightsToggle = document.querySelector("#lightsToggle");
  const lightsLabel = document.querySelector("#lightsLabel");
  const revealWish = document.querySelector("#revealWish");
  const wishLetter = document.querySelector("#wishLetter");

  if (lightsToggle && lightsLabel) {
    lightsToggle.addEventListener("click", () => {
      const lightsAreOn = lightsToggle.getAttribute("aria-pressed") === "true";
      const nextState = !lightsAreOn;
      document.body.classList.toggle("lights-off", !nextState);
      lightsToggle.setAttribute("aria-pressed", String(nextState));
      lightsLabel.textContent = nextState ? "熄灭灯串" : "点亮灯串";
    });
  }

  if (revealWish && wishLetter) {
    revealWish.addEventListener("click", () => {
      const isOpen = revealWish.getAttribute("aria-expanded") === "true";
      const nextState = !isOpen;
      wishLetter.hidden = !nextState;
      revealWish.setAttribute("aria-expanded", String(nextState));
      revealWish.textContent = nextState ? "收好这封信" : "拆开这封信";
    });
  }
})();

