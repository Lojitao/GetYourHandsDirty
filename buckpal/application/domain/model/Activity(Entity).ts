import { Money } from "../../../common/Money(ValueObject)";

export class Activity {
  readonly ownerAccountId: string;
  readonly sourceAccountId: string;
  readonly targetAccountId: string;
  readonly timestamp: Date;
  readonly money: Money;

  constructor(
    ownerAccountId: string,
    sourceAccountId: string,
    targetAccountId: string,
    timestamp: Date,
    money: Money
  ) {
    this.ownerAccountId = ownerAccountId;
    this.sourceAccountId = sourceAccountId;
    this.targetAccountId = targetAccountId;
    this.timestamp = timestamp;
    this.money = money;
  }
}
