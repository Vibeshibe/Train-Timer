const get = (id) => document.getElementById(id);

const form = get("timer-form");
const timerMenu = get("timer-menu");
const timerDock = document.querySelector(".timer-dock");
const fullscreenToggle = get("fullscreen-toggle");
const languageMenu = get("language-menu");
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
const soundFields = { station: get("station-sounds"), train: get("train-sounds") };
const sceneryKey = "train-timer.scenery";
const sessionKey = "train-timer.session";
const soundsKey = "train-timer.sounds";

const workByMode = { single: 25, sprints: 5 };
const sprintSettings = { breakMinutes: 2, rounds: 2 };
let mode = "single";
let frame = null;
let backgroundTimer = null;
let previousStatus = null;
let lastSnapshot = null;

function readSchedule() {
  return buildSchedule({
    mode,
    workSeconds: Math.round(work.valueAsNumber * 60),
    breakSeconds: Math.round(rest.valueAsNumber * 60),
    rounds: rounds.valueAsNumber,
  });
}

const timer = new JourneyTimer(readSchedule());
const sounds = new JourneySounds();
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
  const previous = lastSnapshot;
  render(snapshot);
  lastSnapshot = snapshot;
  sounds.setTravel(scene.settings.train, snapshot);
  const cue = stationCue(previous, snapshot);
  if (cue) sounds.chime(cue);
  if (!previous || previous.status !== snapshot.status || previous.phase !== snapshot.phase) saveSession();
  if (backgroundTimer !== null) {
    clearTimeout(backgroundTimer);
    backgroundTimer = null;
  }
  if (snapshot.status !== "running") return;
  if (document.hidden) {
    backgroundTimer = setTimeout(redraw, snapshot.remainingMs);
  } else if (frame === null) {
    frame = requestAnimationFrame(() => {
      frame = null;
      redraw();
    });
  }
}

function readSoundControls() {
  return { station: soundFields.station.checked, train: soundFields.train.checked };
}

function restoreSoundSettings() {
  try {
    const settings = JSON.parse(localStorage.getItem(soundsKey));
    for (const [name, field] of Object.entries(soundFields)) field.checked = settings?.[name] === true;
  } catch {
    // Both sounds start muted when storage is unavailable.
  }
  sounds.configure(readSoundControls());
}

function changeSoundSettings() {
  const settings = readSoundControls();
  sounds.configure(settings);
  sounds.unlock();
  try {
    localStorage.setItem(soundsKey, JSON.stringify(settings));
  } catch {
    // Changes still apply to the current page.
  }
}

function saveSession() {
  try {
    sessionStorage.setItem(sessionKey, JSON.stringify({
      version: 1,
      mode,
      workByMode,
      sprintSettings,
      playback: timer.save(),
      position: scene.motion,
      scenery: scene.settings,
    }));
  } catch {
    // The current journey still works when storage is unavailable.
  }
}

function validSavedValue(input, value) {
  const min = Number(input.min);
  const steps = (value - min) / Number(input.step);
  return Number.isFinite(value) && value >= min && value <= Number(input.max)
    && Math.abs(steps - Math.round(steps)) < 1e-8;
}

function readSession() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(sessionKey));
    if (saved?.version !== 1) return null;
    for (const name of ["single", "sprints"]) {
      const minutes = saved.workByMode?.[name];
      if (validSavedValue(work, minutes)) workByMode[name] = minutes;
    }
    const { breakMinutes, rounds: savedRounds } = saved.sprintSettings ?? {};
    if (validSavedValue(rest, breakMinutes)) sprintSettings.breakMinutes = breakMinutes;
    if (validSavedValue(rounds, savedRounds)) sprintSettings.rounds = savedRounds;
    mode = saved.mode === "sprints" ? "sprints" : "single";
    return saved;
  } catch {
    return null;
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
}

function changeSceneSettings() {
  applySceneSettings();
  saveSession();
  try {
    localStorage.setItem(sceneryKey, JSON.stringify(scene.settings));
  } catch {
    // Settings still work when storage is unavailable.
  }
}

function restoreSceneSettings(savedScenery) {
  try {
    const settings = savedScenery ?? JSON.parse(localStorage.getItem(sceneryKey));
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
  sounds.unlock();
  const snapshot = timer.snapshot();
  const { status } = snapshot;
  if (status === "running") {
    timer.pause();
  } else {
    if (status === "ready" || status === "complete") {
      // Record the arrival even if the timer finished before the last frame.
      if (status === "complete") {
        render(snapshot);
        lastSnapshot = snapshot;
      }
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
  saveSession();
});

for (const control of [...sceneFields, ...trainOptions]) {
  control.addEventListener("change", changeSceneSettings);
}
for (const field of Object.values(soundFields)) field.addEventListener("change", changeSoundSettings);
document.addEventListener("click", () => sounds.unlock());

languageMenu.addEventListener("click", (event) => {
  const option = event.target.closest("button[data-language]");
  if (!option) return;
  saveInterfaceLanguage(option.dataset.language);
  languageMenu.hidePopover();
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
  redraw();
});
window.addEventListener("pagehide", saveSession);

setInterfaceLanguage(restoreInterfaceLanguage());
const savedSession = readSession();
applyMode();
timer.reset(readSchedule());
timer.restore(savedSession?.playback);
scene.restorePosition(savedSession?.position);
restoreSoundSettings();
restoreSceneSettings(savedSession?.scenery);
applySceneSettings();
