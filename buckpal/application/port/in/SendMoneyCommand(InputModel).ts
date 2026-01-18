/**
 * Input Model for the "Send Money" Use Case.
 * Plain object + explicit validation to keep the contract interface-based.
 */
import {
  assertDefined,
  assertNonEmptyString,
  assertPositiveNumber,
} from "../../../common/SelfValidating(Base)";

export interface SendMoneyCommand {
  readonly sourceAccountId: string;
  readonly targetAccountId: string;
  readonly amount: number;
}

export function validateSendMoneyCommand(command: SendMoneyCommand): void {
  assertNonEmptyString(command.sourceAccountId, "sourceAccountId must not be null");
  assertNonEmptyString(command.targetAccountId, "targetAccountId must not be null");
  assertDefined(command.amount, "amount must not be null");
  assertPositiveNumber(command.amount, "amount must be greater than zero");
}
