import {assetUrl} from './paths.js';

let worker, counter = 0, active;
const queue = [];

function fail(error) {
  worker?.terminate();
  worker = undefined;
  if (active) {
    clearTimeout(active.timer);
    active.reject(error);
    active = undefined;
  }
  for (const task of queue.splice(0)) task.reject(error);
}

function pump() {
  if (active || !queue.length) return;
  try {
    if (!worker) {
      worker = new Worker(assetUrl('voice/worker.js'), {type: 'module', name: 'TropeStudio voice'});
      worker.onmessage = ({data}) => {
        if (!active || active.id !== data.id) return;
        clearTimeout(active.timer);
        const task = active;
        active = undefined;
        if (data.error) task.reject(new Error(data.error));
        else task.resolve(data.wav);
        pump();
      };
      worker.onerror = event => { event.preventDefault(); fail(new Error('The singing engine could not start. Refresh the page, or choose Melody only.')); };
      worker.onmessageerror = () => fail(new Error('The singing engine returned an unreadable response. Please try again.'));
    }
    active = queue.shift();
    active.timer = setTimeout(() => fail(new Error('Voice generation took too long. Try a shorter selection.')), 30000);
    worker.postMessage({id: active.id, text: active.text, voice: active.voice});
  } catch (error) { fail(error); }
}

export function synthesizeVoice({text, voice}) {
  if (!globalThis.crossOriginIsolated || typeof SharedArrayBuffer === 'undefined') {
    return Promise.reject(new Error('Sung Hebrew needs a current browser with site storage enabled. Refresh this page once, or choose Melody only to continue.'));
  }
  return new Promise((resolve, reject) => {
    queue.push({id: ++counter, text, voice, resolve, reject});
    pump();
  });
}
