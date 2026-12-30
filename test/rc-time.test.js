import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rc-time.js';

test('rc-time', () => {
  assert.equal(run(['10000', '100']), '1');
});

test('rc-time rejects bad input', () => {
  assert.throws(() => run(['10000']));
});
