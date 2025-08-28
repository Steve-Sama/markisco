// Portfolio image slider
document.querySelectorAll(".portfolio-tile").forEach(tile => {
  const imgTag = tile.querySelector(".image-slider img");
  const images = tile.dataset.images.split(",");
  let index = 0;

  const prevBtn = tile.querySelector(".prev");
  const nextBtn = tile.querySelector(".next");

  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent tile hover glitch
    index = (index - 1 + images.length) % images.length;
    imgTag.src = images[index];
  });

  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    index = (index + 1) % images.length;
    imgTag.src = images[index];
  });
});
