function profileLabel(user) {
  return typeof user.displayName === 'string' && user.displayName.trim()
    ? user.displayName.trim()
    : 'Anonymous';
}

module.exports = { profileLabel };
