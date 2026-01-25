import type { IMoney } from "../../../common/Money(ValueObject)";

export interface IActivity {
  readonly id: string | null;
  readonly ownerAccountId: string;
  readonly sourceAccountId: string;
  readonly targetAccountId: string;
  readonly timestamp: Date;
  readonly money: IMoney;
}

export class Activity implements IActivity {
  readonly id: string | null;
  readonly ownerAccountId: string;
  readonly sourceAccountId: string;
  readonly targetAccountId: string;
  readonly timestamp: Date;
  readonly money: IMoney;

  constructor(
    ownerAccountId: string,
    sourceAccountId: string,
    targetAccountId: string,
    timestamp: Date,
    money: IMoney,
    id: string | null = null
  ) {
    this.id = id;
    this.ownerAccountId = ownerAccountId;
    this.sourceAccountId = sourceAccountId;
    this.targetAccountId = targetAccountId;
    this.timestamp = timestamp;
    this.money = money;
  }
}
