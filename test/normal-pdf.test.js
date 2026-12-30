import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/normal-pdf.js';

test('normal-pdf', () => {
  assert.equal(run(['0']), '0.398942');
  assert.equal(run(['1']), '0.241971');
});

test('normal-pdf rejects bad input', () => {
  assert.throws(() => run(['0', '0', '0']));
});
