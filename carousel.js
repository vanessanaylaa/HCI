let carouselIndex = 0;

function moveCarousel(direction) {
  const carouselSlides = document.querySelector(".carousel-slides");
  const totalItems = document.querySelectorAll(".carousel-item").length;
  const maxIndex = Math.ceil(totalItems / 1) - 1;

  carouselIndex += direction;

  if (carouselIndex < 0) {
    carouselIndex = 0;
  } else if (carouselIndex > maxIndex) {
    carouselIndex = maxIndex;
  }

  const offset = -carouselIndex * 100;
  carouselSlides.style.transform = `translateX(${offset}%)`;
}
