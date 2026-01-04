const { Money } = require("../../../common/Money");

class SendMoneyService {
  /**
   * @param {import("../../port/out/UpdateAccountStatePort").UpdateAccountStatePort} accountPort
   */
  constructor(accountPort) {
    this.accountPort = accountPort;
  }

  /**
   * @param {import("../../port/in/SendMoneyCommand").SendMoneyCommand} command
   * @returns {boolean}
   */
  sendMoney(command) {
    const { sourceAccountId, targetAccountId, amount } = command;

    const source = this.requireAccountExists(sourceAccountId);
    const target = this.requireAccountExists(targetAccountId);

    const ok = source.sendMoneyTo(target, Money.of(amount));
    if (!ok) return false;

    this.accountPort.updateAccountState(source);
    this.accountPort.updateAccountState(target);
    return true;
  }

  requireAccountExists(accountId) {
    const account = this.accountPort.loadAccount(accountId);
    if (!account) {
      throw new Error(`Account not found: ${accountId}`);
    }
    return account;
  }
}

module.exports = { SendMoneyService };
