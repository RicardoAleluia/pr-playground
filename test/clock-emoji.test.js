import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/clock-emoji.js';

test('clock-emoji', () => {
  assert.equal(run(['15:00']), '🕒');
  assert.equal(run(['12:30']), '🕧');
});

test('clock-emoji rejects bad input', () => {
  assert.throws(() => run(['25:00']));
});
