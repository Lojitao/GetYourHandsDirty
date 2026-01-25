import { Money, type IMoney } from "../../common/Money(ValueObject)";
import type { IActivity } from "../entity/Activity(Entity)";

export interface IActivityWindow {
  addActivity(activity: IActivity): void;
  calculateBalance(accountId: string): IMoney;
  getActivities(): IActivity[];
}

export class ActivityWindow implements IActivityWindow {
  private readonly activities: IActivity[];

  constructor(activities: IActivity[] = []) {
    this.activities = [...activities];
  }

  addActivity(activity: IActivity): void {
    this.activities.push(activity);
  }

  getActivities(): IActivity[] {
    return [...this.activities];
  }

  calculateBalance(accountId: string): IMoney {
    let balance = Money.of(0);
    for (const activity of this.activities) {
      if (activity.sourceAccountId === accountId) {
        balance = balance.minus(activity.money);
      }
      if (activity.targetAccountId === accountId) {
        balance = balance.plus(activity.money);
      }
    }
    return balance;
  }
}
