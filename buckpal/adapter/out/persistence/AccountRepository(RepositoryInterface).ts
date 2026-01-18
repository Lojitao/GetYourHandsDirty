import type { IAccount } from "../../../application/domain/model/Account(Entity)";

export interface AccountSnapshot {
  id: string;
  balance: number;
}

export interface AccountRepository {
  findById(id: string): IAccount | null;
  save(account: IAccount): void;
  dump(): AccountSnapshot[];
}
