import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/jaro-winkler.js';

test('jaro-winkler', () => {
  assert.equal(run(['MARTHA', 'MARHTA']), '0.9611');
  assert.equal(run(['DIXON', 'DICKSONX']), '0.8133');
  assert.equal(run(['abc', 'xyz']), '0');
});

test('jaro-winkler rejects bad input', () => {
  assert.throws(() => run(['abc']));
});
