const { Money } = require("../../../common/Money");

class Account {
  constructor(id, balance) {
    this.id = id;
    this.balance = balance; // Money
  }

  withdraw(money) {
    const next = this.balance.minus(money);
    if (next.isNegative()) return false;
    this.balance = next;
    return true;
  }

  deposit(money) {
    this.balance = this.balance.plus(money);
  }

  sendMoneyTo(targetAccount, money) {
    if (!this.withdraw(money)) return false;
    targetAccount.deposit(money);
    return true;
  }

  static create(id, balanceInt) {
    return new Account(id, Money.of(balanceInt));
  }
}

module.exports = { Account };
