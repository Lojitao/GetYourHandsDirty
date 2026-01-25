import type { IAccount } from "../../../domain/entity/Account(Entity)";

/** <<interface>>Repository
 * Output Port
 */
export interface LoadAccountPort {
  loadAccount(accountId: string, baselineDate: Date): IAccount | null;
}
