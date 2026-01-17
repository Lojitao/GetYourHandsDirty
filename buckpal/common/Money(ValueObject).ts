export class Money {
  readonly amount: number;

  constructor(amount: number) {
    if (!Number.isInteger(amount)) {
      throw new Error("Money amount must be integer");
    }
    this.amount = amount;
    Object.freeze(this);
  }

  static of(amount: number): Money {
    return new Money(amount);
  }

  plus(other: Money): Money {
    return Money.of(this.amount + other.amount);
  }

  minus(other: Money): Money {
    return Money.of(this.amount - other.amount);
  }

  isNegative(): boolean {
    return this.amount < 0;
  }
}
