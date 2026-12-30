import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/spread.js';

test('spread', () => {
  assert.equal(run(['3', '10', '-2']), '12');
});

test('spread rejects bad input', () => {
  assert.throws(() => run([]));
});
