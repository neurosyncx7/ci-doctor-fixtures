function profileLabel(user) {
  return user.displayName?.trim() || 'Anonymous';
}

module.exports = { profileLabel };

