import initialize from './dectalk.js';

let engine;
let queue = Promise.resolve();
const encoder = new TextEncoder();

function allocate(module, value) {
  const bytes = encoder.encode(value + '\0');
  const pointer = module._malloc(bytes.length);
  if (!pointer) throw new Error('Not enough memory for this word.');
  module.HEAPU8.set(bytes, pointer);
  return pointer;
}

async function synthesize({id, text, voice}) {
  let module, textPointer, filePointer;
  try {
    if (typeof text !== 'string' || text.length > 24000 || !/^\[:phoneme on\]\[[a-z0-9<>,_\s]*\]\.\s*$/.test(text) || !Number.isInteger(voice) || voice < 0 || voice > 8) {
      throw new Error('Invalid phoneme score.');
    }
    engine ||= initialize();
    module = await engine;
    textPointer = allocate(module, text);
    filePointer = allocate(module, 'out.wav');
    const result = await module._synthesize(textPointer, filePointer, voice, 150);
    if (result !== 0) throw new Error(`Voice generation failed (${result}).`);
    const wav = module.FS.readFile('out.wav').slice();
    module.FS.unlink('out.wav');
    self.postMessage({id, wav: wav.buffer}, [wav.buffer]);
  } catch (error) {
    self.postMessage({id, error: error.message || 'Could not generate sung Hebrew.'});
  } finally {
    if (textPointer) module._free(textPointer);
    if (filePointer) module._free(filePointer);
  }
}

self.onmessage = ({data}) => { queue = queue.then(() => synthesize(data)); };
