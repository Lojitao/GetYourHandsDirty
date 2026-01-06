import { SendMoneyCommand } from "./SendMoneyCommand";

/**
 * Input Port (Use Case)
 */
export interface SendMoneyUseCase {
  sendMoney(command: SendMoneyCommand): boolean;
}
