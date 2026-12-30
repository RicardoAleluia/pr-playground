import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mmhg2kpa.js';

test('mmhg2kpa', () => {
  assert.equal(run(['120']), '15.9987');
});

test('mmhg2kpa rejects bad input', () => {
  assert.throws(() => run(['a']));
});
