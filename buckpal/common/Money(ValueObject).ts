import { assertInteger } from "./SelfValidating(Base)";

export interface IMoney {
  readonly amount: number;
  plus(other: IMoney): IMoney;
  minus(other: IMoney): IMoney;
  isNegative(): boolean;
}

export class Money implements IMoney {
  readonly amount: number;

  constructor(amount: number) {
    assertInteger(amount, "Money amount must be integer");
    this.amount = amount;
    Object.freeze(this);
  }

  static of(amount: number): IMoney {
    return new Money(amount);
  }

  plus(other: IMoney): IMoney {
    return Money.of(this.amount + other.amount);
  }

  minus(other: IMoney): IMoney {
    return Money.of(this.amount - other.amount);
  }

  isNegative(): boolean {
    return this.amount < 0;
  }
}
