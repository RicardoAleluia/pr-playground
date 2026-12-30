import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/sigfig.js';

test('sigfig', () => {
  assert.equal(run(['3', '123456']), '123000');
  assert.equal(run(['2', '0.012345']), '0.012');
});

test('sigfig rejects bad input', () => {
  assert.throws(() => run(['0', '5']));
});
