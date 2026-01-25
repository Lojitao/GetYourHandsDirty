import type { AccountPersistenceEntity } from "../model/AccountPersistenceEntity(PersistenceModel)";

export interface AccountRepository {
  findById(id: string): AccountPersistenceEntity | null;
  save(account: AccountPersistenceEntity): void;
}
