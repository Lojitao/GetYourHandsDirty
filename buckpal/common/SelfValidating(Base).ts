/**
 * 自我驗證物件的基底類別。
 * 在真實的 Node.js 專案中，這個類別會負責執行驗證器（如 Joi/Zod），
 * 而各個具體的 Command 類別則提供自己的規則/schema。
 * 這裡保持簡化以對應 Java 範例的結構。
 */
export class SelfValidating {
  protected validator: unknown | null;

  constructor() {
    /**
     * 在 Java 範例中，這裡會初始化 Bean Validation 的 validator。
     * 在 Node.js 中，這通常是驗證套件（如 Joi, Zod 或 class-validator）的
     * 執行器；具體規則/schema 應由子類別提供。
     */
    this.validator = null;
  }

  /**
   * 驗證當前實例。
   * 在 Java 中，這會自動檢查註解。在 JS/TS 中，我們通常在子類別實作具體邏輯。
   * @throws {Error} 如果驗證失敗。
   */
  validateSelf(): void {
    // 如果有設置 validator 套件，則在這裡調用它。
    // 對應 Java 的 validator.validate(this)。
    if (this.validator) {
      // 範例：const violations = this.validator.validate(this);
      // if (violations.length > 0) throw new Error(violations);
    }
  }
}
