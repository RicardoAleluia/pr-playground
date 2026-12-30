import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/battery-life.js';

test('battery-life', () => {
  assert.equal(run(['3000', '150']), '20');
});

test('battery-life rejects bad input', () => {
  assert.throws(() => run(['3000']));
});
