function pageCount(totalItems, pageSize) {
  if (totalItems === 0) {
    return 0;
  }

  return Math.ceil(totalItems / pageSize);
}

module.exports = { pageCount };

