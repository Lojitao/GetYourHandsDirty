import type { IAccount } from "../../../domain/entity/Account(Entity)";

/** <<interface>>Repository
 * Output Port
 */
export interface UpdateAccountStatePort {
  updateActivities(account: IAccount): void;
}
