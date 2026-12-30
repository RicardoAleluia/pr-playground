import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/data-extenso.js';

test('data-extenso', () => {
  assert.equal(run(['2026-12-30']), '30 de dezembro de 2026');
});

test('data-extenso rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
