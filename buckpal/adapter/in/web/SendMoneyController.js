const { SendMoneyCommand } = require("../../../application/port/in/SendMoneyCommand");

class SendMoneyController {
  /**
   * @param {import("../../../application/port/in/SendMoneyUseCase").SendMoneyUseCase} sendMoneyUseCase
   */
  constructor(sendMoneyUseCase) {
    this.sendMoneyUseCase = sendMoneyUseCase;
  }

  // 模擬 HTTP handler：requestBody 就像 JSON body
  handle(requestBody) {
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
      return { status: 400, body: { error: error.message } };
    }
  }
}

module.exports = { SendMoneyController };
