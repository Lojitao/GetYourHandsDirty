const { Account } = require("./application/domain/model/Account");
const { SpringDataAccountRepository } = require("./adapter/out/persistence/SpringDataAccountRepository");
const { AccountPersistenceAdapter } = require("./adapter/out/persistence/AccountPersistenceAdapter");
const { SendMoneyService } = require("./application/domain/service/SendMoneyService");
const { SendMoneyController } = require("./adapter/in/web/SendMoneyController");

// seed
const a1 = Account.create("A-1", 100);
const a2 = Account.create("A-2", 10);

// wiring (composition root)
const repo = new SpringDataAccountRepository([a1, a2]);
const persistenceAdapter = new AccountPersistenceAdapter(repo);
const sendMoneyService = new SendMoneyService(persistenceAdapter);
const controller = new SendMoneyController(sendMoneyService);

// run
console.log("Before:", repo.dump());

const resp1 = controller.handle({ from: "A-1", to: "A-2", amount: 30 });
console.log("Resp1:", resp1);
console.log("After Resp1:", repo.dump());

const resp2 = controller.handle({ from: "A-2", to: "A-1", amount: 999 });
console.log("Resp2:", resp2);
console.log("After Resp2:", repo.dump());
