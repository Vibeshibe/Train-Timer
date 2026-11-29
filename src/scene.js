const SCENE = { width: 1200, height: 420, railY: 309 };
const TRAIN_RAIL_Y = 93;

const vehicles = {
  "ice-3": { width: 637, lengthScale: 1.17, lampX: 627, lampY: 74, sway: .65, speed: 6 },
  "classic-electric": { width: 526, lengthScale: 1.1, lampX: 522, lampY: 69, sway: .9, speed: 3 },
  "steam-train": { width: 490, lengthScale: 1, lampX: 480, lampY: 62, sway: 1.1, speed: 1 },
  "br-423": { width: 486, lengthScale: 1.12, lampX: 481, lampY: 73.5, sway: .8, speed: 2 },
};

function timeOfDay(lighting, progress) {
  if (lighting !== "cycle") return lighting;
  if (progress < .28 || progress >= .96) return "day";
  if (progress < .47) return "dusk";
  if (progress < .82) return "night";
  return "dawn";
}

function travelAlongLeg(progress, durationMs) {
  // Integrating the acceleration curve keeps position and speed continuous across each ramp.
  const ramp = journeyRampMs(durationMs) / durationMs;
  const distance = Math.max(1380, durationMs * .046);
  const maxSpeed = distance / (1 - ramp);
  const speedAt = (ratio) => ratio ** 2 * (3 - 2 * ratio);
  const distanceAt = (ratio) => maxSpeed * ramp * ratio ** 3 * (1 - ratio / 2);

  if (progress < ramp) {
    const ratio = progress / ramp;
    return { distance, traveled: distanceAt(ratio), speed: speedAt(ratio) };
  }
  if (progress > 1 - ramp) {
    const ratio = (1 - progress) / ramp;
    return { distance, traveled: distance - distanceAt(ratio), speed: speedAt(ratio) };
  }
  return { distance, traveled: maxSpeed * (progress - ramp / 2), speed: 1 };
}

function setUse(element, id) {
  element.setAttribute("href", `#${id}`);
}

function translate(element, x) {
  element.setAttribute("transform", `translate(${x.toFixed(2)} 0)`);
}

function placePlatform(element, x, show) {
  element.style.visibility = show && Math.abs(x) < 930 ? "visible" : "hidden";
  translate(element, x);
}

class JourneyScene {
  constructor(element, { progressBar, lightingLabel }, onViewportChange) {
    this.element = element;
    const find = (id) => element.querySelector(`#${id}`);
    this.horizon = find("horizon");
    this.middle = find("middle-layer");
    this.near = find("near-layer");
    this.railBase = find("rail-base");
    this.railDetails = find("rail-details");
    this.platformCurrent = find("platform-current");
    this.platformNext = find("platform-next");
    this.trainPosition = find("train-position");
    this.train = find("train");
    this.beam = find("headlight-beam");
    this.lightingLabel = lightingLabel;
    this.progressBar = progressBar;
    this.resetPosition();
    this.reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    this.reducedMotion.addEventListener("change", onViewportChange);
    new ResizeObserver(onViewportChange).observe(element);
  }

  resetPosition() {
    this.motion = { elapsedMs: 0, round: 0, speed: 1, offset: 0, stationSpeed: 1, traveled: 0 };
  }

  restorePosition(position) {
    if (!position) return;
    const { elapsedMs, round, speed, offset, stationSpeed, traveled } = position;
    if (![elapsedMs, round, speed, offset, stationSpeed, traveled].every(Number.isFinite)) return;
    if (elapsedMs < 0 || !Number.isInteger(round) || round < 0 || speed <= 0 || stationSpeed <= 0 || traveled < 0) return;
    this.motion = { elapsedMs, round, speed, offset, stationSpeed, traveled };
  }

  get hasTraveled() {
    return this.motion.traveled > 0;
  }

  configure(settings) {
    const { landscape, train, season, weather } = settings;
    const previous = this.settings;
    this.settings = settings;
    this.element.dataset.landscape = landscape;
    this.element.dataset.season = season;
    this.element.dataset.train = train;
    this.element.dataset.weather = weather;

    if (landscape !== previous?.landscape) {
      setUse(this.horizon, `${landscape}-horizon`);
      setUse(this.railBase, `${landscape}-rail`);
      for (const platform of [this.platformCurrent, this.platformNext]) {
        platform.firstElementChild.toggleAttribute("hidden", landscape !== "city");
        setUse(platform.lastElementChild, `${landscape}-station`);
      }
      for (const [layer, suffix] of [[this.middle, "middle"], [this.near, "near"], [this.railDetails, "front"]]) {
        for (const tile of layer.children) setUse(tile, `${landscape}-${suffix}`);
      }
    }
    if (train !== previous?.train) {
      const { lampX, lampY } = vehicles[train];
      setUse(this.train, train);
      this.beam.setAttribute("d", `M${lampX} ${lampY - 2}l230 -28v65L${lampX} ${lampY + 2}Z`);
    }
    this.fitTrain();
  }

  fitTrain() {
    const { width, lengthScale } = vehicles[this.settings.train];
    const { clientWidth, clientHeight } = this.element;
    const sceneWidth = Math.min(SCENE.width, clientWidth / Math.max(clientHeight, 1) * SCENE.height);
    const trainWidth = sceneWidth * (clientWidth < 640 ? .84 : .69);
    const scale = Math.max(.1, Math.min(.88, trainWidth / (width * lengthScale)));
    const scaleX = scale * lengthScale;
    const x = (SCENE.width - width * scaleX) / 2;
    const y = SCENE.railY - TRAIN_RAIL_Y * scale;
    this.trainPosition.setAttribute("transform", `translate(${x} ${y}) scale(${scaleX} ${scale})`);

    const longestTrain = vehicles["ice-3"].width * vehicles["ice-3"].lengthScale;
    const platformScale = Math.min(1, trainWidth / longestTrain / .72);
    const center = SCENE.width / 2;
    const transform = `translate(${center} ${SCENE.railY}) scale(${platformScale}) translate(${-center} ${-SCENE.railY})`;
    const foundation = `translate(${center} 0) scale(${platformScale} 1) translate(${-center} 0)`;
    for (const platform of [this.platformCurrent, this.platformNext]) {
      platform.firstElementChild.setAttribute("transform", foundation);
      platform.lastElementChild.setAttribute("transform", transform);
    }
  }

  render(snapshot, workDurationMs) {
    const { phase, phaseElapsedMs, elapsedMs, progress, status } = snapshot;
    const { lighting, train, weather } = this.settings;
    const parked = phase.kind === "break" || status === "complete";
    const legProgress = parked ? 1 : phaseElapsedMs / workDurationMs;
    const leg = travelAlongLeg(legProgress, workDurationMs);
    const baseDistance = (phase.round - 1) * leg.distance + leg.traveled;
    const reduced = this.reducedMotion.matches;
    const { speed } = vehicles[train];
    const previous = this.motion;
    const newSession = status === "ready" || elapsedMs < previous.elapsedMs;
    // Keep the terrain aligned when the timer restarts or the rider changes trains.
    const offset = newSession
      ? previous.traveled - baseDistance * speed
      : previous.offset + baseDistance * (previous.speed - speed);
    const newLeg = newSession || phase.round !== previous.round || legProgress === 0;
    const stationSpeed = newLeg ? speed : previous.stationSpeed;
    const traveled = baseDistance * speed + offset;
    this.motion = { elapsedMs, round: phase.round, speed, offset, stationSpeed, traveled };

    translate(this.middle, reduced ? 0 : -((traveled * .23) % SCENE.width));
    translate(this.near, reduced ? 0 : -((traveled * .54) % SCENE.width));
    translate(this.railDetails, reduced ? 0 : -(traveled % SCENE.width));
    placePlatform(this.platformCurrent, -leg.traveled * stationSpeed, !reduced || legProgress === 0);
    placePlatform(this.platformNext, (leg.distance - leg.traveled) * stationSpeed, !reduced || parked);
    this.renderBodyMotion(reduced ? 0 : leg.speed, baseDistance);

    const daylight = timeOfDay(lighting, progress);
    const palette = daylight === "dawn" ? "dusk" : daylight;
    if (this.element.dataset.time !== palette) this.element.dataset.time = palette;
    const strings = currentText();
    const lightDescription = weather === "clear" ? strings[daylight] : `${strings[daylight]} · ${strings[weather]}`;
    if (this.lightingLabel.textContent !== lightDescription) this.lightingLabel.textContent = lightDescription;
    this.progressBar.style.width = `${(progress * 100).toFixed(2)}%`;
  }

  renderBodyMotion(speed, distance) {
    const { sway } = vehicles[this.settings.train];
    const motion = speed * sway;
    const bounce = motion * (.43 * Math.sin(distance * .14) + .14 * Math.sin(distance * .36));
    this.trainPosition.style.setProperty("--body-shift", `${bounce.toFixed(2)}px`);
  }
}
