// --- UTILIDADES ---
// Añade un cero a la izquierda si el número es menor a 10
const pad = (num, size = 2) => num.toString().padStart(size, '0');

// Formatea milisegundos a HH:MM:SS.mmm
function formatFullTime(ms) {
    let h = Math.floor(ms / 3600000);
    let m = Math.floor((ms % 3600000) / 60000);
    let s = Math.floor((ms % 60000) / 1000);
    let mss = ms % 1000;
    return `${pad(h)}:${pad(m)}:${pad(s)}.${pad(mss, 3)}`;
}

// --- LÓGICA DEL CRONÓMETRO ---
let swStartTime, swElapsedTime = 0, swInterval;
const swDisplay = document.getElementById('stopwatch-display');
const swStartBtn = document.getElementById('sw-start');
const swPauseBtn = document.getElementById('sw-pause');

swStartBtn.addEventListener('click', () => {
    swStartTime = Date.now() - swElapsedTime;
    swInterval = setInterval(() => {
        swElapsedTime = Date.now() - swStartTime;
        swDisplay.textContent = formatFullTime(swElapsedTime);
    }, 10); // Actualiza cada 10ms para precisión de milisegundos
    toggleButtons(swStartBtn, swPauseBtn, true);
});

swPauseBtn.addEventListener('click', () => {
    clearInterval(swInterval);
    toggleButtons(swStartBtn, swPauseBtn, false);
});

document.getElementById('sw-reset').addEventListener('click', () => {
    clearInterval(swInterval);
    swElapsedTime = 0;
    swDisplay.textContent = "00:00:00.000";
    toggleButtons(swStartBtn, swPauseBtn, false);
});

// --- LÓGICA DE LA CUENTA REGRESIVA ---
let cdTotalSeconds = 0, cdInterval;
const cdDisplay = document.getElementById('countdown-display');
const cdInputs = document.getElementById('cd-inputs');
const cdStartBtn = document.getElementById('cd-start');
const cdPauseBtn = document.getElementById('cd-pause');

cdStartBtn.addEventListener('click', () => {
    // Si es una nueva cuenta, leemos los inputs
    if (cdTotalSeconds <= 0) {
        const h = parseInt(document.getElementById('cd-hours').value) || 0;
        const m = parseInt(document.getElementById('cd-mins').value) || 0;
        const s = parseInt(document.getElementById('cd-secs').value) || 0;
        cdTotalSeconds = (h * 3600) + (m * 60) + s;
    }

    if (cdTotalSeconds <= 0) return alert("Ingresa un tiempo válido");

    cdInputs.style.display = 'none';
    cdDisplay.style.display = 'block';
    
    cdInterval = setInterval(() => {
        cdTotalSeconds--;
        updateCountdownDisplay();
        if (cdTotalSeconds <= 0) {
            clearInterval(cdInterval);
            alert("¡Tiempo cumplido!");
            resetCountdown();
        }
    }, 1000);
    toggleButtons(cdStartBtn, cdPauseBtn, true);
});

cdPauseBtn.addEventListener('click', () => {
    clearInterval(cdInterval);
    toggleButtons(cdStartBtn, cdPauseBtn, false);
});

document.getElementById('cd-reset').addEventListener('click', resetCountdown);

function updateCountdownDisplay() {
    let h = Math.floor(cdTotalSeconds / 3600);
    let m = Math.floor((cdTotalSeconds % 3600) / 60);
    let s = cdTotalSeconds % 60;
    cdDisplay.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
}

function resetCountdown() {
    clearInterval(cdInterval);
    cdTotalSeconds = 0;
    cdInputs.style.display = 'flex';
    cdDisplay.style.display = 'none';
    document.querySelectorAll('#cd-inputs input').forEach(i => i.value = '');
    toggleButtons(cdStartBtn, cdPauseBtn, false);
}

// Auxiliar para habilitar/deshabilitar botones
function toggleButtons(start, pause, isRunning) {
    start.disabled = isRunning;
    pause.disabled = !isRunning;
}
