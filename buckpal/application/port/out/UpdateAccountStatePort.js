/**
 * Output Port
 * @interface
 *
 * 注意：為了讓 demo 最精簡，這個 Port 同時放 load + update。
 * 實務上常拆成 LoadAccountPort / UpdateAccountStatePort 兩個。
 */
class UpdateAccountStatePort {
  /**
   * @param {string} accountId
   * @returns {import("../../domain/model/Account").Account}
   */
  loadAccount(accountId) {
    throw new Error("Not implemented");
  }

  /**
   * @param {import("../../domain/model/Account").Account} account
   * @returns {void}
   */
  updateAccountState(account) {
    throw new Error("Not implemented");
  }
}

module.exports = { UpdateAccountStatePort };
