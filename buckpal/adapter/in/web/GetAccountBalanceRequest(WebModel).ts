import { assertNonEmptyString } from "../../../common/SelfValidating(Base)";

export interface GetAccountBalanceRequest {
  readonly accountId: string;
}

export function validateGetAccountBalanceRequest(
  request: GetAccountBalanceRequest
): void {
  assertNonEmptyString(request.accountId, "accountId must not be null");
}
