import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/leap-years.js';

test('leap-years', () => {
  assert.equal(run(['1896', '1910']), '1896 1904 1908');
  assert.equal(run(['2025', '2027']), 'none');
});

test('leap-years rejects bad input', () => {
  assert.throws(() => run(['2000']));
});
