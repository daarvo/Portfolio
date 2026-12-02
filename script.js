/* Progressive enhancement only: content and navigation work without JavaScript. */
"use strict";

const currentYear = String(new Date().getFullYear());
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = currentYear;
});
