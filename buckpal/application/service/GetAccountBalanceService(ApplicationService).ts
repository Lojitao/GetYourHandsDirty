import {
  validateGetAccountBalanceQuery,
  type GetAccountBalanceQuery,
} from "../port/in/GetAccountBalanceQuery(InputModel)";
import type { GetAccountBalanceUseCase } from "../port/in/GetAccountBalanceUseCase(InputPort)";
import type { LoadAccountPort } from "../port/out/LoadAccountPort(OutputPort)";
import type { IAccount } from "../../domain/entity/Account(Entity)";
import { getBaselineDate } from "./ActivityWindowHelper";

export class GetAccountBalanceService implements GetAccountBalanceUseCase {
  private readonly loadAccountPort: LoadAccountPort;

  constructor(loadAccountPort: LoadAccountPort) {
    this.loadAccountPort = loadAccountPort;
  }

  getAccountBalance(query: GetAccountBalanceQuery): number {
    validateGetAccountBalanceQuery(query);

    const baselineDate = getBaselineDate();
    const account = this.requireAccountExists(query.accountId, baselineDate);
    return account.calculateBalance().amount;
  }

  private requireAccountExists(
    accountId: string,
    baselineDate: Date
  ): IAccount {
    const account = this.loadAccountPort.loadAccount(accountId, baselineDate);
    if (account === null) {
      throw new Error(`Account not found: ${accountId}`);
    }
    return account;
  }

}
