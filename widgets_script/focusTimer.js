const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const timeInput = document.getElementById('time-input');
const progressCircle = document.querySelector('.progress');
const alertSound = document.getElementById('alert-sound');

let totalTime = 25 * 60; // Default time in seconds
let timeLeft = totalTime;
let timerInterval = null;
let isPaused = true;
let endTime = null;

// Update the timer display
function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  minutesDisplay.textContent = String(minutes).padStart(2, '0');
  secondsDisplay.textContent = String(seconds).padStart(2, '0');
}

// Update the circular progress
function updateProgress() {
  if (!progressCircle || totalTime <= 0) return;

  const progress = Math.max(0, Math.min(1, timeLeft / totalTime));
  progressCircle.style.strokeDashoffset = (1 - progress) * 565;
}

// Start the timer
function startTimer() {
  if (!isPaused) return;
  if (timeLeft <= 0) timeLeft = totalTime;

  isPaused = false;
  endTime = Date.now() + timeLeft * 1000;
  timerInterval = setInterval(() => {
    const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));

    if (remaining !== timeLeft) {
      timeLeft = remaining;
      updateDisplay();
      updateProgress();
    }

    if (timeLeft === 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      isPaused = true;
      endTime = null;

      if (alertSound) {
        const playPromise = alertSound.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
      alert('Time is up!');
    }
  }, 250);
}

// Pause the timer
function pauseTimer() {
  if (!isPaused) {
    isPaused = true;
    clearInterval(timerInterval);
    timerInterval = null;

    if (endTime !== null) {
      timeLeft = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      endTime = null;
      updateDisplay();
      updateProgress();
    }
  }
}

// Reset the timer
function resetTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
  }
  timerInterval = null;
  isPaused = true;
  endTime = null;
  timeLeft = totalTime;
  updateDisplay();
  updateProgress();
}

// Set the timer based on user input
timeInput.addEventListener('input', () => {
  const inputMinutes = Number(timeInput.value);
  if (Number.isInteger(inputMinutes) && inputMinutes > 0 && inputMinutes <= 60) {
    totalTime = inputMinutes * 60;
    resetTimer();
  }
});

// Event listeners for buttons
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// Initialize the app
updateDisplay();
updateProgress();