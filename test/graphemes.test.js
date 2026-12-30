import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/graphemes.js';

test('graphemes', () => {
  assert.equal(run(['👨\u200d👩\u200d👧 ok']), '4');
});
