import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sin.js';

test('sin', () => {
  assert.equal(run(['30']), '0.5');
  assert.equal(run(['45']), '0.7071');
});

test('sin rejects bad input', () => {
  assert.throws(() => run(['a']));
});
