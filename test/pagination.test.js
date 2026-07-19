const test = require('node:test');
const assert = require('node:assert/strict');
const { pageCount } = require('../src/pagination');

test('counts empty, exact-boundary, and partial-page totals', () => {
  assert.equal(pageCount(0, 10), 0);
  assert.equal(pageCount(20, 10), 2);
  assert.equal(pageCount(21, 10), 3);
});
