import type { GetAccountBalanceQuery } from "./GetAccountBalanceQuery(InputModel)";

/**
 * Input Port (Use Case)
 */
export interface GetAccountBalanceUseCase {
  getAccountBalance(query: GetAccountBalanceQuery): number;
}
