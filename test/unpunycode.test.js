import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/unpunycode.js';

test('unpunycode', () => {
  assert.equal(run(['xn--mnchen-3ya.de']), 'münchen.de');
});

test('unpunycode rejects bad input', () => {
  assert.throws(() => run([]));
});
