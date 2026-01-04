const { Money } = require("../../../common/Money");

class Account {
  constructor(id, balance) {
    this.id = id;
    this.balance = balance; // Money
  }
  //提款(扣款)：從帳戶餘額扣掉金額（若會透支則失敗）
  withdraw(money) {// sendMoneyTo 會呼叫這裡，負責檢查是否可扣款並更新餘額
    if (!this.mayWithdraw(money)) return false;
    const next = this.balance.minus(money);
    this.balance = next;
    return true;
  }

  mayWithdraw(money) {
    const next = this.balance.minus(money);
    return !next.isNegative();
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
