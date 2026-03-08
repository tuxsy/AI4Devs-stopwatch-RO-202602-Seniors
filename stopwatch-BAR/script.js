document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const timeDisplay = document.getElementById('time-display');
    const waitScreen = document.getElementById('wait-screen');
    const countdownScreen = document.getElementById('countdown-screen');
    const keypadButtons = document.querySelectorAll('.key-btn');
    const btnSet = document.getElementById('btn-set');
    const btnClearInput = document.getElementById('btn-clear-input');
    const btnStart = document.getElementById('btn-start');
    const btnClearCountdown = document.getElementById('btn-clear-countdown');

    // State
    let inputDigits = ""; // Stores the sequence of typed digits
    let totalSeconds = 0;
    let timerInterval = null;
    let originalInputDigits = ""; // To restore state when cancelling countdown

    // Initialize display
    updateDisplay();

    // Event Listeners - Keypad
    keypadButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            handleDigitInput(btn.dataset.value);
        });
    });

    // Event Listeners - Control Buttons
    btnSet.addEventListener('click', () => {
        if (totalSeconds > 0) {
            originalInputDigits = inputDigits;
            switchScreen('countdown');
        }
    });

    btnClearInput.addEventListener('click', () => {
        inputDigits = "";
        updateDisplay();
    });

    btnStart.addEventListener('click', startCountdown);

    btnClearCountdown.addEventListener('click', stopCountdownAndReset);

    // Functions

    function handleDigitInput(digit) {
        // Prevent leading zeros if empty, but allow 0 otherwise
        if (inputDigits.length === 0 && digit === "0") return;
        
        // Limit to 6 digits (HHmmss)
        if (inputDigits.length < 6) {
            inputDigits += digit;
            updateDisplay();
        }
    }

    function updateDisplay() {
        // Pad with leading zeros to always have 6 digits for parsing
        // e.g. "123" -> "000123" -> 00h 01m 23s
        const paddedInput = inputDigits.padStart(6, '0');
        
        const hours = paddedInput.slice(0, 2);
        const minutes = paddedInput.slice(2, 4);
        const seconds = paddedInput.slice(4, 6);

        timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;
        
        // Calculate total seconds for the logic
        totalSeconds = 
            parseInt(hours) * 3600 + 
            parseInt(minutes) * 60 + 
            parseInt(seconds);
    }

    function formatTimeFromSeconds(seconds) {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;

        const hStr = h.toString().padStart(2, '0');
        const mStr = m.toString().padStart(2, '0');
        const sStr = s.toString().padStart(2, '0');

        return `${hStr}:${mStr}:${sStr}`;
    }

    function switchScreen(screenName) {
        if (screenName === 'countdown') {
            waitScreen.classList.add('hidden');
            countdownScreen.classList.remove('hidden');
            
            // Reset button states for Countdown screen
            btnStart.disabled = false;
            btnClearCountdown.disabled = true; // "clear -> desactivado" initially
        } else {
            countdownScreen.classList.add('hidden');
            waitScreen.classList.remove('hidden');
        }
    }

    function startCountdown() {
        // Change button states: start -> desactivado; clear -> activado
        btnStart.disabled = true;
        btnClearCountdown.disabled = false;

        timerInterval = setInterval(() => {
            if (totalSeconds > 0) {
                totalSeconds--;
                timeDisplay.textContent = formatTimeFromSeconds(totalSeconds);
            } else {
                clearInterval(timerInterval);
                // Optional: Sound alarm or visual cue that time is up
                // For now, just re-enable start or auto-reset? 
                // The prompt doesn't specify what happens when it hits 0 automatically.
                // It usually stays at 00:00:00.
                btnStart.disabled = true; // Can't start 0
                btnClearCountdown.disabled = false; // Can still clear to go back
            }
        }, 1000);
    }

    function stopCountdownAndReset() {
        // Stop timer
        clearInterval(timerInterval);
        
        // Restore original input
        inputDigits = originalInputDigits;
        updateDisplay(); // Resets display to the original set time
        
        // Switch back to wait screen
        switchScreen('wait');
    }
});
