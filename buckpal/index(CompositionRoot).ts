import { SendMoneyController } from "./adapter/in/web/SendMoneyController(WebAdapter)";
import { AccountPersistenceAdapter } from "./adapter/out/persistence/AccountPersistenceAdapter(PersistenceAdapter)";
import type { AccountRepository } from "./adapter/out/persistence/AccountRepository(RepositoryInterface)";
import { SpringDataAccountRepository } from "./adapter/out/persistence/SpringDataAccountRepository(RepositoryImpl)";
import { Account } from "./application/domain/model/Account(Entity)";
import { SendMoneyService } from "./application/domain/service/SendMoneyService(ApplicationService)";
import type { SendMoneyUseCase } from "./application/port/in/SendMoneyUseCase(InputPort)";
import type { LoadAccountPort } from "./application/port/out/LoadAccountPort(OutputPort)";
import type { UpdateAccountStatePort } from "./application/port/out/UpdateAccountStatePort(OutputPort)";

// Composition Root：建立物件圖並注入依賴
// 建立種子資料（Domain）
const a1 = Account.create("A-1", 100);
const a2 = Account.create("A-2", 10);

// 基礎設施 Repository（in-memory）
const accountRepository: AccountRepository = new SpringDataAccountRepository([
  a1,
  a2,
]);

// 輸出 Adapter：實作持久化的 Output Port
const accountPersistenceAdapter = new AccountPersistenceAdapter(accountRepository);
const loadAccountPort: LoadAccountPort = accountPersistenceAdapter;
const updateAccountStatePort: UpdateAccountStatePort = accountPersistenceAdapter;

// Use case Service：實作 Input Port
const sendMoneyUseCase: SendMoneyUseCase = new SendMoneyService(
  loadAccountPort,
  updateAccountStatePort
);
// 輸入 Adapter：使用 Use Case
const controller = new SendMoneyController(sendMoneyUseCase);

// Demo 執行
console.log("Before:", accountRepository.dump());

const resp1 = controller.handle({ from: "A-1", to: "A-2", amount: 30 });
console.log("Resp1:", resp1);
console.log("After Resp1:", accountRepository.dump());

const resp2 = controller.handle({ from: "A-2", to: "A-1", amount: 999 });
console.log("Resp2:", resp2);
console.log("After Resp2:", accountRepository.dump());
