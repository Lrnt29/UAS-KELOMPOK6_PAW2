import bcrypt from 'bcryptjs'

class PasswordHelper {
  /**
   * Hash password using auto-generated salt
   * @param {string} password - Plain text password
   * @param {number} [saltRounds=10] - Number of rounds to generate salt
   * @returns {Promise<string>} Hashed password
   */
  static async hash(password, saltRounds = 10) {
    return await bcrypt.hash(password, saltRounds)
  }

  /**
   * Compare plain text password with hashed password
   * @param {string} password - Plain text password
   * @param {string} hash - Hashed password
   * @returns {Promise<boolean>} Result of comparison
   */
  static async compare(password, hash) {
    return await bcrypt.compare(password, hash)
  }
}

export { PasswordHelper }
