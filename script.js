let timer;
let countdown;
let timeInSeconds = 600; // Default 10 minutes

const timerElement = document.getElementById('timer');
const startButton = document.getElementById('startButton');
const resetButton = document.getElementById('resetButton');
const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');

// Convert seconds to HH:MM:SS format
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

// Update the displayed time
function updateTimerDisplay() {
  timerElement.textContent = formatTime(timeInSeconds);
}

// Play voice alerts at certain times
function playVoiceAlert(time) {
  let message = '';

  if (time === 300) { // 5 minutes left
    message = "You have 5 minutes left.";
  } else if (time === 60) { // 1 minute left
    message = "You have 1 minute left.";
  } else if (time === 0) {
    message = "Time's up! Please take a break.";
  }

  if (message) {
    const utterance = new SpeechSynthesisUtterance(message);
    speechSynthesis.speak(utterance);
  }
}

// Update timer based on user input
function updateTimeBasedOnInput() {
  const minutes = parseInt(minutesInput.value) || 0;
  const seconds = parseInt(secondsInput.value) || 0;
  timeInSeconds = (minutes * 60) + seconds;
  updateTimerDisplay();
}

// Start countdown timer
function startTimer() {
  if (!countdown) {
    countdown = setInterval(() => {
      timeInSeconds--;

      updateTimerDisplay();
      playVoiceAlert(timeInSeconds);

      if (timeInSeconds <= 0) {
        clearInterval(countdown);
        countdown = null;
      }
    }, 1000);
  }
}

// Reset timer
function resetTimer() {
  clearInterval(countdown);
  countdown = null;
  updateTimeBasedOnInput(); // Reset timer to user input values
}

// Event listeners for buttons and input fields
startButton.addEventListener('click', startTimer);
resetButton.addEventListener('click', resetTimer);

// Update the timer whenever the user changes the minutes or seconds
minutesInput.addEventListener('change', updateTimeBasedOnInput);
secondsInput.addEventListener('change', updateTimeBasedOnInput);

// Initialize display with default values
updateTimerDisplay();

