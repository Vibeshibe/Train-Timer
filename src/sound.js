const rollingProfiles = {
  "ice-3": { cutoff: 420, rate: 1.38, gain: .26 },
  "classic-electric": { cutoff: 590, rate: 1.08, gain: .32 },
  "steam-train": { cutoff: 720, rate: .83, gain: .35 },
  "br-423": { cutoff: 510, rate: 1.2, gain: .29 },
};

class JourneySounds {
  constructor() {
    this.preferences = { station: false, train: false };
    this.movingTrain = null;
    this.context = null;
  }

  configure(preferences) {
    this.preferences = preferences;
    this.updateOutputs();
  }

  unlock() {
    if (!this.preferences.station && !this.preferences.train) return;
    const Audio = window.AudioContext ?? window.webkitAudioContext;
    if (!Audio) return;
    try {
      if (!this.context) {
        this.context = new Audio();
        this.stationOutput = this.context.createGain();
        this.trainOutput = this.context.createGain();
        this.stationOutput.gain.value = 0;
        this.trainOutput.gain.value = 0;
        this.stationOutput.connect(this.context.destination);
        this.trainOutput.connect(this.context.destination);
        this.updateOutputs();
      }
      if (this.context.state === "suspended") this.context.resume().catch(() => {});
    } catch {
      // The timer remains usable if the browser cannot open an audio device.
    }
  }

  makeRollingSource() {
    const { context } = this;
    const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
    const samples = buffer.getChannelData(0);
    let rumble = 0;
    for (let i = 0; i < samples.length; i++) {
      rumble = rumble * .92 + (Math.random() * 2 - 1) * .08;
      const time = (i / context.sampleRate) % .5;
      const clack = Math.exp(-time * 90) + (time >= .13 ? Math.exp(-(time - .13) * 90) : 0);
      samples[i] = rumble * (.48 + .38 * clack);
    }
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    source.connect(filter).connect(this.trainOutput);
    this.rollingSource = source;
    this.rollingFilter = filter;
    source.start();
  }

  updateOutputs() {
    if (!this.stationOutput || !this.trainOutput) return;
    const time = this.context.currentTime;
    this.stationOutput.gain.setTargetAtTime(this.preferences.station ? .5 : 0, time, .025);

    const profile = this.preferences.train && rollingProfiles[this.movingTrain];
    if (profile) {
      if (!this.rollingSource) this.makeRollingSource();
      this.rollingSource.playbackRate.setTargetAtTime(profile.rate, time, .08);
      this.rollingFilter.frequency.setTargetAtTime(profile.cutoff, time, .08);
    }
    this.trainOutput.gain.setTargetAtTime(profile ? profile.gain : 0, time, .08);
  }

  setMoving(train) {
    if (this.movingTrain === train) return;
    this.movingTrain = train;
    this.updateOutputs();
  }

  chime(cue) {
    if (!this.preferences.station || !this.stationOutput) return;
    const { context } = this;
    const notes = cue === "depart" ? [523.25, 659.25, 783.99] : [783.99, 659.25, 523.25];
    const start = context.currentTime + .015;
    for (const [index, frequency] of notes.entries()) {
      const time = start + index * .15;
      const bell = context.createOscillator();
      const envelope = context.createGain();
      bell.type = "sine";
      bell.frequency.value = frequency;
      envelope.gain.setValueAtTime(.0001, time);
      envelope.gain.exponentialRampToValueAtTime(.18, time + .022);
      envelope.gain.exponentialRampToValueAtTime(.0001, time + .34);
      bell.connect(envelope).connect(this.stationOutput);
      bell.start(time);
      bell.stop(time + .35);
    }
  }
}

function stationCue(previous, current) {
  if (!previous || current.status === "ready" || current.status === "paused") return null;
  const changedPhase = previous.phase !== current.phase;
  if (current.status === "running" && current.phase.kind === "work"
      && (previous.status === "ready" || previous.status === "complete"
          || (changedPhase && previous.phase.kind === "break"))) return "depart";
  if ((changedPhase && current.phase.kind === "break")
      || (current.status === "complete" && previous.status === "running" && current.phase.kind === "work")) return "arrive";
  return null;
}
