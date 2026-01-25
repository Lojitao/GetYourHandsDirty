import type { GetAccountBalanceQuery } from "./GetAccountBalanceQuery(InputModel)";

/**
 * 輸入埠（Use Case）：查詢帳戶餘額
 */
export interface GetAccountBalanceUseCase {
  getAccountBalance(query: GetAccountBalanceQuery): number;
}
