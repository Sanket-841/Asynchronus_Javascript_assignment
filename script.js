async function startClock() {
    setInterval(() => {
        const presentTime = new Date();
        document.getElementById("clock").textContent = presentTime.toLocaleTimeString();
    }, 1000);
}
startClock();

let seconds = 0;
let timerRunning = false;

let totalChars = 0;
let totalWords = 0;
let totalSentences = 0;

const textArea = document.getElementById("textArea");


// timer function
async function startTimer() {
    timerRunning = true;

    const timerInterval = setInterval(() => {
        if (!timerRunning) {
            clearInterval(timerInterval);
            return;
        }

        seconds++;

        let h = String(Math.floor(seconds / 3600)).padStart(2, "0");
        let m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
        let s = String(seconds % 60).padStart(2, "0");

        document.getElementById("timer").textContent = `${h}:${m}:${s}`;
    }, 1000);
}


// updates the summary
function startStats() {
    const statsInterval = setInterval(() => {

        if (!timerRunning) {
            clearInterval(statsInterval);
            return;
        }

        if (seconds > 0) {
            document.getElementById("wps").textContent = (totalWords / seconds).toFixed(2);
            document.getElementById("cps").textContent = (totalChars / seconds).toFixed(2);
            document.getElementById("spm").textContent = ((totalSentences / seconds) * 60).toFixed(2);
        }

    }, 500);
}


// start timer when user starts typing
textArea.addEventListener("focus", () => {
    if (!timerRunning) {
        startTimer();    // async fn but we don't await it
        startStats();
    }
});


// stopping when user is out of textarea
textArea.addEventListener("blur", () => {
    timerRunning = false;
    textArea.disabled = true;
});

// tracking the typing
textArea.addEventListener("input", () => {
    const text = textArea.value;

    totalChars = text.length;
    totalWords = text.trim().split(/\s+/).filter(x => x.length > 0).length;
    totalSentences = text.split(/[.!?]/).filter(s => s.trim().length > 0).length;
});

// reset function
document.getElementById("reset").addEventListener("click", () => {
    timerRunning = false;

    seconds = 0;
    totalChars = 0;
    totalWords = 0;
    totalSentences = 0;

    document.getElementById("timer").textContent = "00:00:00";
    document.getElementById("wps").textContent = "0";
    document.getElementById("cps").textContent = "0";
    document.getElementById("spm").textContent = "0";

    textArea.value = "";
    textArea.disabled = false;
    textArea.focus();
});

