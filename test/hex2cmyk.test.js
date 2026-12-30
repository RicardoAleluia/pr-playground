import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/hex2cmyk.js';

test('hex2cmyk', () => {
  assert.equal(run(['#ff8000']), 'cmyk(0%, 50%, 100%, 0%)');
});

test('hex2cmyk rejects bad input', () => {
  assert.throws(() => run(['red']));
});
