function profileLabel(user) {
  return user.displayName == null ? 'Anonymous' : user.displayName.trim();
}

module.exports = { profileLabel };
