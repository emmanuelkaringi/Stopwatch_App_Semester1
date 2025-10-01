// Variables to track time and timer state
let elapsedTime = 0;
let intervalId = null;
let isRunning = false;

// Get DOM elements
const timerDisplay = document.getElementById('timer-display');
const startButton = document.getElementById('start');
const lapButton = document.getElementById('lap');
const stopButton = document.getElementById('stop');
const resetButton = document.getElementById('reset');
const lapList = document.getElementById('lap-list');

// Format time into hh:mm:ss.mm
function formatTime(ms) {
    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor((ms % 3600000) / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    const milliseconds = ms % 1000;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(milliseconds).padStart(3, '0')}`;
}

// Update the display
function updateDisplay() {
    timerDisplay.textContent = formatTime(elapsedTime);
}

// Handle timer loop
function updateTimer() {
    if (isRunning) {
        elapsedTime += 10;
        updateDisplay();
        // Update timer state classes and background color
        timerDisplay.classList.remove('timer-reset', 'timer-stopped', 'timer-running');
        timerDisplay.style.backgroundColor = '#28a745';
        if (isRunning) timerDisplay.classList.add('timer-running');
    }
}

// Start stopwatch
startButton.addEventListener('click', () => {
    if (!isRunning) {
        intervalId = setInterval(updateTimer, 10);
        isRunning = true;
        timerDisplay.classList.remove('timer-reset', 'timer-stopped');
        timerDisplay.classList.add('timer-running');
        timerDisplay.style.backgroundColor = '#28a745';
    }
})

// Stop stopwatch
stopButton.addEventListener('click', () => {
    if (isRunning) {
        clearInterval(intervalId);
        isRunning = false;
        timerDisplay.classList.remove('timer-reset', 'timer-running');
        timerDisplay.classList.add('timer-stopped');
        timerDisplay.style.backgroundColor = '#dc3545'
    }
})

// Lap functionality
lapButton.addEventListener('click', () => {
    if (isRunning) {
        const lapTime = formatTime(elapsedTime);
        const li = document.createElement('li');
        // Add lap number starting from 1
        const lapNumber = lapList.children.length + 1;
        li.textContent = `Lap ${lapNumber}: ${lapTime}`;
        // Insert the new lap at the beginning of the list (descending order)
        if (lapList.firstChild) {
            lapList.insertBefore(li, lapList.firstChild);
        } else {
            lapList.appendChild(li); // If list is empty, append as first item
        }
    }
})

// Reset stopwatch
resetButton.addEventListener('click', () => {
    if (!isRunning) {
        clearInterval(intervalId);
        elapsedTime = 0;
        updateDisplay();
        lapList.innerHTML = '';
        timerDisplay.classList.remove('timer-running', 'timer-stopped');
        timerDisplay.classList.add('timer-reset');
        timerDisplay.style.backgroundColor = '#FFC107';
    }
})

// Keyboard accessibility
document.addEventListener('keydown', (event) => {
    switch (event.key.toLowerCase()) {
        case 's':
            startButton.click();
            break;
        case 'l':
            lapButton.click();
            break;
        case 'p':
            stopButton.click();
            break;
        case 'r':
            resetButton.click();
            break;
    }
})

// Initialize display
updateDisplay();

// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
// Check if user has a saved preference
if (localStorage.getItem('theme')) {
    body.className = localStorage.getItem('theme');
    updateThemeButton();
} else {
    // Default to dark mode
    body.classList.add('dark-mode');
    updateThemeButton();
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    body.classList.toggle('light-mode');

    // Save preference
    localStorage.setItem('theme', body.className);
    updateThemeButton();
});

function updateThemeButton() {
    if (body.classList.contains('dark-mode')) {
        themeToggle.textContent = '🌙 Dark Mode';
    } else {
        themeToggle.textContent = '☀️ Light Mode';
    }
}