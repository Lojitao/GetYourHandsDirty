const { SelfValidating } = require("../../../common/SelfValidating");
const { Money } = require("../../../common/Money");

/**
 * Input Model for the "Send Money" Use Case.
 * It validates itself upon construction to ensure the application core
 * never receives invalid data.
 */
class SendMoneyCommand extends SelfValidating {
  /**
   * @param {string} sourceAccountId
   * @param {string} targetAccountId
   * @param {number} amount
   */
  constructor(sourceAccountId, targetAccountId, amount) {
    super();
    this.sourceAccountId = sourceAccountId;
    this.targetAccountId = targetAccountId;
    this.amount = amount;

    // 對應 Java：在建構子內驗證，確保無效物件不會被建立。
    this.validateSelf();
    
    // Make it immutable
    Object.freeze(this);
  }

  validateSelf() {
    // JS 沒有 Bean Validation 註解；具體規則/schema 放在這裡
    //（例如替這個 command 定義一個 Zod schema）。
    if (!this.sourceAccountId) {
      throw new Error("sourceAccountId must not be null");
    }
    if (!this.targetAccountId) {
      throw new Error("targetAccountId must not be null");
    }
    if (this.amount === null || this.amount === undefined) {
      throw new Error("amount must not be null");
    }
    if (this.amount <= 0) {
      throw new Error("amount must be greater than zero");
    }
    
    // 在 Java 中 SelfValidating 會跑 validator；這裡保留成 hook。
    super.validateSelf();
  }
}

module.exports = { SendMoneyCommand };
