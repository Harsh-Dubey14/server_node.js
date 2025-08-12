const bcrypt = require('bcryptjs');
function hashPasswordForDisplay(password) {
  const salt = bcrypt.genSaltSync(10);
  return bcrypt.hashSync(password, salt);
}

module.exports = { hashPasswordForDisplay };