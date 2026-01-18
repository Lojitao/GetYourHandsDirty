import { assertNonEmptyString } from "../../../common/SelfValidating(Base)";

export interface GetAccountBalanceQuery {
  readonly accountId: string;
}

export function validateGetAccountBalanceQuery(
  query: GetAccountBalanceQuery
): void {
  assertNonEmptyString(query.accountId, "accountId must not be null");
}
