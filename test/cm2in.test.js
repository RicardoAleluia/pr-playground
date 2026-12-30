import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/cm2in.js';

test('cm2in', () => {
  assert.equal(run(['2.54']), '1');
});

test('cm2in rejects bad input', () => {
  assert.throws(() => run(['x']));
});
