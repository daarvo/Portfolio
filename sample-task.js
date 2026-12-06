"use strict";

// The public walkthrough has no account, storage or network connection.
const demo = document.querySelector("[data-walkthrough]");
if (demo) {
  const examples = {
    paint: ["Order paint samples", "Tomorrow", "Medium"],
    quote: ["Send the revised quote", "Today", "High"],
    tote: ["Photograph the new tote", "This Week", "Low"]
  };
  const find = selector => demo.querySelector(selector);
  const request = find("#request");
  const add = find("[data-add]");
  const advance = find("[data-advance]");
  const reset = find("[data-reset]");
  const stages = ["To do", "In progress", "Completed"];
  let stage = -1;
  function render() {
    const started = stage >= 0;
    request.disabled = started;
    add.hidden = started;
    find("[data-empty]").hidden = started;
    find("[data-item]").hidden = !started;
    reset.hidden = !started;
    advance.hidden = !started || stage === stages.length - 1;
    if (!started) return;
    const [title, list, priority] = examples[request.value];
    find("[data-task]").textContent = title;
    find("[data-stage]").textContent = stages[stage];
    find("[data-list]").textContent = stage === 2 ? "Moved to the completed archive" : list + " · " + priority + " priority";
    advance.textContent = stage === 0 ? "Start task" : "Mark complete";
  }
  add.addEventListener("click", () => {
    stage = 0;
    render();
    advance.focus();
  });
  advance.addEventListener("click", () => {
    stage += 1;
    render();
    if (advance.hidden) reset.focus();
  });
  reset.addEventListener("click", () => {
    stage = -1;
    render();
    request.focus();
  });
  render();
  demo.hidden = false;
}
