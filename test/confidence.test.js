import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/confidence.js';

test('confidence', () => {
  assert.equal(run(['100', '10', '100']), '98.04 to 101.96');
});

test('confidence rejects bad input', () => {
  assert.throws(() => run(['100', '10']));
});
