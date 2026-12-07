(() => {
  "use strict";
  const box = document.getElementById("lightbox");
  if (!box) return;
  const big = box.querySelector("img");
  document.querySelectorAll(".project-shot img").forEach((img) => {
    img.addEventListener("click", () => {
      big.src = img.src;
      big.alt = img.alt;
      box.classList.add("active");
    });
  });
  box.addEventListener("click", () => box.classList.remove("active"));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") box.classList.remove("active");
  });
})();
