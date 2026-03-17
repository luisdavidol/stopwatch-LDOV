// --- Global Utilities ---
const pad = (num, size = 2) => num.toString().padStart(size, '0');

function formatTime(ms) {
    let hours = Math.floor(ms / 3600000);
    let minutes = Math.floor((ms % 3600000) / 60000);
    let seconds = Math.floor((ms % 60000) / 1000);
    let milliseconds = ms % 1000;
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(milliseconds, 3)}`;
}

// --- Stopwatch Logic ---
let swStartTime;
let swElapsedTime = 0;
let swInterval;

const swDisplay = document.getElementById('stopwatch-display');
const swStartBtn = document.getElementById('sw-start');
const swPauseBtn = document.getElementById('sw-pause');
const swResetBtn = document.getElementById('sw-reset');

swStartBtn.addEventListener('click', () => {
    swStartTime = Date.now() - swElapsedTime;
    swInterval = setInterval(() => {
        swElapsedTime = Date.now() - swStartTime;
        swDisplay.textContent = formatTime(swElapsedTime);
    }, 10);
    swStartBtn.disabled = true;
    swPauseBtn.disabled = false;
});

swPauseBtn.addEventListener('click', () => {
    clearInterval(swInterval);
    swStartBtn.disabled = false;
    swPauseBtn.disabled = true;
});

swResetBtn.addEventListener('click', () => {
    clearInterval(swInterval);
    swElapsedTime = 0;
    swDisplay.textContent = "00:00:00.000";
    swStartBtn.disabled = false;
    swPauseBtn.disabled = true;
});

// --- Countdown Logic ---
let cdInterval;
let cdTotalSeconds = 0;

const cdDisplay = document.getElementById('countdown-display');
const cdInputs = document.getElementById('cd-inputs');
const cdStartBtn = document.getElementById('cd-start');
const cdPauseBtn = document.getElementById('cd-pause');
const cdResetBtn = document.getElementById('cd-reset');

const hInput = document.getElementById('cd-hours');
const mInput = document.getElementById('cd-mins');
const sInput = document.getElementById('cd-secs');

function updateCdDisplay() {
    let h = Math.floor(cdTotalSeconds / 3600);
    let m = Math.floor((cdTotalSeconds % 3600) / 60);
    let s = cdTotalSeconds % 60;
    cdDisplay.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
}

cdStartBtn.addEventListener('click', () => {
    if (!cdInterval) {
        if (cdTotalSeconds === 0) {
            const h = parseInt(hInput.value) || 0;
            const m = parseInt(mInput.value) || 0;
            const s = parseInt(sInput.value) || 0;
            cdTotalSeconds = (h * 3600) + (m * 60) + s;
        }
        
        if (cdTotalSeconds <= 0) return;

        cdInputs.style.display = 'none';
        cdDisplay.style.display = 'block';
        updateCdDisplay();

        cdInterval = setInterval(() => {
            cdTotalSeconds--;
            updateCdDisplay();
            if (cdTotalSeconds <= 0) {
                clearInterval(cdInterval);
                cdInterval = null;
                alert("Time's up!");
                cdResetBtn.click();
            }
        }, 1000);
    }
    cdStartBtn.disabled = true;
    cdPauseBtn.disabled = false;
});

cdPauseBtn.addEventListener('click', () => {
    clearInterval(cdInterval);
    cdInterval = null;
    cdStartBtn.disabled = false;
    cdPauseBtn.disabled = true;
});

cdResetBtn.addEventListener('click', () => {
    clearInterval(cdInterval);
    cdInterval = null;
    cdTotalSeconds = 0;
    cdInputs.style.display = 'flex';
    cdDisplay.style.display = 'none';
    hInput.value = '';
    mInput.value = '';
    sInput.value = '';
    cdStartBtn.disabled = false;
    cdPauseBtn.disabled = true;
});
