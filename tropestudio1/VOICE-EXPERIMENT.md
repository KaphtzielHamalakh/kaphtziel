# Warmer voices (experiment)

The live site and default Classic voice are unchanged. In this branch, use Chanting → Voice texture → Warmer (experimental). It works with Low and High; Tune always uses the original oscillator. Melody, octave, key, tempo, timing, consonant inventory, and pronunciation rules are unchanged. This is still a synthetic voice, with less high-harmonic energy, broader formant filters and a small amount of breath during sung vowels. It needs a listening comparison before anyone calls it better.

## Next listening test

Compare Classic and Warmer against a licensed human recording of the same verse at the same pitch and tempo. Use a phrase with a sof pasuk and a multi-note stressed syllable. Try Sephardi and Galician first with the same melody enabled, then switch melody with pronunciation held fixed. Also listen for the other five pronunciation profiles. Match loudness for comparison. Check note centers and cadence by tracking pitch; check syllables and consonants with a human listener. Keep source/rights and pronunciation profile with any recording.

For a more human result, audition small, separately sourced Hebrew syllable or vowel samples (native recordings first, then Google he-IL or ElevenLabs TTS) and drive them with the existing note-and-duration plan, preserving formants during resynthesis. A pronunciation profile must select its own verified phonemes; one Modern Israeli reading must not silently replace the other profiles. Retain a safe local fallback for phonemes missing a sample. No provider account or credentials belong in the browser. Ordinary text-to-speech is a pronunciation comparison, not the source of the chant melody.

## Automated regression

Run `node tropestudio1/tests/voice-texture.cjs` from a checkout with the base commit. The test checks the generated timeline and mocked Web Audio scheduling for all seven dialect profiles, two melody presets, two registers, and Tune mode. It does not judge audio quality.
