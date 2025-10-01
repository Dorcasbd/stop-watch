let timer = document.getElementById("timer");
let startBtn = document.getElementById("startBtn");
let stopBtn = document.getElementById("stopBtn");
let resetBtn = document.getElementById("resetBtn");
let themeToggle = document.getElementById("themeToggle");

let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let interval = null;
let isRunning = false;

// Update the display
function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let cs = milliseconds < 10 ? "0" + milliseconds : milliseconds;
  timer.textContent = `${h}:${m}:${s}:${cs}`;
}

// Start stopwatch
function startTimer() {
  if (!isRunning) {
    isRunning = true;
    interval = setInterval(() => {
      milliseconds++;
      if (milliseconds >= 100) {
        milliseconds = 0;
        seconds++;
      }
      if (seconds >= 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes >= 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 10);
  }
}

// Stop stopwatch
function stopTimer() {
  clearInterval(interval);
  isRunning = false;
}

// Reset stopwatch
function resetTimer() {
  clearInterval(interval);
  isRunning = false;
  hours = 0;
  minutes = 0;
  seconds = 0;
  milliseconds = 0;
  updateDisplay();
}

// Toggle theme
function toggleTheme() {
  document.body.classList.toggle("dark");
}

// Event listeners
startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
themeToggle.addEventListener("click", toggleTheme);

updateDisplay();
