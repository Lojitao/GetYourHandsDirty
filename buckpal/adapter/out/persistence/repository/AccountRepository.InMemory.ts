import type { AccountPersistenceEntity } from "../model/AccountPersistenceEntity(PersistenceModel)";
import type { AccountRepository } from "./AccountRepository(RepositoryInterface)";

// In-memory 倉儲，僅用於 Demo/測試。正式環境請改為資料庫/ORM 的 repository 實作
//（書中示例為 Spring Data JPA）。
export class AccountRepositoryInMemory implements AccountRepository {
  private readonly store: Map<string, AccountPersistenceEntity>;

  constructor(initialAccounts: AccountPersistenceEntity[] = []) {
    this.store = new Map();
    for (const acc of initialAccounts) {
      this.store.set(acc.id, acc);
    }
  }

  findById(id: string): AccountPersistenceEntity | null {
    return this.store.get(id) || null;
  }

  save(account: AccountPersistenceEntity): void {
    this.store.set(account.id, account);
  }
}
