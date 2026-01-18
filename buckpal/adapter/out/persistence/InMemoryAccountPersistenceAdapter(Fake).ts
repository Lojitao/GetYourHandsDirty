import type { IAccount } from "../../../application/domain/model/Account(Entity)";
import type { LoadAccountPort } from "../../../application/port/out/LoadAccountPort(OutputPort)";
import type { UpdateAccountStatePort } from "../../../application/port/out/UpdateAccountStatePort(OutputPort)";
import type { AccountSnapshot } from "./AccountRepository(RepositoryInterface)";

// In-memory fake for unit tests; implements output ports without IO.
export class InMemoryAccountPersistenceAdapter
  implements LoadAccountPort, UpdateAccountStatePort
{
  private readonly store: Map<string, IAccount>;
  private readonly updates: string[];

  constructor(initialAccounts: IAccount[] = []) {
    this.store = new Map();
    for (const acc of initialAccounts) {
      this.store.set(acc.id, acc);
    }
    this.updates = [];
  }

  loadAccount(accountId: string): IAccount | null {
    return this.store.get(accountId) || null;
  }

  updateAccountState(account: IAccount): void {
    this.store.set(account.id, account);
    this.updates.push(account.id);
  }

  // 取得目前帳戶的快照資料，方便 Demo 或測試檢視。
  dump(): AccountSnapshot[] {
    return Array.from(this.store.values()).map(a => ({
      id: a.id,
      balance: a.calculateBalance().amount,
    }));
  }

  updatedAccountIds(): string[] {
    return [...this.updates];
  }
}
