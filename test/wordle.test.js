import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/wordle.js';

test('wordle', () => {
  assert.equal(run(['crane', 'caper']), '🟩🟨⬛🟨🟨');
  assert.equal(run(['abbey', 'babes']), '🟨🟨🟩🟩⬛');
});

test('wordle rejects bad input', () => {
  assert.throws(() => run(['crane', 'cat']));
});
