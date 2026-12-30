import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/excel-date.js';

test('excel-date', () => {
  assert.equal(run(['2000-01-01']), '36526');
});

test('excel-date rejects bad input', () => {
  assert.throws(() => run(['1900-01-01']));
});
