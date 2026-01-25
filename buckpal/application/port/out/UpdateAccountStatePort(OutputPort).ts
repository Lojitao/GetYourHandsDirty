import type { IAccount } from "../../domain/model/Account(Entity)";

/** <<interface>>Repository
 * Output Port
 */
export interface UpdateAccountStatePort {
  updateActivities(account: IAccount): void;
}
