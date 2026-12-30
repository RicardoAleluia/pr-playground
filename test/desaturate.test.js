import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/desaturate.js';

test('desaturate', () => {
  assert.equal(run(['#ff0000', '100']), '#808080');
  assert.equal(run(['#ff0000', '0']), '#ff0000');
});

test('desaturate rejects bad input', () => {
  assert.throws(() => run(['#ff0000']));
});
