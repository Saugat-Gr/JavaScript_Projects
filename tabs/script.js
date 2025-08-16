"use strict";

const tabButtonsContainer = document.querySelector(".tabs-buttons");
const tabButtons = document.querySelectorAll(".tab-button");
const tabs = document.querySelectorAll(".tab");

tabButtonsContainer.addEventListener("click", function (e) {
  const clicked = e.target;

  if (!clicked.classList.contains("tab-button")) return;

  tabButtons.forEach((t) => t.classList.remove("tab-button_active"));
  clicked.classList.add("tab-button_active");

  tabs.forEach((t) => t.classList.remove("tab-active"));

  const tabData = e.target.getAttribute("data-tab");

  console.log(
    document.querySelector(`.tab--${tabData}`).classList.add("tab-active")
  );
});
