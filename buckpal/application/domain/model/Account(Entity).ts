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
    // 目前餘額 = 基準餘額 + 交易視窗的淨變動。
    return this.baselineBalance.plus(
      this.activityWindow.calculateBalance(this.id)
    );
  }

  // 提款：餘額足夠時新增一筆轉出活動。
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

  // 檢查扣款後餘額是否仍為非負數。
  mayWithdraw(money: IMoney): boolean {
    const next = this.calculateBalance().minus(money);
    return !next.isNegative();
  }

  // 入帳：新增一筆轉入活動。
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

  // 轉帳：先提款成功才會在對方帳戶入帳。
  sendMoneyTo(targetAccount: IAccount, money: IMoney): boolean {
    if (!this.withdraw(money, targetAccount.id)) return false;
    targetAccount.deposit(money, this.id);
    return true;
  }

  // 建立帳戶的便利工廠方法。
  static create(id: string, balanceInt: number): IAccount {
    return new Account(id, Money.of(balanceInt), new ActivityWindow());
  }
}
