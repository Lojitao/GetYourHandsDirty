const { SendMoneyCommand } = require("./SendMoneyCommand");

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
