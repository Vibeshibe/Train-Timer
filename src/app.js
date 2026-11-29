const get = (id) => document.getElementById(id);

const form = get("timer-form");
const timerMenu = get("timer-menu");
const timerDock = document.querySelector(".timer-dock");
const fullscreenToggle = get("fullscreen-toggle");
const languageToggle = get("language-toggle");
const work = get("work-minutes");
const workLabel = get("work-label");
const rest = get("break-minutes");
const rounds = get("rounds");
const action = get("timer-action");
const reset = get("timer-reset");
const countdown = get("countdown");
const phaseLabel = get("phase-label");
const timerStatus = get("timer-status");
const durationFields = get("duration-fields");
const modeButtons = [...document.querySelectorAll("[data-mode]")];
const trainOptions = [...document.querySelectorAll('[name="train"]')];
const sceneFields = ["landscape", "lighting", "weather", "season"].map(get);
const sceneryKey = "train-timer.scenery";

const workByMode = { single: 25, sprints: 5 };
const sprintSettings = { breakMinutes: 2, rounds: 2 };
let mode = "single";
let frame = null;
let previousStatus = null;

function readSchedule() {
  return buildSchedule({
    mode,
    workSeconds: Math.round(work.valueAsNumber * 60),
    breakSeconds: Math.round(rest.valueAsNumber * 60),
    rounds: rounds.valueAsNumber,
  });
}

const timer = new JourneyTimer(readSchedule());
const sceneLabels = { progressBar: get("progress-fill"), lightingLabel: get("scene-light") };
const scene = new JourneyScene(get("scene"), sceneLabels, () => {
  scene.fitTrain();
  redraw();
});

new ResizeObserver(() => {
  timerDock.parentElement.style.setProperty("--menu-clearance", `${timerDock.offsetHeight + 14}px`);
}).observe(timerDock);

function render(snapshot) {
  const { status, phase, remainingMs } = snapshot;
  const strings = currentText();
  const atBreak = phase.kind === "break";
  const phaseMessage = mode === "sprints"
    ? strings.roundLabel(atBreak ? strings.break : strings.focus, phase.round, rounds.value)
    : strings.focusLeg;

  updateText(countdown, formatCountdown(remainingMs));
  updateText(timerStatus, strings.status[status] ?? (atBreak ? strings.atPlatform : strings.onTheMove));
  updateText(phaseLabel, status === "complete" ? strings.journeyComplete
    : status === "ready" && mode === "single" ? strings.readyToDepart : phaseMessage);
  updateText(action, strings.action[status]);
  updateText(workLabel, mode === "single" ? strings.duration : strings.focus);

  if (status !== previousStatus) {
    const locked = status === "running" || status === "paused";
    for (const button of modeButtons) button.disabled = locked;
    durationFields.disabled = locked;
    previousStatus = status;
  }
  scene.render(snapshot, timer.schedule.phases[0].endMs);
  reset.disabled = status === "ready" && !scene.hasTraveled;
}

function updateText(element, value) {
  if (element.textContent !== value) element.textContent = value;
}

function redraw() {
  const snapshot = timer.snapshot();
  render(snapshot);
  if (snapshot.status === "running" && !document.hidden && frame === null) {
    frame = requestAnimationFrame(() => {
      frame = null;
      redraw();
    });
  }
}

function applyMode() {
  for (const button of modeButtons) button.setAttribute("aria-pressed", button.dataset.mode === mode);
  const single = mode === "single";
  get("sprint-fields").hidden = single;
  rest.disabled = single;
  rounds.disabled = single;
  work.value = workByMode[mode];
  rest.value = sprintSettings.breakMinutes;
  rounds.value = sprintSettings.rounds;
}

function applySceneSettings() {
  const train = trainOptions.find(({ checked }) => checked).value;
  const settings = { train, ...Object.fromEntries(sceneFields.map(({ id, value }) => [id, value])) };
  scene.configure(settings);
  redraw();
  try {
    localStorage.setItem(sceneryKey, JSON.stringify(settings));
  } catch {
    // Settings still work when storage is unavailable.
  }
}

function restoreSceneSettings() {
  try {
    const settings = JSON.parse(localStorage.getItem(sceneryKey));
    if (!settings || typeof settings !== "object") return;
    for (const field of sceneFields) {
      if ([...field.options].some(({ value }) => value === settings[field.id])) {
        field.value = settings[field.id];
      }
    }
    if (Object.hasOwn(vehicles, settings.train)) {
      trainOptions.find(({ value }) => value === settings.train).checked = true;
    }
  } catch {
    // The default settings cover unavailable or invalid storage.
  }
}

for (const button of modeButtons) {
  button.addEventListener("click", () => {
    if (mode === button.dataset.mode) return;
    mode = button.dataset.mode;
    applyMode();
    timer.reset(readSchedule());
    redraw();
  });
}

form.addEventListener("input", () => {
  if (work.validity.valid) workByMode[mode] = work.valueAsNumber;
  if (!rest.disabled && rest.validity.valid) sprintSettings.breakMinutes = rest.valueAsNumber;
  if (!rounds.disabled && rounds.validity.valid) sprintSettings.rounds = rounds.valueAsNumber;
  if (!form.matches(":valid")) return;
  timer.reset(readSchedule());
  redraw();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const snapshot = timer.snapshot();
  const { status } = snapshot;
  if (status === "running") {
    timer.pause();
  } else {
    if (status === "ready" || status === "complete") {
      // Record the arrival even if the timer finished before the last frame.
      if (status === "complete") render(snapshot);
      timer.reset(readSchedule());
    }
    timer.start();
  }
  redraw();
  if (timerMenu.matches(":popover-open")) timerMenu.hidePopover();
});

form.addEventListener("invalid", () => {
  if (!timerMenu.matches(":popover-open")) timerMenu.showPopover();
}, true);

reset.addEventListener("click", () => {
  applyMode();
  timer.reset(readSchedule());
  scene.resetPosition();
  redraw();
});

for (const control of [...sceneFields, ...trainOptions]) {
  control.addEventListener("change", applySceneSettings);
}

languageToggle.addEventListener("click", () => {
  toggleInterfaceLanguage();
  redraw();
});

fullscreenToggle.hidden = !document.fullscreenEnabled;
fullscreenToggle.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    // The scene still fills the viewport if fullscreen is unavailable.
  }
});

document.addEventListener("fullscreenchange", () => {
  fullscreenToggle.setAttribute("aria-pressed", Boolean(document.fullscreenElement));
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden && frame !== null) {
    cancelAnimationFrame(frame);
    frame = null;
  }
  if (!document.hidden) redraw();
});

setInterfaceLanguage(restoreInterfaceLanguage());
applyMode();
restoreSceneSettings();
applySceneSettings();
