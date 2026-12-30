import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rgb565.js';

test('rgb565', () => {
  assert.equal(run(['#ff0000']), '0xf800');
  assert.equal(run(['#ffffff']), '0xffff');
});

test('rgb565 rejects bad input', () => {
  assert.throws(() => run(['red']));
});
