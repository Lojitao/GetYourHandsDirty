/**輸入介面 
 * @typedef {Object} SendMoneyCommand
 * @property {string} sourceAccountId
 * @property {string} targetAccountId
 * @property {number} amount
 */

/**
 * Input Port (Use Case)
 * @interface
 */
class SendMoneyUseCase {
  /**
   * @param {SendMoneyCommand} command
   * @returns {boolean}
   */
  sendMoney(command) {
    throw new Error("Not implemented");
  }
}

module.exports = { SendMoneyUseCase };
