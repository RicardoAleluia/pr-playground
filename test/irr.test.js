import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/irr.js';

test('irr', () => {
  assert.equal(run(['-100', '110']), '10%');
  assert.equal(run(['-100', '60', '60']), '13.07%');
});

test('irr rejects bad input', () => {
  assert.throws(() => run(['100', '100']));
});
