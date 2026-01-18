import { validateSendMoneyCommand } from "../../../application/port/in/SendMoneyCommand(InputModel)";
import type { SendMoneyCommand } from "../../../application/port/in/SendMoneyCommand(InputModel)";
import type { SendMoneyUseCase } from "../../../application/port/in/SendMoneyUseCase(InputPort)";

interface SendMoneyRequest {
  from: string;
  to: string;
  amount: number;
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

  // 模擬 HTTP handler：requestBody 就像 JSON body
  handle(requestBody: SendMoneyRequest): HttpResponse {
    try {
      const command: SendMoneyCommand = {
        sourceAccountId: requestBody.from,
        targetAccountId: requestBody.to,
        amount: requestBody.amount,
      };
      validateSendMoneyCommand(command);

      const ok = this.sendMoneyUseCase.sendMoney(command);

      return ok
        ? { status: 200, body: { message: "OK" } }
        : { status: 400, body: { message: "Insufficient balance" } };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return { status: 400, body: { error: message } };
    }
  }
}
