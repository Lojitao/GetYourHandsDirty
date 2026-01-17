import { SendMoneyCommand } from "../../../application/port/in/SendMoneyCommand(InputModel)";
import { SendMoneyUseCase } from "../../../application/port/in/SendMoneyUseCase(InputPort)";

type SendMoneyRequest = {
  from: string;
  to: string;
  amount: number;
};

type HttpResponse = {
  status: number;
  body: { message: string } | { error: string };
};

export class SendMoneyController {
  private readonly sendMoneyUseCase: SendMoneyUseCase;

  constructor(sendMoneyUseCase: SendMoneyUseCase) {
    this.sendMoneyUseCase = sendMoneyUseCase;
  }

  // 模擬 HTTP handler：requestBody 就像 JSON body
  handle(requestBody: SendMoneyRequest): HttpResponse {
    try {
      const command = new SendMoneyCommand(
        requestBody.from,
        requestBody.to,
        requestBody.amount
      );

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
