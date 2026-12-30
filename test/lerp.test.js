import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/lerp.js';

test('lerp', () => {
  assert.equal(run(['10', '20', '0.25']), '12.5');
});

test('lerp rejects bad input', () => {
  assert.throws(() => run(['1', '2']));
});
