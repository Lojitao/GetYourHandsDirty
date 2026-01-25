import type { ActivityPersistenceEntity } from "../model/ActivityPersistenceEntity(PersistenceModel)";

export interface ActivityRepository {
  findByOwnerSince(
    ownerAccountId: string,
    since: Date
  ): ActivityPersistenceEntity[];
  getDepositBalanceUntil(accountId: string, until: Date): number;
  getWithdrawalBalanceUntil(accountId: string, until: Date): number;
  save(activity: ActivityPersistenceEntity): ActivityPersistenceEntity;
}
