import { Money } from "../../../common/Money(ValueObject)";
import {
  validateSendMoneyCommand,
  type SendMoneyCommand,
} from "../../port/in/SendMoneyCommand(InputModel)";
import type { SendMoneyUseCase } from "../../port/in/SendMoneyUseCase(InputPort)";
import type { LoadAccountPort } from "../../port/out/LoadAccountPort(OutputPort)";
import type { UpdateAccountStatePort } from "../../port/out/UpdateAccountStatePort(OutputPort)";
import type { IAccount } from "../model/Account(Entity)";
import { getBaselineDate } from "./ActivityWindowHelper";

export class SendMoneyService implements SendMoneyUseCase {
  private readonly loadAccountPort: LoadAccountPort;
  private readonly updateAccountStatePort: UpdateAccountStatePort;

  constructor(
    loadAccountPort: LoadAccountPort,
    updateAccountStatePort: UpdateAccountStatePort
  ) {
    this.loadAccountPort = loadAccountPort;
    this.updateAccountStatePort = updateAccountStatePort;
  }

  sendMoney(command: SendMoneyCommand): boolean {
    validateSendMoneyCommand(command);

    const { sourceAccountId, targetAccountId, amount } = command;
    const baselineDate = getBaselineDate();

    const source = this.requireAccountExists(sourceAccountId, baselineDate);
    const target = this.requireAccountExists(targetAccountId, baselineDate);

    const ok = source.sendMoneyTo(target, Money.of(amount));
    if (!ok) return false;

    this.updateAccountStatePort.updateActivities(source);
    this.updateAccountStatePort.updateActivities(target);
    return true;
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
