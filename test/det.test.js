import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/det.js';

test('det', () => {
  assert.equal(run(['1,2;3,4']), '-2');
  assert.equal(run(['2,0,1;1,3,2;1,1,1']), '0');
});

test('det rejects bad input', () => {
  assert.throws(() => run(['1,2']));
});
