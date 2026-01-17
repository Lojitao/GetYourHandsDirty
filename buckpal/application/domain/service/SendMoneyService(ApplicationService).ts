import { Money } from "../../../common/Money(ValueObject)";
import { SendMoneyCommand } from "../../port/in/SendMoneyCommand(InputModel)";
import { SendMoneyUseCase } from "../../port/in/SendMoneyUseCase(InputPort)";
import { LoadAccountPort } from "../../port/out/LoadAccountPort(OutputPort)";
import { UpdateAccountStatePort } from "../../port/out/UpdateAccountStatePort(OutputPort)";
import { Account } from "../model/Account(Entity)";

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
    const { sourceAccountId, targetAccountId, amount } = command;

    const source = this.requireAccountExists(sourceAccountId);
    const target = this.requireAccountExists(targetAccountId);

    const ok = source.sendMoneyTo(target, Money.of(amount));
    if (!ok) return false;

    this.updateAccountStatePort.updateAccountState(source);
    this.updateAccountStatePort.updateAccountState(target);
    return true;
  }

  private requireAccountExists(accountId: string): Account {
    const account = this.loadAccountPort.loadAccount(accountId);
    if (account === null) {
      throw new Error(`Account not found: ${accountId}`);
    }
    return account;
  }
}
