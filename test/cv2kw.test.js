import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cv2kw.js';

test('cv2kw', () => {
  assert.equal(run(['100']), '73.5499');
});

test('cv2kw rejects bad input', () => {
  assert.throws(() => run(['a']));
});
