import {
  assertNonEmptyString,
} from "../../../common/SelfValidating(Base)";

export interface SendMoneyRequest {
  readonly from: string;
  readonly to: string;
  readonly amount: string;
}

export function validateSendMoneyRequest(request: SendMoneyRequest): void {
  assertNonEmptyString(request.from, "from must not be null");
  assertNonEmptyString(request.to, "to must not be null");
  assertNonEmptyString(request.amount, "amount must not be null");
}
