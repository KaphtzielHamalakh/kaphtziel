let audioCtx = null;
function getAudioContext() {
    if (typeof window === 'undefined') return null;
    if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
            audioCtx = new AudioContextClass();
        }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(()=>{});
    }
    return audioCtx;
}
export function playLetterTone(freq = 440) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.02, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.3);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.65);
}
export function playVowelFormant(vowelType) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(135, now);
    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass';
    f1.Q.value = 5.0;
    const f2 = ctx.createBiquadFilter();
    f2.type = 'bandpass';
    f2.Q.value = 6.0;
    const lower = vowelType.toLowerCase();
    if (lower.includes('ah') || lower.includes('kamatz') || lower.includes('patach')) {
        f1.frequency.setValueAtTime(800, now);
        f2.frequency.setValueAtTime(1200, now);
    } else if (lower.includes('eh') || lower.includes('tsere') || lower.includes('segol')) {
        f1.frequency.setValueAtTime(530, now);
        f2.frequency.setValueAtTime(1840, now);
    } else if (lower.includes('ee') || lower.includes('chirik')) {
        f1.frequency.setValueAtTime(270, now);
        f2.frequency.setValueAtTime(2290, now);
    } else if (lower.includes('oh') || lower.includes('cholam')) {
        f1.frequency.setValueAtTime(500, now);
        f2.frequency.setValueAtTime(1000, now);
    } else if (lower.includes('oo') || lower.includes('kubutz') || lower.includes('shuruk')) {
        f1.frequency.setValueAtTime(300, now);
        f2.frequency.setValueAtTime(870, now);
    } else {
        f1.frequency.setValueAtTime(500, now);
        f2.frequency.setValueAtTime(1500, now);
    }
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, now);
    masterGain.gain.linearRampToValueAtTime(0.22, now + 0.05);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    osc.connect(f1);
    osc.connect(f2);
    f1.connect(masterGain);
    f2.connect(masterGain);
    masterGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.6);
}
export function playCorrectSound() {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [
        523.25,
        659.25,
        783.99,
        1046.5
    ].forEach((freq, idx)=>{
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const startTime = now + idx * 0.07;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.18, startTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + 0.38);
    });
}
export function playIncorrectSound() {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.linearRampToValueAtTime(110, now + 0.25);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
}
export function playPickupSound() {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(987.77, now);
    osc.frequency.exponentialRampToValueAtTime(1318.51, now + 0.08);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
}
export function playStepSound() {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(60, now + 0.06);
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.07);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
}
