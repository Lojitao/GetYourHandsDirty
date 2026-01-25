import { GetAccountBalanceController } from "./adapter/in/web/GetAccountBalanceController(WebAdapter)";
import { SendMoneyController } from "./adapter/in/web/SendMoneyController(WebAdapter)";
import {
  AccountMapper,
  type IAccountMapper,
} from "./adapter/out/persistence/mapper/AccountMapper(Mapper)";
import { AccountPersistenceAdapter } from "./adapter/out/persistence/adapter/AccountPersistenceAdapter(PersistenceAdapter)";
import type { AccountPersistenceEntity } from "./adapter/out/persistence/model/AccountPersistenceEntity(PersistenceModel)";
import type { AccountRepository } from "./adapter/out/persistence/repository/AccountRepository(RepositoryInterface)";
import type { ActivityRepository } from "./adapter/out/persistence/repository/ActivityRepository(RepositoryInterface)";
import type { ActivityPersistenceEntity } from "./adapter/out/persistence/model/ActivityPersistenceEntity(PersistenceModel)";
import { ActivityRepositoryInMemory } from "./adapter/out/persistence/repository/ActivityRepository.InMemory";
import { AccountRepositoryInMemory } from "./adapter/out/persistence/repository/AccountRepository.InMemory";
import { GetAccountBalanceService } from "./application/domain/service/GetAccountBalanceService(ApplicationService)";
import { SendMoneyService } from "./application/domain/service/SendMoneyService(ApplicationService)";
import type { GetAccountBalanceUseCase } from "./application/port/in/GetAccountBalanceUseCase(InputPort)";
import type { SendMoneyUseCase } from "./application/port/in/SendMoneyUseCase(InputPort)";
import type { LoadAccountPort } from "./application/port/out/LoadAccountPort(OutputPort)";
import type { UpdateAccountStatePort } from "./application/port/out/UpdateAccountStatePort(OutputPort)";

// Composition Root：手動建立物件圖並注入依賴（非業務邏輯）。
// 依賴箭頭圖（呼叫方向）：
// Controller -> UseCase -> Out Port -> Persistence Adapter -> Repository -> Data
// 註：Out Port 是介面；Adapter 內部依賴 Repository 實作。

// 1) 建立持久層種子資料（Demo 用）
const DAY_MS = 24 * 60 * 60 * 1000;
const now = new Date();

const seedAccounts: AccountPersistenceEntity[] = [
  { id: "A-1" },
  { id: "A-2" },
];
const seedActivities: ActivityPersistenceEntity[] = [
  {
    ownerAccountId: "A-1",
    sourceAccountId: "BANK",
    targetAccountId: "A-1",
    amount: 100,
    timestamp: new Date(now.getTime() - 15 * DAY_MS),
  },
  {
    ownerAccountId: "A-2",
    sourceAccountId: "BANK",
    targetAccountId: "A-2",
    amount: 10,
    timestamp: new Date(now.getTime() - 15 * DAY_MS),
  },
];

// 2) 持久化設定（輸出 Adapter）
// 目前使用 in-memory repository 方便 Demo；正式環境會替換成 DB/ORM 的 repository 實作。
const accountRepository: AccountRepository = new AccountRepositoryInMemory(
  seedAccounts
);
const activityRepository: ActivityRepository = new ActivityRepositoryInMemory(
  seedActivities
);
const accountMapper: IAccountMapper = new AccountMapper();
const accountPersistenceAdapter = new AccountPersistenceAdapter(
  accountRepository,
  activityRepository,
  accountMapper
);
const loadAccountPort: LoadAccountPort = accountPersistenceAdapter;
const updateAccountStatePort: UpdateAccountStatePort = accountPersistenceAdapter;
const accountIds = seedAccounts.map(account => account.id);

// 3) Use Case（輸入 Port）
// Use Case 只看 Out Port 介面，不直接依賴 repository。
const useCases: {
  sendMoney: SendMoneyUseCase;
  getAccountBalance: GetAccountBalanceUseCase;
} = {
  sendMoney: new SendMoneyService(loadAccountPort, updateAccountStatePort),
  getAccountBalance: new GetAccountBalanceService(loadAccountPort),
};

// 4) Web Adapter（Controller）
// Controller 只依賴 Use Case 介面。
const controllers = {
  sendMoney: new SendMoneyController(useCases.sendMoney),
  getAccountBalance: new GetAccountBalanceController(useCases.getAccountBalance),
};

// 5) Demo 執行（模擬呼叫鏈）
const snapshots = (): { id: string; balance: number }[] =>
  accountIds.map(id => ({
    id,
    balance: useCases.getAccountBalance.getAccountBalance({ accountId: id }),
  }));

console.log("Before:", snapshots());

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
console.log("After Resp1:", snapshots());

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
console.log("After Resp2:", snapshots());
