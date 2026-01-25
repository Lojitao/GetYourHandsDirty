import { Account, type IAccount } from "../../../../application/domain/model/Account(Entity)";
import { Activity, type IActivity } from "../../../../application/domain/model/Activity(Entity)";
import { ActivityWindow } from "../../../../application/domain/model/ActivityWindow(ValueObject)";
import { Money } from "../../../../common/Money(ValueObject)";
import type { AccountPersistenceEntity } from "../model/AccountPersistenceEntity(PersistenceModel)";
import type { ActivityPersistenceEntity } from "../model/ActivityPersistenceEntity(PersistenceModel)";

export interface IAccountMapper {
  mapToDomainEntity(
    account: AccountPersistenceEntity,
    activities: ActivityPersistenceEntity[],
    withdrawalBalance: number,
    depositBalance: number
  ): IAccount;
  mapToPersistenceEntity(activity: IActivity): ActivityPersistenceEntity;
}

export class AccountMapper implements IAccountMapper {
  mapToDomainEntity(
    account: AccountPersistenceEntity,
    activities: ActivityPersistenceEntity[],
    withdrawalBalance: number,
    depositBalance: number
  ): IAccount {
    const baselineBalance = Money.of(depositBalance - withdrawalBalance);
    const activityWindow = new ActivityWindow(
      activities.map(activity => this.mapToDomainActivity(activity))
    );
    return new Account(account.id, baselineBalance, activityWindow);
  }

  mapToPersistenceEntity(activity: IActivity): ActivityPersistenceEntity {
    return {
      id: activity.id ?? undefined,
      ownerAccountId: activity.ownerAccountId,
      sourceAccountId: activity.sourceAccountId,
      targetAccountId: activity.targetAccountId,
      timestamp: activity.timestamp,
      amount: activity.money.amount,
    };
  }

  private mapToDomainActivity(activity: ActivityPersistenceEntity): IActivity {
    return new Activity(
      activity.ownerAccountId,
      activity.sourceAccountId,
      activity.targetAccountId,
      activity.timestamp,
      Money.of(activity.amount),
      activity.id ?? null
    );
  }
}
