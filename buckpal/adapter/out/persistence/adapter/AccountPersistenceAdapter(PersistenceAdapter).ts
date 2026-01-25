import type { IAccount } from "../../../../application/domain/model/Account(Entity)";
import type { LoadAccountPort } from "../../../../application/port/out/LoadAccountPort(OutputPort)";
import type { UpdateAccountStatePort } from "../../../../application/port/out/UpdateAccountStatePort(OutputPort)";
import type { IAccountMapper } from "../mapper/AccountMapper(Mapper)";
import type { AccountRepository } from "../repository/AccountRepository(RepositoryInterface)";
import type { ActivityRepository } from "../repository/ActivityRepository(RepositoryInterface)";

export class AccountPersistenceAdapter
  implements LoadAccountPort, UpdateAccountStatePort
{
  private readonly accountRepository: AccountRepository;
  private readonly activityRepository: ActivityRepository;
  private readonly accountMapper: IAccountMapper;

  constructor(
    accountRepository: AccountRepository,
    activityRepository: ActivityRepository,
    accountMapper: IAccountMapper
  ) {
    this.accountRepository = accountRepository;
    this.activityRepository = activityRepository;
    this.accountMapper = accountMapper;
  }

  loadAccount(accountId: string, baselineDate: Date): IAccount | null {
    const account = this.accountRepository.findById(accountId);
    if (account === null) return null;

    const activities = this.activityRepository.findByOwnerSince(
      accountId,
      baselineDate
    );
    const withdrawalBalance = this.activityRepository.getWithdrawalBalanceUntil(
      accountId,
      baselineDate
    );
    const depositBalance = this.activityRepository.getDepositBalanceUntil(
      accountId,
      baselineDate
    );

    return this.accountMapper.mapToDomainEntity(
      account,
      activities,
      withdrawalBalance,
      depositBalance
    );
  }

  updateActivities(account: IAccount): void {
    for (const activity of account.activityWindow.getActivities()) {
      if (activity.id !== null) continue;
      this.activityRepository.save(
        this.accountMapper.mapToPersistenceEntity(activity)
      );
    }
  }
}
