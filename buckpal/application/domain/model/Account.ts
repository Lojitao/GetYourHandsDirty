import { Money } from "../../../common/Money";

export class Account {
  id: string;
  balance: Money;

  constructor(id: string, balance: Money) {
    this.id = id;
    this.balance = balance;
  }

  // 提款(扣款)：從帳戶餘額扣掉金額（若會透支則失敗）
  withdraw(money: Money): boolean {
    // sendMoneyTo 會呼叫這裡，負責檢查是否可扣款並更新餘額
    if (!this.mayWithdraw(money)) return false;
    const next = this.balance.minus(money);
    this.balance = next;
    return true;
  }

  mayWithdraw(money: Money): boolean {
    const next = this.balance.minus(money);
    return !next.isNegative();
  }

  deposit(money: Money): void {
    this.balance = this.balance.plus(money);
  }

  sendMoneyTo(targetAccount: Account, money: Money): boolean {
    if (!this.withdraw(money)) return false;
    targetAccount.deposit(money);
    return true;
  }

  static create(id: string, balanceInt: number): Account {
    return new Account(id, Money.of(balanceInt));
  }
}
