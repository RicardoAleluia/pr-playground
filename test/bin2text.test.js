import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/bin2text.js';

test('bin2text', () => {
  assert.equal(run(['01001000', '01101001']), 'Hi');
});

test('bin2text rejects bad input', () => {
  assert.throws(() => run(['0101']));
});
