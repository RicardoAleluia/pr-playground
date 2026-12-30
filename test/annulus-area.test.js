import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/annulus-area.js';

test('annulus-area', () => {
  assert.equal(run(['2', '1']), '9.4248');
});

test('annulus-area rejects bad input', () => {
  assert.throws(() => run(['1', '2']));
});
