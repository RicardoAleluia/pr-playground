import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cont-fraction.js';

test('cont-fraction', () => {
  assert.equal(run(['415/93']), '[4, 2, 6, 7]');
});

test('cont-fraction rejects bad input', () => {
  assert.throws(() => run(['1/0']));
});
