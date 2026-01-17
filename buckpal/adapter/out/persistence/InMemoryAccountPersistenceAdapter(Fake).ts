import { Account } from "../../../application/domain/model/Account(Entity)";
import { LoadAccountPort } from "../../../application/port/out/LoadAccountPort(OutputPort)";
import { UpdateAccountStatePort } from "../../../application/port/out/UpdateAccountStatePort(OutputPort)";

// In-memory fake for unit tests; implements output ports without IO.
export class InMemoryAccountPersistenceAdapter
  implements LoadAccountPort, UpdateAccountStatePort
{
  private readonly store: Map<string, Account>;
  private readonly updates: string[];

  constructor(initialAccounts: Account[] = []) {
    this.store = new Map();
    for (const acc of initialAccounts) {
      this.store.set(acc.id, acc);
    }
    this.updates = [];
  }

  loadAccount(accountId: string): Account | null {
    return this.store.get(accountId) || null;
  }

  updateAccountState(account: Account): void {
    this.store.set(account.id, account);
    this.updates.push(account.id);
  }

  dump(): Array<{ id: string; balance: number }> {
    return Array.from(this.store.values()).map(a => ({
      id: a.id,
      balance: a.calculateBalance().amount,
    }));
  }

  updatedAccountIds(): string[] {
    return [...this.updates];
  }
}
