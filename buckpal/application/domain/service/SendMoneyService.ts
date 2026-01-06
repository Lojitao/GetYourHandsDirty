import { Money } from "../../../common/Money";
import { SendMoneyCommand } from "../../port/in/SendMoneyCommand";
import { SendMoneyUseCase } from "../../port/in/SendMoneyUseCase";
import { UpdateAccountStatePort } from "../../port/out/UpdateAccountStatePort";
import { Account } from "../model/Account";

export class SendMoneyService implements SendMoneyUseCase {
  private readonly accountPersistencePort: UpdateAccountStatePort;

  constructor(accountPersistencePort: UpdateAccountStatePort) {
    this.accountPersistencePort = accountPersistencePort;
  }

  sendMoney(command: SendMoneyCommand): boolean {
    const { sourceAccountId, targetAccountId, amount } = command;

    const source = this.requireAccountExists(sourceAccountId);
    const target = this.requireAccountExists(targetAccountId);

    const ok = source.sendMoneyTo(target, Money.of(amount));
    if (!ok) return false;

    this.accountPersistencePort.updateAccountState(source);
    this.accountPersistencePort.updateAccountState(target);
    return true;
  }

  private requireAccountExists(accountId: string): Account {
    const account = this.accountPersistencePort.loadAccount(accountId);
    if (account === null) {
      throw new Error(`Account not found: ${accountId}`);
    }
    return account;
  }
}
