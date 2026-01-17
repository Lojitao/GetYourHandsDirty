import { Money } from "../../../common/Money(ValueObject)";
import { Activity } from "./Activity(Entity)";
import { ActivityWindow } from "./ActivityWindow(ValueObject)";

export class Account {
  id: string;
  baselineBalance: Money;
  activityWindow: ActivityWindow;

  constructor(id: string, baselineBalance: Money, activityWindow: ActivityWindow) {
    this.id = id;
    this.baselineBalance = baselineBalance;
    this.activityWindow = activityWindow;
  }

  calculateBalance(): Money {
    return this.baselineBalance.plus(
      this.activityWindow.calculateBalance(this.id)
    );
  }

  // Withdraw: add an outgoing activity if the balance allows it.
  withdraw(money: Money, targetAccountId: string): boolean {
    if (!this.mayWithdraw(money)) return false;
    const withdrawal = new Activity(
      this.id,
      this.id,
      targetAccountId,
      new Date(),
      money
    );
    this.activityWindow.addActivity(withdrawal);
    return true;
  }

  mayWithdraw(money: Money): boolean {
    const next = this.calculateBalance().minus(money);
    return !next.isNegative();
  }

  deposit(money: Money, sourceAccountId: string): void {
    const deposit = new Activity(
      this.id,
      sourceAccountId,
      this.id,
      new Date(),
      money
    );
    this.activityWindow.addActivity(deposit);
  }

  sendMoneyTo(targetAccount: Account, money: Money): boolean {
    if (!this.withdraw(money, targetAccount.id)) return false;
    targetAccount.deposit(money, this.id);
    return true;
  }

  static create(id: string, balanceInt: number): Account {
    return new Account(id, Money.of(balanceInt), new ActivityWindow());
  }
}
