class SpringDataAccountRepository {
  constructor(initialAccounts = []) {
    this.store = new Map();
    for (const acc of initialAccounts) {
      this.store.set(acc.id, acc);
    }
  }

  findById(id) {
    return this.store.get(id) || null;
  }

  save(account) {
    this.store.set(account.id, account);
  }

  dump() {
    return Array.from(this.store.values()).map(a => ({
      id: a.id,
      balance: a.balance.amount,
    }));
  }
}

module.exports = { SpringDataAccountRepository };
