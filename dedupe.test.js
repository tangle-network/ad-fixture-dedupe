import assert from 'node:assert/strict';
import test from 'node:test';
import { dedupe } from './dedupe.js';

test('dedupe keeps duplicate labels in first-seen order', () => {
  assert.deepEqual(dedupe(['snare', 'kick', 'snare', 'hat', 'kick']), [
    'snare', 'kick', 'hat',
  ]);
});
