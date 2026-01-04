const { Money } = require("../../../common/Money");

class SendMoneyService {
  /**
   * @param {import("../../port/out/UpdateAccountStatePort").UpdateAccountStatePort} accountPort
   */
  constructor(accountPort) {
    this.accountPort = accountPort;
  }

  /**
   * @param {import("../../port/in/SendMoneyUseCase").SendMoneyCommand} command
   * @returns {boolean}
   */
  sendMoney(command) {
    const { sourceAccountId, targetAccountId, amount } = command;

    const source = this.accountPort.loadAccount(sourceAccountId);
    const target = this.accountPort.loadAccount(targetAccountId);

    const ok = source.sendMoneyTo(target, Money.of(amount));
    if (!ok) return false;

    this.accountPort.updateAccountState(source);
    this.accountPort.updateAccountState(target);
    return true;
  }
}

module.exports = { SendMoneyService };
