function statusLabel(event) {
  return String(event.status ?? '').toLowerCase();
}

module.exports = { statusLabel };
