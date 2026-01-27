"use strict";

const hrsEl = document.querySelector(".hours");
const minsEl = document.querySelector(".mins");
const secEl = document.querySelector(".sec");

function evaluateTime() {
  const currentDateTime = new Date();
  hrsEl.textContent = currentDateTime.getHours() + ":";
  minsEl.textContent = currentDateTime.getMinutes() + ":";
  secEl.textContent = currentDateTime.getSeconds();
}

evaluateTime();

setInterval(evaluateTime, 1000);
