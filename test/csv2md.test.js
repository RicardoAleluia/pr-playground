import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/csv2md.js';

test('csv2md', () => {
  assert.equal(run(['name,city\nAna,Porto']), '| name | city |\n| --- | --- |\n| Ana | Porto |');
});

test('csv2md rejects bad input', () => {
  assert.throws(() => run(['a,b\nc']));
});
