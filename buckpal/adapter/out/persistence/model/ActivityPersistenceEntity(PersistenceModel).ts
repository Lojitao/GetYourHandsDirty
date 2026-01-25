export interface ActivityPersistenceEntity {
  id?: string;
  timestamp: Date;
  ownerAccountId: string;
  sourceAccountId: string;
  targetAccountId: string;
  amount: number;
}
