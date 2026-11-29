const interfaceText = {
  en: {
    journey: "Train journey",
    focusTimer: "Focus timer",
    remaining: "Time remaining",
    reset: "Reset",
    resetTimer: "Reset timer",
    displaySettings: "Settings and display",
    timer: "Timer",
    scene: "Scene",
    fullscreen: "Full screen",
    timerSettings: "Timer settings",
    closeTimer: "Close timer settings",
    timerMode: "Timer mode",
    single: "Single timer",
    sprints: "Sprints",
    sessionLength: "Session length",
    duration: "Duration",
    focus: "Focus",
    break: "Break",
    rounds: "Rounds",
    minutes: "min",
    sceneSettings: "Scene settings",
    closeScene: "Close scene settings",
    train: "Train",
    bulletTrain: "Bullet Train",
    classicElectric: "Classic Electric",
    steamTrain: "Steam Train",
    regionalTrain: "Regional Train",
    landscape: "Landscape",
    hills: "Windmill country",
    mountains: "Alpine valley",
    city: "City viaduct",
    light: "Light",
    day: "Daylight",
    cycle: "Day and night",
    night: "Night",
    dawn: "Dawn",
    dusk: "Dusk",
    weather: "Weather",
    clear: "Clear",
    rain: "Rain",
    snow: "Snow",
    fog: "Fog",
    season: "Season",
    spring: "Spring",
    summer: "Summer",
    autumn: "Autumn",
    winter: "Winter",
    readyToDepart: "Ready to depart",
    journeyComplete: "Journey complete",
    focusLeg: "Focus leg",
    atPlatform: "At the platform",
    onTheMove: "On the move",
    switchLanguage: "Switch to German",
    action: { ready: "Depart", running: "Pause", paused: "Resume", complete: "Depart again" },
    status: { ready: "Ready", paused: "Paused", complete: "Complete" },
    roundLabel: (phase, round, total) => `${phase} · Round ${round} of ${total}`,
  },
  de: {
    journey: "Zugfahrt",
    focusTimer: "Fokus-Timer",
    remaining: "Verbleibende Zeit",
    reset: "Zurücksetzen",
    resetTimer: "Timer zurücksetzen",
    displaySettings: "Einstellungen und Anzeige",
    timer: "Timer",
    scene: "Szene",
    fullscreen: "Vollbild",
    timerSettings: "Timer-Einstellungen",
    closeTimer: "Timer-Einstellungen schließen",
    timerMode: "Timer-Modus",
    single: "Einzel-Timer",
    sprints: "Sprints",
    sessionLength: "Dauer der Sitzung",
    duration: "Dauer",
    focus: "Fokus",
    break: "Pause",
    rounds: "Runden",
    minutes: "Min.",
    sceneSettings: "Szeneneinstellungen",
    closeScene: "Szeneneinstellungen schließen",
    train: "Zug",
    bulletTrain: "Schnellzug",
    classicElectric: "Klassische E-Lok",
    steamTrain: "Dampfzug",
    regionalTrain: "Regionalzug",
    landscape: "Landschaft",
    hills: "Hügelland",
    mountains: "Alpental",
    city: "Stadtviadukt",
    light: "Licht",
    day: "Tageslicht",
    cycle: "Tag und Nacht",
    night: "Nacht",
    dawn: "Morgendämmerung",
    dusk: "Abenddämmerung",
    weather: "Wetter",
    clear: "Klar",
    rain: "Regen",
    snow: "Schnee",
    fog: "Nebel",
    season: "Jahreszeit",
    spring: "Frühling",
    summer: "Sommer",
    autumn: "Herbst",
    winter: "Winter",
    readyToDepart: "Bereit zur Abfahrt",
    journeyComplete: "Fahrt abgeschlossen",
    focusLeg: "Fokuszeit",
    atPlatform: "Am Bahnsteig",
    onTheMove: "Unterwegs",
    switchLanguage: "Auf Englisch wechseln",
    action: { ready: "Losfahren", running: "Pausieren", paused: "Fortsetzen", complete: "Weiterfahren" },
    status: { ready: "Bereit", paused: "Pausiert", complete: "Abgeschlossen" },
    roundLabel: (phase, round, total) => `${phase} · Runde ${round} von ${total}`,
  },
};

const languageKey = "train-timer.language";

function currentText() {
  return interfaceText[document.documentElement.lang];
}

function setInterfaceLanguage(language) {
  document.documentElement.lang = language;
  const strings = currentText();
  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = strings[element.dataset.i18n];
  }
  for (const [source, attribute] of [["data-i18n-aria", "aria-label"], ["data-i18n-title", "title"]]) {
    for (const element of document.querySelectorAll(`[${source}]`)) {
      element.setAttribute(attribute, strings[element.getAttribute(source)]);
    }
  }

  const button = document.getElementById("language-toggle");
  const target = language === "de" ? "en" : "de";
  button.querySelector("span").textContent = target.toUpperCase();
  button.setAttribute("aria-label", strings.switchLanguage);
  button.title = strings.switchLanguage;
  button.hidden = false;
}

function restoreInterfaceLanguage() {
  try {
    return localStorage.getItem(languageKey) === "de" ? "de" : "en";
  } catch {
    return "en";
  }
}

function toggleInterfaceLanguage() {
  const language = document.documentElement.lang === "de" ? "en" : "de";
  setInterfaceLanguage(language);
  try {
    localStorage.setItem(languageKey, language);
  } catch {
    // Language switching still works when storage is unavailable.
  }
}
