import {
  validateSendMoneyRequest,
  type SendMoneyRequest,
} from "./SendMoneyRequest(WebModel)";
import type { SendMoneyCommand } from "../../../application/port/in/SendMoneyCommand(InputModel)";
import type { SendMoneyUseCase } from "../../../application/port/in/SendMoneyUseCase(InputPort)";

interface SendMoneyHttpRequest {
  readonly headers: Record<string, string | undefined>;
  readonly body: SendMoneyRequest;
}

interface HttpResponse {
  status: number;
  body: { message: string } | { error: string };
}

export class SendMoneyController {
  private readonly sendMoneyUseCase: SendMoneyUseCase;

  constructor(sendMoneyUseCase: SendMoneyUseCase) {
    this.sendMoneyUseCase = sendMoneyUseCase;
  }

  handle(request: SendMoneyHttpRequest): HttpResponse {
    if (!this.isAuthorized(request.headers)) {
      return { status: 401, body: { error: "Unauthorized" } };
    }

    try {
      validateSendMoneyRequest(request.body);
      const amount = this.parseAmount(request.body.amount);

      const command: SendMoneyCommand = {
        sourceAccountId: request.body.from,
        targetAccountId: request.body.to,
        amount,
      };

      const ok = this.sendMoneyUseCase.sendMoney(command);

      return ok
        ? { status: 200, body: { message: "OK" } }
        : { status: 400, body: { message: "Insufficient balance" } };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return { status: 400, body: { error: message } };
    }
  }

  private isAuthorized(headers: Record<string, string | undefined>): boolean {
    return Boolean(headers.authorization);
  }

  private parseAmount(rawAmount: string): number {
    const amount = Number(rawAmount);
    if (!Number.isFinite(amount)) {
      throw new Error("amount must be a number");
    }
    return amount;
  }
}
