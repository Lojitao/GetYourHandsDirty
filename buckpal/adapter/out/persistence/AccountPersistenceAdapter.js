class AccountPersistenceAdapter {
  /**
   * @param {import("./SpringDataAccountRepository").SpringDataAccountRepository} repo
   */
  constructor(repo) {
    this.repo = repo;
  }

  loadAccount(accountId) {
    const acc = this.repo.findById(accountId);
    if (!acc) throw new Error(`Account not found: ${accountId}`);
    return acc;
  }

  updateAccountState(account) {
    this.repo.save(account);
  }
}

module.exports = { AccountPersistenceAdapter };
