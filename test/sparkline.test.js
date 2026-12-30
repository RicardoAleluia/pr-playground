import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sparkline.js';

test('sparkline', () => {
  assert.equal(run(['0', '1', '2', '3', '4', '5', '6', '7']), '▁▂▃▄▅▆▇█');
  assert.equal(run(['5', '5']), '▁▁');
});

test('sparkline rejects bad input', () => {
  assert.throws(() => run(['a']));
});
