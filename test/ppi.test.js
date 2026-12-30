import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/ppi.js';

test('ppi', () => {
  assert.equal(run(['1920', '1080', '24']), '91.7878');
});

test('ppi rejects bad input', () => {
  assert.throws(() => run(['1920', '1080']));
});
