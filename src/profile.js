function profileLabel(user) {
  const displayName = user.displayName?.trim();
  return displayName || 'Anonymous';
}

module.exports = { profileLabel };
