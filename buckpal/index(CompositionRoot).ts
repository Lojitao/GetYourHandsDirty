import { SendMoneyController } from "./adapter/in/web/SendMoneyController(WebAdapter)";
import { AccountPersistenceAdapter } from "./adapter/out/persistence/AccountPersistenceAdapter(PersistenceAdapter)";
import { SpringDataAccountRepository } from "./adapter/out/persistence/SpringDataAccountRepository(RepositoryImpl)";
import { Account } from "./application/domain/model/Account(Entity)";
import { SendMoneyService } from "./application/domain/service/SendMoneyService(ApplicationService)";

// seed
const a1 = Account.create("A-1", 100);
const a2 = Account.create("A-2", 10);

// wiring (composition root)
const accountRepository = new SpringDataAccountRepository([a1, a2]);
const accountPersistenceAdapter = new AccountPersistenceAdapter(accountRepository);
const sendMoneyService = new SendMoneyService(
  accountPersistenceAdapter,
  accountPersistenceAdapter
);
const controller = new SendMoneyController(sendMoneyService);

// run
console.log("Before:", accountRepository.dump());

const resp1 = controller.handle({ from: "A-1", to: "A-2", amount: 30 });
console.log("Resp1:", resp1);
console.log("After Resp1:", accountRepository.dump());

const resp2 = controller.handle({ from: "A-2", to: "A-1", amount: 999 });
console.log("Resp2:", resp2);
console.log("After Resp2:", accountRepository.dump());
