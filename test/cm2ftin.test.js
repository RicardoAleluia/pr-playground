import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cm2ftin.js';

test('cm2ftin', () => {
  assert.equal(run(['180']), '5\'11"');
});

test('cm2ftin rejects bad input', () => {
  assert.throws(() => run(['a']));
});
