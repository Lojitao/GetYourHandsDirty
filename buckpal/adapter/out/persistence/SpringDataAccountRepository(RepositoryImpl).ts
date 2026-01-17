import { Account } from "../../../application/domain/model/Account(Entity)";

export class SpringDataAccountRepository {
  private readonly store: Map<string, Account>;

  constructor(initialAccounts: Account[] = []) {
    this.store = new Map();
    for (const acc of initialAccounts) {
      this.store.set(acc.id, acc);
    }
  }

  findById(id: string): Account | null {
    return this.store.get(id) || null;
  }

  save(account: Account): void {
    this.store.set(account.id, account);
  }

  dump(): Array<{ id: string; balance: number }> {
    return Array.from(this.store.values()).map(a => ({
      id: a.id,
      balance: a.calculateBalance().amount,
    }));
  }
}
