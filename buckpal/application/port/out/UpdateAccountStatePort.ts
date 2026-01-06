import { Account } from "../../domain/model/Account";

/** <<interface>>Repository
 * Output Port
 *
 * 注意：為了讓 demo 最精簡，UpdateAccountStatePort 同時放 load + update。
 * 實務上常拆成 LoadAccountPort / UpdateAccountStatePort 兩個。
 */
export interface UpdateAccountStatePort {
  loadAccount(accountId: string): Account | null;
  updateAccountState(account: Account): void;
}
