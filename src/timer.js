function journeyRampMs(durationMs) {
  return Math.min(durationMs * .22, 9_000);
}

function buildSchedule({ mode, workSeconds, breakSeconds, rounds }) {
  const phases = [];
  let totalMs = 0;

  function addPhase(kind, seconds, round) {
    const startMs = totalMs;
    totalMs += seconds * 1000;
    phases.push({ kind, round, startMs, endMs: totalMs });
  }

  if (mode === "single") {
    addPhase("work", workSeconds, 1);
  } else {
    for (let round = 1; round <= rounds; round++) {
      addPhase("work", workSeconds, round);
      addPhase("break", breakSeconds, round);
    }
  }

  return { phases, totalMs };
}

class JourneyTimer {
  constructor(schedule, now = Date.now) {
    this.now = now;
    this.reset(schedule);
  }

  reset(schedule) {
    this.schedule = schedule;
    this.elapsedBeforeStart = 0;
    this.startedAt = null;
    this.hasStarted = false;
  }

  start() {
    if (this.snapshot().status === "complete") this.reset(this.schedule);
    this.startedAt ??= this.now();
    this.hasStarted = true;
  }

  pause() {
    this.elapsedBeforeStart = this.elapsed();
    this.startedAt = null;
  }

  save() {
    return {
      elapsedBeforeStart: this.elapsedBeforeStart,
      startedAt: this.startedAt,
      hasStarted: this.hasStarted,
    };
  }

  restore(state) {
    if (!state || typeof state.hasStarted !== "boolean") return;
    const { elapsedBeforeStart, startedAt, hasStarted } = state;
    if (!Number.isFinite(elapsedBeforeStart) || elapsedBeforeStart < 0 || elapsedBeforeStart > this.schedule.totalMs) return;
    if (startedAt !== null && (!Number.isFinite(startedAt) || startedAt < 0)) return;
    if (!hasStarted && (startedAt !== null || elapsedBeforeStart !== 0)) return;
    this.elapsedBeforeStart = elapsedBeforeStart;
    this.startedAt = startedAt;
    this.hasStarted = hasStarted;
  }

  elapsed() {
    const runningTime = this.startedAt === null ? 0 : Math.max(0, this.now() - this.startedAt);
    return Math.min(this.elapsedBeforeStart + runningTime, this.schedule.totalMs);
  }

  snapshot() {
    const { phases, totalMs } = this.schedule;
    const elapsedMs = this.elapsed();
    const phase = phases.find(({ endMs }) => elapsedMs < endMs) ?? phases.at(-1);
    const complete = elapsedMs === totalMs;
    let status = "ready";
    if (complete) status = "complete";
    else if (this.startedAt !== null) status = "running";
    else if (this.hasStarted) status = "paused";

    return {
      status,
      phase,
      elapsedMs,
      phaseElapsedMs: elapsedMs - phase.startMs,
      remainingMs: phase.endMs - elapsedMs,
      progress: elapsedMs / totalMs,
    };
  }
}

function formatCountdown(milliseconds) {
  const totalSeconds = Math.ceil(milliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
