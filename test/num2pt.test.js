import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/num2pt.js';

test('num2pt', () => {
  assert.equal(run(['1986']), 'mil novecentos e oitenta e seis');
  assert.equal(run(['2021']), 'dois mil e vinte e um');
  assert.equal(run(['100']), 'cem');
});

test('num2pt rejects bad input', () => {
  assert.throws(() => run(['1000000']));
});
