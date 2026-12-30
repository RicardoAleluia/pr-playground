import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/polar.js';

test('polar', () => {
  assert.equal(run(['3,4']), '5 53.1301°');
});

test('polar rejects bad input', () => {
  assert.throws(() => run(['3']));
});
