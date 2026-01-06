import { Account } from "../../../application/domain/model/Account";
import { UpdateAccountStatePort } from "../../../application/port/out/UpdateAccountStatePort";
import { SpringDataAccountRepository } from "./SpringDataAccountRepository";

export class AccountPersistenceAdapter implements UpdateAccountStatePort {
  private readonly accountRepository: SpringDataAccountRepository;

  constructor(accountRepository: SpringDataAccountRepository) {
    this.accountRepository = accountRepository;
  }

  loadAccount(accountId: string): Account {
    const acc = this.accountRepository.findById(accountId);
    if (!acc) throw new Error(`Account not found: ${accountId}`);
    return acc;
  }

  updateAccountState(account: Account): void {
    this.accountRepository.save(account);
  }
}
