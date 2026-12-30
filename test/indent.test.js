import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/indent.js';

test('indent', () => {
  assert.equal(run(['2', 'a\nb']), '  a\n  b');
});

test('indent rejects bad input', () => {
  assert.throws(() => run(['x', 'a']));
});
