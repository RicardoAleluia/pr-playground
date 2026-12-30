import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/one-rep-max.js';

test('one-rep-max', () => {
  assert.equal(run(['100', '6']), '120');
  assert.equal(run(['100', '1']), '100');
});

test('one-rep-max rejects bad input', () => {
  assert.throws(() => run(['100', '0']));
});
