import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ansi-color.js';

test('ansi-color', () => {
  assert.equal(run(['red', 'stop']), '\u001b[31mstop\u001b[0m');
});

test('ansi-color rejects bad input', () => {
  assert.throws(() => run(['pink', 'x']));
});
