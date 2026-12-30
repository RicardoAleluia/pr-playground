import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/fizzbuzz.js';

test('fizzbuzz', () => {
  assert.equal(run(['15']), '1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz');
});

test('fizzbuzz rejects bad input', () => {
  assert.throws(() => run(['0']));
});
