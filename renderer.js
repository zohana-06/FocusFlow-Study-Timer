// ============================================================
// 1. SETTINGS AND VARIABLES
// ============================================================

// Session lengths in seconds
const FOCUS_DURATION = 25 * 60;   // 25 minutes
const BREAK_DURATION = 5 * 60;    // 5 minutes

// Key used to save the session count in local storage
const STORAGE_KEY = 'focusflowCompletedSessions';

// Variables that change while the app runs
let currentMode = 'focus';              // 'focus' or 'break'
let remainingSeconds = FOCUS_DURATION;  // time left on the timer
let timerId = null;                     // id of the running interval (null = not running)
let endTime = null;                     // the exact clock time when the timer should finish
let completedSessions = 0;              // number of finished focus sessions

// ============================================================
// 2. FINDING THE HTML ELEMENTS
// ============================================================

const timeDisplay = document.getElementById('timeDisplay');
const modeLabel = document.getElementById('modeLabel');
const messageText = document.getElementById('messageText');
const progressBar = document.getElementById('progressBar');
const sessionCount = document.getElementById('sessionCount');

const startButton = document.getElementById('startButton');
const pauseButton = document.getElementById('pauseButton');
const resetButton = document.getElementById('resetButton');
const focusModeButton = document.getElementById('focusModeButton');
const breakModeButton = document.getElementById('breakModeButton');

// ============================================================
// 3. HELPER FUNCTIONS
// ============================================================

// Returns the full length (in seconds) of the current mode
function getModeDuration() {
  if (currentMode === 'focus') {
    return FOCUS_DURATION;
  }
  return BREAK_DURATION;
}

// Converts seconds (like 1500) into text (like "25:00")
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const minutesText = String(minutes).padStart(2, '0');
  const secondsText = String(seconds).padStart(2, '0');

  return minutesText + ':' + secondsText;
}

// Updates everything the user can see
function updateDisplay() {
  const timeText = formatTime(remainingSeconds);
  timeDisplay.textContent = timeText;
  document.title = timeText + ' – FocusFlow';

  // Progress bar: how much of the session has been used
  const totalSeconds = getModeDuration();
  const percentDone = ((totalSeconds - remainingSeconds) / totalSeconds) * 100;
  progressBar.style.width = percentDone + '%';

  sessionCount.textContent = completedSessions;
}

// Enables or disables buttons depending on whether the timer is running
function updateButtons() {
  const isRunning = (timerId !== null);
  startButton.disabled = isRunning;
  pauseButton.disabled = !isRunning;
}

// Stops the countdown interval (safe to call even if nothing is running)
function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

// Works out the remaining time from the real clock
function calculateRemainingSeconds() {
  const millisecondsLeft = endTime - Date.now();
  return Math.max(0, Math.ceil(millisecondsLeft / 1000));
}

// ============================================================
// 4. LOCAL STORAGE (saving the session count)
// ============================================================

function loadSessionCount() {
  const savedValue = localStorage.getItem(STORAGE_KEY);
  const savedNumber = parseInt(savedValue, 10);

  if (Number.isNaN(savedNumber)) {
    completedSessions = 0;    // nothing saved yet (first run)
  } else {
    completedSessions = savedNumber;
  }
}

function saveSessionCount() {
  localStorage.setItem(STORAGE_KEY, completedSessions);
}

// ============================================================
// 5. TIMER FUNCTIONS
// ============================================================

// Runs repeatedly while the timer is active
function tick() {
  remainingSeconds = calculateRemainingSeconds();
  updateDisplay();

  if (remainingSeconds <= 0) {
    finishSession();
  }
}

function startTimer() {
  // Safety check: never create a second interval
  if (timerId !== null) {
    return;
  }

  // If the previous session ended, begin a fresh one
  if (remainingSeconds <= 0) {
    remainingSeconds = getModeDuration();
  }

  messageText.textContent = '';
  endTime = Date.now() + remainingSeconds * 1000;
  timerId = setInterval(tick, 250);
  updateButtons();
}

function pauseTimer() {
  if (timerId === null) {
    return;
  }

  remainingSeconds = calculateRemainingSeconds();  // save the exact time left
  stopTimer();
  updateDisplay();
  updateButtons();
  messageText.textContent = 'Paused';
}

function resetTimer() {
  stopTimer();
  remainingSeconds = getModeDuration();
  messageText.textContent = '';
  updateDisplay();
  updateButtons();
}

function finishSession() {
  stopTimer();
  remainingSeconds = 0;

  if (currentMode === 'focus') {
    completedSessions = completedSessions + 1;   // count focus sessions only
    saveSessionCount();
    messageText.textContent = 'Focus session complete! Time for a break.';
  } else {
    messageText.textContent = 'Break is over! Ready to focus again?';
  }

  updateDisplay();
  updateButtons();
}

function switchMode(newMode) {
  stopTimer();
  currentMode = newMode;
  remainingSeconds = getModeDuration();
  messageText.textContent = '';

  // Update the look of the mode buttons and the colors
  document.body.dataset.mode = newMode;
  focusModeButton.classList.toggle('active', newMode === 'focus');
  breakModeButton.classList.toggle('active', newMode === 'break');

  if (newMode === 'focus') {
    modeLabel.textContent = 'Focus Session';
  } else {
    modeLabel.textContent = 'Break Time';
  }

  updateDisplay();
  updateButtons();
}

// ============================================================
// 6. EVENT LISTENERS (connecting buttons to functions)
// ============================================================

startButton.addEventListener('click', startTimer);
pauseButton.addEventListener('click', pauseTimer);
resetButton.addEventListener('click', resetTimer);

focusModeButton.addEventListener('click', function () {
  switchMode('focus');
});

breakModeButton.addEventListener('click', function () {
  switchMode('break');
});

// ============================================================
// 7. STARTING THE APP
// ============================================================

loadSessionCount();
updateDisplay();
updateButtons();
