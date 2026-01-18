import type { IAccount } from "../../../application/domain/model/Account(Entity)";
import type { LoadAccountPort } from "../../../application/port/out/LoadAccountPort(OutputPort)";
import type { UpdateAccountStatePort } from "../../../application/port/out/UpdateAccountStatePort(OutputPort)";
import type { AccountRepository } from "./AccountRepository(RepositoryInterface)";

export class AccountPersistenceAdapter
  implements LoadAccountPort, UpdateAccountStatePort
{
  private readonly accountRepository: AccountRepository;

  constructor(accountRepository: AccountRepository) {
    this.accountRepository = accountRepository;
  }

  loadAccount(accountId: string): IAccount | null {
    return this.accountRepository.findById(accountId);
  }

  updateAccountState(account: IAccount): void {
    this.accountRepository.save(account);
  }
}
