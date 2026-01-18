import { Money, type IMoney } from "../../../common/Money(ValueObject)";
import { Activity } from "./Activity(Entity)";
import { ActivityWindow } from "./ActivityWindow(ValueObject)";
import type { IActivityWindow } from "./ActivityWindow(ValueObject)";

export interface IAccount {
  id: string;
  baselineBalance: IMoney;
  activityWindow: IActivityWindow;
  calculateBalance(): IMoney;
  withdraw(money: IMoney, targetAccountId: string): boolean;
  mayWithdraw(money: IMoney): boolean;
  deposit(money: IMoney, sourceAccountId: string): void;
  sendMoneyTo(targetAccount: IAccount, money: IMoney): boolean;
}

export class Account implements IAccount {
  id: string;
  baselineBalance: IMoney;
  activityWindow: IActivityWindow;

  constructor(
    id: string,
    baselineBalance: IMoney,
    activityWindow: IActivityWindow
  ) {
    this.id = id;
    this.baselineBalance = baselineBalance;
    this.activityWindow = activityWindow;
  }

  calculateBalance(): IMoney {
    return this.baselineBalance.plus(
      this.activityWindow.calculateBalance(this.id)
    );
  }

  // Withdraw: add an outgoing activity if the balance allows it.
  withdraw(money: IMoney, targetAccountId: string): boolean {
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

  mayWithdraw(money: IMoney): boolean {
    const next = this.calculateBalance().minus(money);
    return !next.isNegative();
  }

  deposit(money: IMoney, sourceAccountId: string): void {
    const deposit = new Activity(
      this.id,
      sourceAccountId,
      this.id,
      new Date(),
      money
    );
    this.activityWindow.addActivity(deposit);
  }

  sendMoneyTo(targetAccount: IAccount, money: IMoney): boolean {
    if (!this.withdraw(money, targetAccount.id)) return false;
    targetAccount.deposit(money, this.id);
    return true;
  }

  static create(id: string, balanceInt: number): IAccount {
    return new Account(id, Money.of(balanceInt), new ActivityWindow());
  }
}
