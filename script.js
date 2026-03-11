const clockBtn = document.querySelector("#clock-btn");
const alarmBtn = document.querySelector("#alarm-btn");
const stopwatchBtn = document.querySelector("#stopwatch-btn");
const timerBtn = document.querySelector("#timer-btn");
const toolBtn = document.querySelectorAll(".tool-btn");

// CHANGING ACTIVE BUTTON LOGIC

toolBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    toolBtn.forEach((btn) => {
      btn.classList.remove("active");
      btn.disabled = false;
    });
    const lineSpan = document.querySelector("#line-span");
    btn.classList.add("active");
    btn.disabled = true;
    if (lineSpan && screen.width >= 600) {
      if (btn.id === "clock-btn") {
        lineSpan.style.left = "35px";
      } else if (btn.id === "alarm-btn") {
        lineSpan.style.left = "165px";
      } else if (btn.id === "stopwatch-btn") {
        lineSpan.style.left = "295px";
      } else if (btn.id === "timer-btn") {
        lineSpan.style.left = "425px";
      }
    } else {
      if (btn.id === "clock-btn") {
        lineSpan.style.left = "7px";
      } else if (btn.id === "alarm-btn") {
        lineSpan.style.left = "77px";
      } else if (btn.id === "stopwatch-btn") {
        lineSpan.style.left = "162px";
      } else if (btn.id === "timer-btn") {
        lineSpan.style.left = "247px";
      }
    }
  });
});

// TIME TOOLS LOGIC AND VARIABLES

const containerForAll = document.querySelector("#container-for-all");
const containerForToolContent = containerForAll.querySelector(
  "#container-for-tool-content",
);

function updateClock() {
  if (clockBtn.classList.contains("active")) {
    const now = new Date();

    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");

    containerForToolContent.innerHTML = `<p class="time-p">${h}:${m}:${s}</p>
  <p>UTC${now.getTimezoneOffset() < 0 ? "+" : "-"}${-now.getTimezoneOffset() / 60}</p>`;
  }
}

updateClock();
setInterval(updateClock, 1000);

clockBtn.addEventListener("click", () => {
  updateClock();
});

alarmBtn.addEventListener("click", () => {
  containerForToolContent.innerHTML = "";
  const now = new Date();
  let day = String(now.getDate()).padStart(2, "0");
  let month = String(now.getMonth() + 1).padStart(2, "0");
  let year = now.getFullYear();
  let hours = String(now.getHours()).padStart(2, "0");
  let minutes = String(now.getMinutes()).padStart(2, "0");
  containerForToolContent.insertAdjacentHTML(
    "beforeend",
    `<p class="time-p">${day}.${month}.${year}, ${hours}:${minutes}</p>
     <button class="play-and-pause-and-stop-btn" id="start-alarm-btn" disabled><svg><use href="assets/icons/play.svg"></use></svg></button>
    <input type="date" min="${year}-${month}-${day}" id="alarm-date-input">
    <input type="time" id="alarm-time-input">
    
    `,
  );

  let interval = null;
  const startAlarmBtn =
    containerForToolContent.querySelector("#start-alarm-btn");
  const alarmP = containerForToolContent.querySelector(".time-p");
  const alarmDateInput =
    containerForToolContent.querySelector("#alarm-date-input");
  const alarmTimeInput =
    containerForToolContent.querySelector("#alarm-time-input");

  alarmDateInput.addEventListener("input", () => {
    if (alarmDateInput.value && alarmTimeInput.value) {
      year = alarmDateInput.value.split("-")[0];
      month = alarmDateInput.value.split("-")[1];
      day = alarmDateInput.value.split("-")[2];
      alarmP.textContent = `${day}.${month}.${year}, ${hours}:${minutes}`;
      startAlarmBtn.disabled = false;
    }
  });

  alarmTimeInput.addEventListener("input", () => {
    if (alarmTimeInput.value && alarmDateInput.value) {
      hours = alarmTimeInput.value.split(":")[0];
      minutes = alarmTimeInput.value.split(":")[1];
      alarmP.textContent = `${day}.${month}.${year}, ${hours}:${minutes}`;
      startAlarmBtn.disabled = false;
    }
  });

  startAlarmBtn.addEventListener("click", () => {
    startAlarmBtn.disabled = true;
    interval = setInterval(() => {
      const now = new Date();

      if (
        now.getFullYear() === Number(year) &&
        now.getMonth() + 1 === Number(month) &&
        now.getDate() === Number(day) &&
        now.getHours() === Number(hours) &&
        now.getMinutes() === Number(minutes)
      ) {
        clearInterval(interval);
        const alarmSound = new Audio("assets/sounds/alarm-sound.wav");
        alarmSound.play();
        const d = String(now.getDate()).padStart(2, "0");
        const m = String(now.getMonth() + 1).padStart(2, "0");
        const h = String(now.getHours()).padStart(2, "0");
        const min = String(now.getMinutes()).padStart(2, "0");

        alarmP.textContent = `${d}.${m}.${now.getFullYear()}, ${h}:${min}`;
        alarmDateInput.value = "";
        alarmTimeInput.value = "";
        startAlarmBtn.disabled = false;
      }
    }, 1000);
  });
});

stopwatchBtn.addEventListener("click", () => {
  containerForToolContent.innerHTML = "";
  containerForToolContent.insertAdjacentHTML(
    "beforeend",
    `<p class="time-p">00:00:00:00</p>
    <p id="previous-result-p">Previous result: XX:XX:XX:XX</p> 
    <button class="play-and-pause-and-stop-btn" id="start-stopwatch-btn"><svg><use href="assets/icons/play.svg"></use></svg></button>
     `,
  );

  const stopwatchP = containerForToolContent.querySelector(".time-p");
  const previousResultP =
    containerForToolContent.querySelector("#previous-result-p");

  let hours = 0;
  let minutes = 0;
  let seconds = 0;
  let milliseconds = 0;
  let interval = null;

  function updateDisplay() {
    const hh = String(hours).padStart(2, "0");
    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");
    const ms = String(Math.floor(milliseconds / 10)).padStart(2, "0");
    stopwatchP.textContent = `${hh}:${mm}:${ss}:${ms}`;
  }

  const startStopwatchBtn = containerForToolContent.querySelector(
    "#start-stopwatch-btn",
  );
  startStopwatchBtn.addEventListener("click", () => {
    containerForToolContent.removeChild(startStopwatchBtn);
    containerForToolContent.insertAdjacentHTML(
      "beforeend",
      `
      <div>
      <button class="play-and-pause-and-stop-btn" id="pause-stopwatch-btn"><svg><use href="assets/icons/pause.svg"></use></svg></button>
      <button class="play-and-pause-and-stop-btn" id="stop-stopwatch-btn"><svg><use href="assets/icons/stop.svg"></use></svg></button>
      </div>
      `,
    );

    const pauseStopwatchBtn = containerForToolContent.querySelector(
      "#pause-stopwatch-btn",
    );
    const stopStopwatchBtn = containerForToolContent.querySelector(
      "#stop-stopwatch-btn",
    );

    interval = setInterval(() => {
      milliseconds += 10;
      if (milliseconds === 1000) {
        milliseconds = 0;
        seconds++;
      }
      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 10);

    pauseStopwatchBtn.addEventListener("click", () => {
      if (interval) {
        clearInterval(interval);
        interval = null;
        pauseStopwatchBtn.innerHTML =
          "<svg><use href='assets/icons/play.svg'></use></svg>";
      } else {
        interval = setInterval(() => {
          milliseconds += 10;
          if (milliseconds === 1000) {
            milliseconds = 0;
            seconds++;
          }
          if (seconds === 60) {
            seconds = 0;
            minutes++;
          }
          if (minutes === 60) {
            minutes = 0;
            hours++;
          }
          updateDisplay();
        }, 10);
        pauseStopwatchBtn.innerHTML =
          "<svg><use href='assets/icons/pause.svg'></use></svg>";
      }
    });

    stopStopwatchBtn.addEventListener("click", () => {
      if (interval) clearInterval(interval);
      previousResultP.textContent = `Previous result: ${stopwatchP.textContent}`;
      hours = 0;
      minutes = 0;
      seconds = 0;
      milliseconds = 0;
      updateDisplay();
      containerForToolContent.removeChild(stopStopwatchBtn.parentElement);
      containerForToolContent.insertAdjacentElement(
        "beforeend",
        startStopwatchBtn,
      );
    });
  });
});

timerBtn.addEventListener("click", () => {
  containerForToolContent.innerHTML = "";
  containerForToolContent.insertAdjacentHTML(
    "beforeend",
    `<p class="time-p">00:00</p>
   <div> <button class="timer-minutes">05:00</button>
    <button class="timer-minutes">10:00</button>
    <button class="timer-minutes">15:00</button>
    <button class="timer-minutes">30:00</button></div>
    <input type="number" min="1" max="60" id="timer-input">
    <button class="play-and-pause-and-stop-btn" id="start-timer-btn" disabled><svg><use href="assets/icons/play.svg"></use></svg></button>
    `,
  );

  let stoppedManually = false;
  let minutes = 0;
  let seconds = 0;
  let interval = null;

  function updateDisplay() {
    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");
    timerP.textContent = `${mm}:${ss}`;
  }

  const startTimerBtn =
    containerForToolContent.querySelector("#start-timer-btn");
  const timerP = containerForToolContent.querySelector(".time-p");
  const timerMinutes =
    containerForToolContent.querySelectorAll(".timer-minutes");
  const timerInput = containerForToolContent.querySelector("#timer-input");

  timerMinutes.forEach((btn) => {
    btn.addEventListener("click", () => {
      timerInput.value = "";
      timerMinutes.forEach((btn) => {
        btn.classList.remove("active");
        btn.disabled = false;
      });
      btn.classList.add("active");
      btn.disabled = true;
      timerP.textContent = btn.textContent;
      if (timerP.textContent !== "00:00") {
        startTimerBtn.disabled = false;
      }
      minutes = parseInt(timerP.textContent.split(":")[0]);
      seconds = parseInt(timerP.textContent.split(":")[1]);
    });
  });

  timerInput.addEventListener("input", () => {
    if (timerInput.value < 1) timerInput.value = 1;
    if (timerInput.value > 60) timerInput.value = 60;
    if (timerInput.value !== "") {
      timerMinutes.forEach((btn) => {
        btn.classList.remove("active");
        btn.disabled = false;
      });
      timerP.textContent = timerInput.value + ":00";
    }
    if (timerP.textContent !== "00:00") {
      startTimerBtn.disabled = false;
    }
    minutes = parseInt(timerP.textContent.split(":")[0]);
    seconds = parseInt(timerP.textContent.split(":")[1]);
  });

  startTimerBtn.addEventListener("click", () => {
    stoppedManually = false;

    containerForToolContent.removeChild(startTimerBtn);
    containerForToolContent.insertAdjacentHTML(
      "beforeend",
      `
      <div>
      <button class="play-and-pause-and-stop-btn" id="pause-timer-btn"><svg><use href="assets/icons/pause.svg"></use></svg></button>
      <button class="play-and-pause-and-stop-btn" id="stop-timer-btn"><svg><use href="assets/icons/stop.svg"></use></svg></button>
      </div>
      `,
    );

    interval = setInterval(() => {
      if (seconds === 0 && minutes > 0) {
        seconds = 60;
        minutes--;
      }
      seconds--;
      if (seconds === 0 && minutes === 0) {
        clearInterval(interval);
        timerInput.value = "";
        startTimerBtn.disabled = "true";
        containerForToolContent.removeChild(stopTimerBtn.parentElement);
        containerForToolContent.insertAdjacentElement(
          "beforeend",
          startTimerBtn,
        );
        if (!stoppedManually) {
          const timerSound = new Audio("assets/sounds/timer-sound.mp3");
          timerSound.play();
        }
      }
      updateDisplay();
    }, 1000);

    const pauseTimerBtn =
      containerForToolContent.querySelector("#pause-timer-btn");
    const stopTimerBtn =
      containerForToolContent.querySelector("#stop-timer-btn");

    pauseTimerBtn.addEventListener("click", () => {
      if (interval) {
        clearInterval(interval);
        interval = null;
        pauseTimerBtn.innerHTML =
          "<svg><use href='assets/icons/play.svg'></use></svg>";
      } else {
        interval = setInterval(() => {
          if (seconds === 0 && minutes > 0) {
            seconds = 60;
            minutes--;
            updateDisplay();
          }
          seconds--;
          if (seconds === 0 && minutes === 0) {
            clearInterval(interval);
            updateDisplay();
          }
          updateDisplay();
        }, 1000);
        pauseTimerBtn.innerHTML =
          "<svg><use href='assets/icons/pause.svg'></use></svg>";
      }
    });

    stopTimerBtn.addEventListener("click", () => {
      if (interval) clearInterval(interval);
      minutes = 0;
      seconds = 0;
      updateDisplay();
      timerInput.value = "";
      containerForToolContent.removeChild(stopTimerBtn.parentElement);
      containerForToolContent.insertAdjacentElement("beforeend", startTimerBtn);
      startTimerBtn.disabled = true;
      timerMinutes.forEach((btn) => {
        btn.classList.remove("active");
        btn.disabled = false;
      });
      stoppedManually = true;
    });
  });
});
