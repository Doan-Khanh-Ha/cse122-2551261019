const clockPanelEl = document.getElementById("clock-panel");
const hourTensEl = document.getElementById("hour-tens");
const hourOnesEl = document.getElementById("hour-ones");
const minuteTensEl = document.getElementById("minute-tens");
const minuteOnesEl = document.getElementById("minute-ones");
const secondTensEl = document.getElementById("second-tens");
const secondOnesEl = document.getElementById("second-ones");
const greetingEl = document.getElementById("greeting");

function setDigitImage(imgEl, digit) {
  const src = `images/0${digit}.gif`;
  if (!imgEl.getAttribute("src").endsWith(src)) {
    imgEl.src = src;
  }
}

function setDigitPair(tensEl, onesEl, value) {
  const tens = Math.floor(value / 10);
  const ones = value % 10;
  setDigitImage(tensEl, tens);
  setDigitImage(onesEl, ones);
}

function formatTwoDigits(value) {
  return String(value).padStart(2, "0");
}

function renderClock(now = new Date()) {
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  setDigitPair(hourTensEl, hourOnesEl, hours);
  setDigitPair(minuteTensEl, minuteOnesEl, minutes);
  setDigitPair(secondTensEl, secondOnesEl, seconds);

  if (clockPanelEl) {
    clockPanelEl.setAttribute(
      "aria-label",
      `Đồng hồ thời gian thực: ${formatTwoDigits(hours)}:${formatTwoDigits(minutes)}:${formatTwoDigits(seconds)}`
    );
  }
}

function getTimeGreeting(hour) {
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour <= 17) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function updateClock() {
  const now = new Date();
  renderClock(now);
  const nextGreeting = getTimeGreeting(now.getHours());
  if (greetingEl.textContent !== nextGreeting) {
    greetingEl.textContent = nextGreeting;
  }
}

updateClock();
setInterval(updateClock, 1000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    updateClock();
  }
});
