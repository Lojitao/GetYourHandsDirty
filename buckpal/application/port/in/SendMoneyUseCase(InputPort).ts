import type { SendMoneyCommand } from "./SendMoneyCommand(InputModel)";

/**
 * 輸入埠（Use Case）：轉帳
 */
export interface SendMoneyUseCase {
  sendMoney(command: SendMoneyCommand): boolean;
}
