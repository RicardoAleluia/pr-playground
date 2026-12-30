import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/contrast.js';

test('contrast', () => {
  assert.equal(run(['#000000', '#ffffff']), '21.00:1 AAA');
  assert.equal(run(['#ffffff', '#ffffff']), '1.00:1 fail');
  assert.equal(run(['#777777', '#ffffff']), '4.47:1 AA large text');
});

test('contrast rejects bad input', () => {
  assert.throws(() => run(['#000000']));
});
