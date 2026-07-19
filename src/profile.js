function profileLabel(user) {
  return user.displayName ? user.displayName.trim() : 'Anonymous';
}

module.exports = { profileLabel };
