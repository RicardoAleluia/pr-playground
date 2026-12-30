import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rotate-hue.js';

test('rotate-hue', () => {
  assert.equal(run(['#ff0000', '120']), '#00ff00');
  assert.equal(run(['#ff8000', '180']), '#007fff');
});

test('rotate-hue rejects bad input', () => {
  assert.throws(() => run(['#ff0000']));
});
