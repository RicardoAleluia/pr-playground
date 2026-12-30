import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/punycode.js';

test('punycode', () => {
  assert.equal(run(['münchen.de']), 'xn--mnchen-3ya.de');
});

test('punycode rejects bad input', () => {
  assert.throws(() => run([]));
});
