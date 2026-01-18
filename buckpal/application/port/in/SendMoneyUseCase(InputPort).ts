import type { SendMoneyCommand } from "./SendMoneyCommand(InputModel)";

/**
 * Input Port (Use Case)
 */
export interface SendMoneyUseCase {
  sendMoney(command: SendMoneyCommand): boolean;
}
