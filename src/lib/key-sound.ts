// A short mechanical-key "thock" made with WebAudio: a filtered noise click
// for the switch and a falling sine for the keycap hitting the plate.
// Nothing is downloaded, and the AudioContext only starts after a user gesture.

const CLICK_SECONDS = 0.035;
const THUMP_SECONDS = 0.09;
const CLICK_VOLUME = 0.32;
const THUMP_VOLUME = 0.22;

type AudioWindow = Window & { webkitAudioContext?: typeof AudioContext };

let context: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (context) return context;
  const AudioConstructor =
    window.AudioContext ?? (window as AudioWindow).webkitAudioContext;
  if (!AudioConstructor) return null;
  context = new AudioConstructor();
  return context;
}

function noiseBuffer(audio: AudioContext): AudioBuffer {
  const length = Math.floor(audio.sampleRate * CLICK_SECONDS);
  const samples = Float32Array.from({ length }, (_, index) => {
    const decay = (1 - index / length) ** 3;
    return (Math.random() * 2 - 1) * decay;
  });
  const buffer = audio.createBuffer(1, length, audio.sampleRate);
  buffer.copyToChannel(samples, 0);
  return buffer;
}

/** Plays the key sound. Sound is decoration: if audio fails, the key still works. */
export function playKeyClick(): void {
  try {
    playClick();
  } catch {
    // WebAudio can be blocked or missing (old browsers, strict privacy modes).
  }
}

function playClick(): void {
  const audio = getContext();
  if (!audio) return;
  if (audio.state === "suspended") void audio.resume().catch(() => undefined);

  const start = audio.currentTime;

  const click = audio.createBufferSource();
  click.buffer = noiseBuffer(audio);
  const band = audio.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 1700 + Math.random() * 500;
  band.Q.value = 0.9;
  const clickGain = audio.createGain();
  clickGain.gain.setValueAtTime(CLICK_VOLUME, start);
  clickGain.gain.exponentialRampToValueAtTime(0.001, start + CLICK_SECONDS * 1.6);
  click.connect(band).connect(clickGain).connect(audio.destination);
  click.start(start);

  const thump = audio.createOscillator();
  thump.type = "sine";
  thump.frequency.setValueAtTime(190, start);
  thump.frequency.exponentialRampToValueAtTime(70, start + THUMP_SECONDS * 0.7);
  const thumpGain = audio.createGain();
  thumpGain.gain.setValueAtTime(THUMP_VOLUME, start);
  thumpGain.gain.exponentialRampToValueAtTime(0.001, start + THUMP_SECONDS);
  thump.connect(thumpGain).connect(audio.destination);
  thump.start(start);
  thump.stop(start + THUMP_SECONDS);
}
