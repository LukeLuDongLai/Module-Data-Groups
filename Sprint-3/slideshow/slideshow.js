const images = [
  "./assets/cute-cat-a.png",
  "./assets/cute-cat-b.jpg",
  "./assets/cute-cat-c.jpg",
];

let index = 0;
const forwardButton = document.getElementById("forward-btn");
const backwardButton = document.getElementById("backward-btn");
const image = document.getElementById("carousel-img");

forwardButton.addEventListener("click", () => {
  index = (index + 1) % images.length;
  renderImage();
});

backwardButton.addEventListener("click", () => {
  index = (index - 1 + images.length) % images.length;
  renderImage();
});

function renderImage() {
  image.src = images[index];
}
