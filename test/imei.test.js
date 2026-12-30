import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/imei.js';

test('imei', () => {
  assert.equal(run(['490154203237518']), 'valid');
  assert.equal(run(['490154203237519']), 'invalid');
});

test('imei rejects bad input', () => {
  assert.throws(() => run(['123']));
});
