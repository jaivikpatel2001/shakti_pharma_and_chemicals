/** Two blades meeting, then a soft bell. Made on the spot, so there is no file to load. */
export function snip(sound: AudioContext) {
  const start = sound.currentTime;
  const out = (from: AudioNode, at: number, loud: number, length: number) => {
    const gain = sound.createGain();
    gain.gain.setValueAtTime(loud, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    from.connect(gain).connect(sound.destination);
  };
  const noise = sound.createBuffer(1, sound.sampleRate * 0.2, sound.sampleRate);
  noise.getChannelData(0).forEach((_, i, samples) => (samples[i] = Math.random() * 2 - 1));
  for (const [wait, pitch, loud, length] of [[0, 5600, 0.35, 0.09], [0.08, 3600, 0.5, 0.12]]) {
    const hiss = new AudioBufferSourceNode(sound, { buffer: noise });
    const metal = new BiquadFilterNode(sound, { type: "bandpass", frequency: pitch, Q: 2.4 });
    hiss.connect(metal);
    out(metal, start + wait, loud, length);
    hiss.start(start + wait);
  }
  for (const [wait, pitch] of [[0.18, 523.25], [0.3, 659.25], [0.42, 783.99], [0.6, 1046.5]]) {
    const bell = new OscillatorNode(sound, { frequency: pitch });
    out(bell, start + wait, 0.09, 2.6);
    bell.start(start + wait);
    bell.stop(start + wait + 2.6);
  }
}
