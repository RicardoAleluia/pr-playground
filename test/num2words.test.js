import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/num2words.js';

test('num2words', () => {
  assert.equal(run(['1342']), 'one thousand three hundred forty-two');
  assert.equal(run(['0']), 'zero');
});

test('num2words rejects bad input', () => {
  assert.throws(() => run(['1000000000']));
});
