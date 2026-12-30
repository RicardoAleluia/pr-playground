import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/yd2m.js';

test('yd2m', () => {
  assert.equal(run(['100']), '91.44');
});

test('yd2m rejects bad input', () => {
  assert.throws(() => run(['a']));
});
