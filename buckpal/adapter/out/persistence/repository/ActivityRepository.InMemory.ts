import type { ActivityRepository } from "./ActivityRepository(RepositoryInterface)";
import type { ActivityPersistenceEntity } from "../model/ActivityPersistenceEntity(PersistenceModel)";

// In-memory 倉儲，僅用於 Demo/測試。正式環境請改為資料庫/ORM 的 repository 實作
//（書中示例為 Spring Data JPA）。
export class ActivityRepositoryInMemory implements ActivityRepository {
  private readonly store: Map<string, ActivityPersistenceEntity>;
  private nextId: number;

  constructor(initialActivities: ActivityPersistenceEntity[] = []) {
    this.store = new Map();
    this.nextId = 1;
    for (const activity of initialActivities) {
      this.save(activity);
    }
  }

  findByOwnerSince(
    ownerAccountId: string,
    since: Date
  ): ActivityPersistenceEntity[] {
    const sinceTime = since.getTime();
    return Array.from(this.store.values())
      .filter(
        activity =>
          activity.ownerAccountId === ownerAccountId &&
          activity.timestamp.getTime() >= sinceTime
      )
      .sort(
        (left, right) =>
          left.timestamp.getTime() - right.timestamp.getTime()
      );
  }

  getDepositBalanceUntil(accountId: string, until: Date): number {
    return this.sumUntil(
      until,
      activity =>
        activity.ownerAccountId === accountId &&
        activity.targetAccountId === accountId
    );
  }

  getWithdrawalBalanceUntil(accountId: string, until: Date): number {
    return this.sumUntil(
      until,
      activity =>
        activity.ownerAccountId === accountId &&
        activity.sourceAccountId === accountId
    );
  }

  save(activity: ActivityPersistenceEntity): ActivityPersistenceEntity {
    const id = activity.id ?? this.nextActivityId();
    this.reserveId(id);
    const stored: ActivityPersistenceEntity = { ...activity, id };
    this.store.set(id, stored);
    return stored;
  }

  private nextActivityId(): string {
    const id = `act-${this.nextId}`;
    this.nextId += 1;
    return id;
  }

  private reserveId(id: string): void {
    const match = /^act-(\d+)$/.exec(id);
    if (!match) return;
    const value = Number(match[1]);
    if (Number.isNaN(value)) return;
    if (value >= this.nextId) {
      this.nextId = value + 1;
    }
  }

  private sumUntil(
    until: Date,
    predicate: (activity: ActivityPersistenceEntity) => boolean
  ): number {
    const untilTime = until.getTime();
    let total = 0;
    for (const activity of this.store.values()) {
      if (activity.timestamp.getTime() >= untilTime) continue;
      if (!predicate(activity)) continue;
      total += activity.amount;
    }
    return total;
  }
}
