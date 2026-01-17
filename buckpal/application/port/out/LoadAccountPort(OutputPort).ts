import { Account } from "../../domain/model/Account(Entity)";

/** <<interface>>Repository
 * Output Port
 */
export interface LoadAccountPort {
  loadAccount(accountId: string): Account | null;
}
