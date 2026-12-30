import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/speed2pace.js';

test('speed2pace', () => {
  assert.equal(run(['12']), '5:00 /km');
});

test('speed2pace rejects bad input', () => {
  assert.throws(() => run(['0']));
});
