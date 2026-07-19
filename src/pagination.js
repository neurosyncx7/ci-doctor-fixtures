function pageCount(totalItems, pageSize) {
  return Math.ceil(totalItems / pageSize);
}

module.exports = { pageCount };
