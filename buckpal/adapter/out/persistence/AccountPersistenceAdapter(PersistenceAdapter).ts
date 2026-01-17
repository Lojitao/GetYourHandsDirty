import { Account } from "../../../application/domain/model/Account(Entity)";
import { LoadAccountPort } from "../../../application/port/out/LoadAccountPort(OutputPort)";
import { UpdateAccountStatePort } from "../../../application/port/out/UpdateAccountStatePort(OutputPort)";
import { SpringDataAccountRepository } from "./SpringDataAccountRepository(RepositoryImpl)";

export class AccountPersistenceAdapter
  implements LoadAccountPort, UpdateAccountStatePort
{
  private readonly accountRepository: SpringDataAccountRepository;

  constructor(accountRepository: SpringDataAccountRepository) {
    this.accountRepository = accountRepository;
  }

  loadAccount(accountId: string): Account | null {
    return this.accountRepository.findById(accountId);
  }

  updateAccountState(account: Account): void {
    this.accountRepository.save(account);
  }
}
