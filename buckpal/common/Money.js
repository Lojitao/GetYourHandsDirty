class Money {
  constructor(amount) {
    if (!Number.isInteger(amount)) throw new Error("Money amount must be integer");
    this.amount = amount;
    Object.freeze(this);
  }
  static of(amount) { return new Money(amount); }
  plus(other) { return Money.of(this.amount + other.amount); }
  minus(other) { return Money.of(this.amount - other.amount); }
  isNegative() { return this.amount < 0; }
}
module.exports = { Money };
