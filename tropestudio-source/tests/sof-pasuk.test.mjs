import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {wordsForVerses, melodyFor} from '../src/engine.js';

const json = path => JSON.parse(readFileSync(new URL('../public/data/' + path, import.meta.url), 'utf8'));
const systems = json('systems.json');
const profile = json('pronunciation.json')['U.S. Sephardi'];
const settings = {special: false, elision: false};
const genesis = json('books/GEN.json');
function load(...ranges) {
  return ranges.flatMap(([first, last, endings = {}]) => {
    const verses = genesis.verses.slice(
      genesis.verses.findIndex(v => v.ref === first),
      genesis.verses.findIndex(v => v.ref === last) + 1,
    );
    const words = wordsForVerses(verses, profile, settings);
    Object.assign(words.at(-1), endings);
    return words;
  });
}
function cadence(words, ref, id = '09') {
  const i = words.findIndex(w => w.ref === ref && w.last);
  assert.ok(i >= 0, 'Missing verse ' + ref);
  const system = systems.find(s => s.id === id);
  const {context, notes} = melodyFor(words, i, system, settings);
  return {aliyah: context.end_of_aliyah, book: context.end_of_book, chapter: context.end_of_chapter, notes: notes.map(n => n.pitch?.name)};
}

test('Binder ordinary sof pasuk is unchanged when a verse is loaded alone', () => {
  const excerpt = load(['GEN6:9', 'GEN6:9']);
  const longer = load(['GEN6:9', 'GEN6:10']);
  const short = cadence(excerpt, 'GEN6:9');
  assert.deepEqual(short, cadence(longer, 'GEN6:9'));
  assert.equal(short.aliyah, false);
  assert.deepEqual(short.notes, ['G4', 'F4', 'C4']);
  assert.deepEqual(cadence(excerpt, 'GEN6:9', '10').notes, ['G4', 'A4', 'F4']);
});

test('catalog-marked aliyot retain the ending cadence across a full reading', () => {
  const words = load(['GEN6:9', 'GEN6:22', {endAliyah: true}], ['GEN7:1', 'GEN7:16', {endAliyah: true}]);
  assert.equal(cadence(words, 'GEN6:9').aliyah, false);
  for (const ref of ['GEN6:22', 'GEN7:16']) {
    const result = cadence(words, ref);
    assert.equal(result.aliyah, true);
    assert.deepEqual(result.notes, ['A4', 'G4', 'D4']);
  }
  assert.ok(words.some((w, i) => w.ref === 'GEN6:22' && !w.last && w.group === 'SILLUQ'
    && melodyFor(words, i, systems.find(s => s.id === '09'), settings).context.end_of_aliyah));
});

test('a real chapter or book ending keeps its own context without becoming an aliyah', () => {
  const words = load(['GEN50:26', 'GEN50:26', {endBook: true, endChapter: true}]);
  const result = cadence(words, 'GEN50:26');
  assert.equal(result.aliyah, false);
  assert.equal(result.chapter, true);
  assert.equal(result.book, true);
});
