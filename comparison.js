
document.addEventListener("DOMContentLoaded", () => {

  const container = document.querySelector(".comparison-container");
  const overlay = document.querySelector(".image-overlay");
  const divider = document.querySelector(".slider-divider");
  const slider = document.querySelector(".comparison-slider");

  if (!container || !overlay || !divider || !slider) return;

  const update = () => {
    const position = Number(slider.value);

    overlay.style.clipPath = `inset(0 ${100 - position}% 0 0)`;
    divider.style.left = `${position}%`;
  };

  slider.addEventListener("input", update);

  update();

});

