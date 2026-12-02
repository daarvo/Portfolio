/* Progressive enhancement only: content and navigation work without JavaScript. */
"use strict";

const currentYear = String(new Date().getFullYear());
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = currentYear;
});

const previewLinks = document.querySelectorAll("[data-image-preview]");
if (previewLinks.length && typeof HTMLDialogElement !== "undefined") {
  const viewer = document.createElement("dialog");
  viewer.className = "image-viewer";
  viewer.setAttribute("aria-labelledby", "image-viewer-title");
  const header = document.createElement("div");
  header.className = "image-viewer-header";
  const title = document.createElement("h2");
  title.id = "image-viewer-title";
  const closeButton = document.createElement("button");
  closeButton.className = "image-viewer-close";
  closeButton.type = "button";
  closeButton.textContent = "Close";
  const image = document.createElement("img");
  const original = document.createElement("a");
  original.className = "image-viewer-original";
  original.textContent = "Open full-size image";
  original.target = "_blank";
  original.rel = "noopener noreferrer";
  header.append(title, closeButton);
  viewer.append(header, image, original);
  document.body.append(viewer);
  let lastTrigger;

  previewLinks.forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      lastTrigger = link;
      title.textContent = link.dataset.previewTitle || "Project preview";
      image.alt = title.textContent;
      image.src = link.href;
      original.href = link.href;
      document.body.classList.add("viewer-open");
      viewer.showModal();
      closeButton.focus();
    });
  });
  closeButton.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    const bounds = viewer.getBoundingClientRect();
    if (event.target === viewer && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) viewer.close();
  });
  viewer.addEventListener("close", () => {
    document.body.classList.remove("viewer-open");
    lastTrigger?.focus();
  });
}
