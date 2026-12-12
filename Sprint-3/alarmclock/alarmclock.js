let remainingSeconds = 0;
let flashTimer;
let countDownTimer = null;
let isPause = true;

function setAlarm() {
  const input = document.getElementById("alarmSet");
  remainingSeconds = Number(input.value);
  updateScreen();
  startCountDown();
}

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("pause").addEventListener("click", () => {
    pauseAndResumeAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    stopAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function stopAlarm() {
  audio.pause();
  clearInterval(flashTimer);
  document.body.style.backgroundColor = "white";
  clearInterval(countDownTimer);
  countDownTimer = null;
}

function pauseAndResumeAlarm() {
  if (isPause) {
    isPause = !isPause;
    clearInterval(countDownTimer);
    countDownTimer = null;
  } else {
    isPause = !isPause;
    startCountDown();
  }
}

function startCountDown() {
  if (countDownTimer !== null) return;
  countDownTimer = setInterval(() => {
    remainingSeconds--;
    updateScreen();
    if (remainingSeconds === 0) {
      clearInterval(countDownTimer);
      countDownTimer = null;
      playAlarm();
      flashBackground();
    }
  }, 1000);
}

function formatTime(totalSeconds) {
  const min = Math.floor(totalSeconds / 60);
  const sec = totalSeconds % 60;
  const formattedMin = String(min).padStart(2, "0");
  const formmatedSec = String(sec).padStart(2, "0");
  return `${formattedMin}:${formmatedSec}`;
}

function updateScreen() {
  document.getElementById("timeRemaining").textContent =
    `Time Remaining: ${formatTime(remainingSeconds)}`;
}

function flashBackground() {
  let isRed = false;

  flashTimer = setInterval(() => {
    isRed = !isRed;

    document.body.style.backgroundColor = isRed ? "red" : "white";
  }, 500);
}

window.onload = setup;
