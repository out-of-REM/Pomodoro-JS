const display = document.getElementById("timer-display");
const start  = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");

let timer = null;
let time = 25 * 60; //25 minutes; change this later to allow users to set their own interval

const updateTimeDisplay = () => {
    let minutes = Math.floor(time / 60);
    let seconds = time%60;
    display.textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
};

//function to start timer
const startTimer = () => {
    if (!timer) {
        timer = setInterval(() => {
            time--;
            updateTimeDisplay();
            if (time === 0){
                timer = null;
                alert('Time is Up!');
            }
        }, 1000);
    }
};

//function to stop timer
const stopTimer = () => {
    clearInterval(timer);
    timer = null;
};

//function to reset timer
const resetTimer = () => {
    stopTimer();
    time = 25 * 60;
    updateTimeDisplay();
}

start.addEventListener("click", startTimer);
stop.addEventListener('click', stopTimer);
reset.addEventListener("click", resetTimer);

window.onload = updateTimeDisplay;