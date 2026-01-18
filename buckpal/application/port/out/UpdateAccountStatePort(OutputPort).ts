import type { IAccount } from "../../domain/model/Account(Entity)";

/** <<interface>>Repository
 * Output Port
 */
export interface UpdateAccountStatePort {
  updateAccountState(account: IAccount): void;
}
