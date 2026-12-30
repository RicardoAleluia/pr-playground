import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ratio.js';

test('ratio', () => {
  assert.equal(run(['1920', '1080']), '16:9');
});

test('ratio rejects bad input', () => {
  assert.throws(() => run(['1920']));
});
