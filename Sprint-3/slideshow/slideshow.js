const images = [
  "./assets/cute-cat-a.png",
  "./assets/cute-cat-b.jpg",
  "./assets/cute-cat-c.jpg",
];

let index = 0;
let timer = null;

const forwardButton = document.getElementById("forward-btn");
const backwardButton = document.getElementById("backward-btn");
const autoForwardButton = document.getElementById("auto-forward-btn");
const autoBackwardButton = document.getElementById("auto-backward-btn");
const stopButton = document.getElementById("stop-btn");
const image = document.getElementById("carousel-img");

forwardButton.addEventListener("click", forward);

backwardButton.addEventListener("click", back);

autoForwardButton.addEventListener("click", () => {
  startSlide(forward);
});

autoBackwardButton.addEventListener("click", () => {
  startSlide(back);
});

stopButton.addEventListener("click", stop);

function startSlide(direction) {
  clearInterval(timer);
  timer = setInterval(direction, 1500);
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function showNext() {
  index = (index + 1) % images.length;
  renderImage();
}

function showPrevious() {
  index = (index - 1 + images.length) % images.length;
  renderImage();
}

function renderImage() {
  document.getElementById("index").textContent = `Image Index: ${index}`;
  image.src = images[index];
}

renderImage();
