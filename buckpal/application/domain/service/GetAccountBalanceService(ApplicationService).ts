import {
  validateGetAccountBalanceQuery,
  type GetAccountBalanceQuery,
} from "../../port/in/GetAccountBalanceQuery(InputModel)";
import type { GetAccountBalanceUseCase } from "../../port/in/GetAccountBalanceUseCase(InputPort)";
import type { LoadAccountPort } from "../../port/out/LoadAccountPort(OutputPort)";
import type { IAccount } from "../model/Account(Entity)";

export class GetAccountBalanceService implements GetAccountBalanceUseCase {
  private readonly loadAccountPort: LoadAccountPort;

  constructor(loadAccountPort: LoadAccountPort) {
    this.loadAccountPort = loadAccountPort;
  }

  getAccountBalance(query: GetAccountBalanceQuery): number {
    validateGetAccountBalanceQuery(query);

    const account = this.requireAccountExists(query.accountId);
    return account.calculateBalance().amount;
  }

  private requireAccountExists(accountId: string): IAccount {
    const account = this.loadAccountPort.loadAccount(accountId);
    if (account === null) {
      throw new Error(`Account not found: ${accountId}`);
    }
    return account;
  }
}
