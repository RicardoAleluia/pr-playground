import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/add-workdays.js';

test('add-workdays', () => {
  assert.equal(run(['2027-01-01', '1']), '2027-01-04');
  assert.equal(run(['2027-01-04', '-1']), '2027-01-01');
});

test('add-workdays rejects bad input', () => {
  assert.throws(() => run(['2027-01-01']));
});
