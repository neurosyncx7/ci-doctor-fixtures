const test = require('node:test');
const assert = require('node:assert/strict');
const { pageCount } = require('../src/pagination');

test('includes the final partial page after an exact page boundary', () => {
  assert.equal(pageCount(21, 10), 3);
});

test('counts the final page when the total is an exact multiple of the page size', () => {
  assert.equal(pageCount(20, 10), 2);
});
