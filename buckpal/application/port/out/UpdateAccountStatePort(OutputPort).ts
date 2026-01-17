import { Account } from "../../domain/model/Account(Entity)";

/** <<interface>>Repository
 * Output Port
 */
export interface UpdateAccountStatePort {
  updateAccountState(account: Account): void;
}
