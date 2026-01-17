import { Money } from "../../../common/Money(ValueObject)";
import { Activity } from "./Activity(Entity)";

export class ActivityWindow {
  private readonly activities: Activity[];

  constructor(activities: Activity[] = []) {
    this.activities = [...activities];
  }

  addActivity(activity: Activity): void {
    this.activities.push(activity);
  }

  calculateBalance(accountId: string): Money {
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
