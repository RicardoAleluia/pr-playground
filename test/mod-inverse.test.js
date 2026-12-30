import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mod-inverse.js';

test('mod-inverse', () => {
  assert.equal(run(['3', '11']), '4');
});

test('mod-inverse rejects bad input', () => {
  assert.throws(() => run(['2', '4']));
  assert.throws(() => run(['3']));
});
