// Fit a recorded /x/ without speeding it up or introducing a vowel. Keeping the
// recording's sample rate preserves the back-of-mouth resonance at every tempo.
export function fitFricative(source, sampleRate, milliseconds, targetRms) {
  const length = Math.max(1, Math.round(milliseconds * sampleRate / 1000));
  const samples = new Float32Array(length);
  const usable = Math.max(1, source.length - Math.round(sampleRate * .02));
  const start = Math.max(0, Math.floor((source.length - Math.min(length, usable)) / 2));
  let energy=0, peak=0;
  for(let i=0;i<length;i++){
    const value=source[start+i%usable]||0;
    const fade=Math.min(1,i/(sampleRate*.006),(length-1-i)/(sampleRate*.01));
    samples[i]=value*fade;energy+=samples[i]**2;peak=Math.max(peak,Math.abs(samples[i]));
  }
  const rms=Math.sqrt(energy/length);
  const gain=rms?Math.min(targetRms/rms,.25/Math.max(peak,.0001)):0;
  for(let i=0;i<length;i++)samples[i]*=gain;
  return samples;
}
