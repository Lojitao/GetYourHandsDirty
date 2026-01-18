import { GetAccountBalanceController } from "./adapter/in/web/GetAccountBalanceController(WebAdapter)";
import { SendMoneyController } from "./adapter/in/web/SendMoneyController(WebAdapter)";
import { AccountPersistenceAdapter } from "./adapter/out/persistence/AccountPersistenceAdapter(PersistenceAdapter)";
import type { AccountRepository } from "./adapter/out/persistence/AccountRepository(RepositoryInterface)";
import { SpringDataAccountRepository } from "./adapter/out/persistence/SpringDataAccountRepository(RepositoryImpl)";
import { Account } from "./application/domain/model/Account(Entity)";
import { GetAccountBalanceService } from "./application/domain/service/GetAccountBalanceService(ApplicationService)";
import { SendMoneyService } from "./application/domain/service/SendMoneyService(ApplicationService)";
import type { GetAccountBalanceUseCase } from "./application/port/in/GetAccountBalanceUseCase(InputPort)";
import type { SendMoneyUseCase } from "./application/port/in/SendMoneyUseCase(InputPort)";
import type { LoadAccountPort } from "./application/port/out/LoadAccountPort(OutputPort)";
import type { UpdateAccountStatePort } from "./application/port/out/UpdateAccountStatePort(OutputPort)";

// Composition Root：建立物件圖並注入依賴。

// 1) 建立領域層種子資料
const seedAccounts = [Account.create("A-1", 100), Account.create("A-2", 10)];

// 2) 持久化設定（輸出 Adapter）
const accountRepository: AccountRepository = new SpringDataAccountRepository(seedAccounts);
const accountPersistenceAdapter = new AccountPersistenceAdapter(accountRepository);
const loadAccountPort: LoadAccountPort = accountPersistenceAdapter;
const updateAccountStatePort: UpdateAccountStatePort = accountPersistenceAdapter;

// 3) Use Case（輸入 Port）
const useCases: {
  sendMoney: SendMoneyUseCase;
  getAccountBalance: GetAccountBalanceUseCase;
} = {
  sendMoney: new SendMoneyService(loadAccountPort, updateAccountStatePort),
  getAccountBalance: new GetAccountBalanceService(loadAccountPort),
};

// 4) Web Adapter（Controller）
const controllers = {
  sendMoney: new SendMoneyController(useCases.sendMoney),
  getAccountBalance: new GetAccountBalanceController(useCases.getAccountBalance),
};

// 5) Demo 執行
console.log("Before:", accountRepository.dump());

const authHeaders = { authorization: "demo-token" };

const balanceBefore = controllers.getAccountBalance.handle({
  headers: authHeaders,
  params: { accountId: "A-1" },
});
console.log("Balance Before:", balanceBefore);

const resp1 = controllers.sendMoney.handle({
  headers: authHeaders,
  body: { from: "A-1", to: "A-2", amount: "30" },
});
console.log("Resp1:", resp1);
console.log("After Resp1:", accountRepository.dump());

const balanceAfter = controllers.getAccountBalance.handle({
  headers: authHeaders,
  params: { accountId: "A-1" },
});
console.log("Balance After:", balanceAfter);

const resp2 = controllers.sendMoney.handle({
  headers: authHeaders,
  body: { from: "A-2", to: "A-1", amount: "999" },
});
console.log("Resp2:", resp2);
console.log("After Resp2:", accountRepository.dump());
