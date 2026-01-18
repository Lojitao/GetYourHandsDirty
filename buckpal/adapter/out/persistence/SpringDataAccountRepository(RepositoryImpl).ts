import type { IAccount } from "../../../application/domain/model/Account(Entity)";
import type {
  AccountRepository,
  AccountSnapshot,
} from "./AccountRepository(RepositoryInterface)";

export class SpringDataAccountRepository implements AccountRepository {
  private readonly store: Map<string, IAccount>;

  constructor(initialAccounts: IAccount[] = []) {
    this.store = new Map();
    for (const acc of initialAccounts) {
      this.store.set(acc.id, acc);
    }
  }

  findById(id: string): IAccount | null {
    return this.store.get(id) || null;
  }

  save(account: IAccount): void {
    this.store.set(account.id, account);
  }

  // 取得目前帳戶的快照資料，方便 Demo 或測試檢視。
  dump(): AccountSnapshot[] {
    return Array.from(this.store.values()).map(a => ({
      id: a.id,
      balance: a.calculateBalance().amount,
    }));
  }
}
