class SendMoneyController {
  /**
   * @param {import("../../../application/port/in/SendMoneyUseCase").SendMoneyUseCase} sendMoneyUseCase
   */
  constructor(sendMoneyUseCase) {
    this.sendMoneyUseCase = sendMoneyUseCase;
  }

  // 模擬 HTTP handler：requestBody 就像 JSON body
  handle(requestBody) {
    const ok = this.sendMoneyUseCase.sendMoney({
      sourceAccountId: requestBody.from,
      targetAccountId: requestBody.to,
      amount: requestBody.amount,
    });

    return ok
      ? { status: 200, body: { message: "OK" } }
      : { status: 400, body: { message: "Insufficient balance" } };
  }
}

module.exports = { SendMoneyController };
