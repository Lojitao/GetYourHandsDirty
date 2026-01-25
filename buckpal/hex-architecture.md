# BuckPal Hexagonal Architecture

## Structure Diagram

```mermaid
flowchart LR
  CompositionRoot["Composition Root (Wiring)\n`index(CompositionRoot).ts`"]

  subgraph AdaptersIn["Input Adapters"]
    WebAdapter["SendMoneyController (Web Adapter)\n`adapter/in/web/SendMoneyController(WebAdapter).ts`"]
  end

  subgraph ApplicationCore["Application Core (Hexagon)"]
    subgraph PortsIn["Input Port / Input Model"]
      SendMoneyUseCase["SendMoneyUseCase (Input Port)\n`application/port/in/SendMoneyUseCase(InputPort).ts`"]
      SendMoneyCommand["SendMoneyCommand (Input Model)\n`application/port/in/SendMoneyCommand(InputModel).ts`"]
    end

    subgraph AppService["Application Service"]
      SendMoneyService["SendMoneyService\n`application/domain/service/SendMoneyService(ApplicationService).ts`"]
    end

    subgraph Domain["Domain Model"]
      Account["Account (Entity)\n`application/domain/model/Account(Entity).ts`"]
      Activity["Activity (Entity)\n`application/domain/model/Activity(Entity).ts`"]
      ActivityWindow["ActivityWindow (Value Object)\n`application/domain/model/ActivityWindow(ValueObject).ts`"]
      Money["Money (Value Object)\n`common/Money(ValueObject).ts`"]
    end

    subgraph PortsOut["Output Ports"]
      LoadAccountPort["LoadAccountPort\n`application/port/out/LoadAccountPort(OutputPort).ts`"]
      UpdateAccountStatePort["UpdateAccountStatePort\n`application/port/out/UpdateAccountStatePort(OutputPort).ts`"]
    end
  end

  subgraph AdaptersOut["Output Adapters"]
    AccountPersistenceAdapter["AccountPersistenceAdapter (Persistence Adapter)\n`adapter/out/persistence/adapter/AccountPersistenceAdapter(PersistenceAdapter).ts`"]
    AccountRepositoryInMemory["AccountRepositoryInMemory (Repository Impl)\n`adapter/out/persistence/repository/AccountRepository.InMemory.ts`"]
    ActivityRepositoryInMemory["ActivityRepositoryInMemory (Repository Impl)\n`adapter/out/persistence/repository/ActivityRepository.InMemory.ts`"]
    AccountMapper["AccountMapper (Mapper)\n`adapter/out/persistence/mapper/AccountMapper(Mapper).ts`"]
  end

  CompositionRoot -->|wires| WebAdapter
  CompositionRoot -->|wires| SendMoneyService
  CompositionRoot -->|wires| AccountPersistenceAdapter
  CompositionRoot -->|wires| AccountRepositoryInMemory
  CompositionRoot -->|wires| ActivityRepositoryInMemory
  CompositionRoot -->|wires| AccountMapper

  WebAdapter -->|calls| SendMoneyUseCase
  SendMoneyUseCase -->|input| SendMoneyCommand
  SendMoneyService -.->|implements| SendMoneyUseCase

  SendMoneyService -->|uses| Account
  Account -->|uses| Activity
  Account -->|uses| ActivityWindow
  ActivityWindow -->|uses| Money

  SendMoneyService -->|uses| LoadAccountPort
  SendMoneyService -->|uses| UpdateAccountStatePort
  AccountPersistenceAdapter -.->|implements| LoadAccountPort
  AccountPersistenceAdapter -.->|implements| UpdateAccountStatePort
  AccountPersistenceAdapter -->|uses| AccountRepositoryInMemory
  AccountPersistenceAdapter -->|uses| ActivityRepositoryInMemory
  AccountPersistenceAdapter -->|uses| AccountMapper
```

## Send Money Flow

```mermaid
sequenceDiagram
  participant CR as CompositionRoot
  participant C as SendMoneyController
  participant U as SendMoneyUseCase
  participant S as SendMoneyService
  participant L as LoadAccountPort
  participant W as UpdateAccountStatePort
  participant P as AccountPersistenceAdapter
  participant R as AccountRepositoryInMemory
  participant AR as ActivityRepositoryInMemory
  participant M as AccountMapper
  participant A as Account (Domain)

  CR->>C: wiring
  CR->>S: wiring
  CR->>P: wiring
  CR->>R: wiring
  CR->>AR: wiring
  CR->>M: wiring

  C->>U: sendMoney(command)
  U->>S: sendMoney(command)

  S->>L: loadAccount(sourceId, baselineDate)
  L->>P: loadAccount
  P->>R: findById
  R-->>P: Account
  P->>AR: findByOwnerSince
  P->>AR: getWithdrawalBalanceUntil
  P->>AR: getDepositBalanceUntil
  P->>M: mapToDomainEntity
  M-->>P: Account
  P-->>L: Account
  L-->>S: Account

  S->>L: loadAccount(targetId, baselineDate)
  L->>P: loadAccount
  P->>R: findById
  R-->>P: Account
  P->>AR: findByOwnerSince
  P->>AR: getWithdrawalBalanceUntil
  P->>AR: getDepositBalanceUntil
  P->>M: mapToDomainEntity
  M-->>P: Account
  P-->>L: Account
  L-->>S: Account

  S->>A: sendMoneyTo(target, amount)
  A-->>S: ok/false

  alt ok
    S->>W: updateActivities(source)
    W->>P: updateActivities
    P->>AR: save(newActivity)
    S->>W: updateActivities(target)
    W->>P: updateActivities
    P->>AR: save(newActivity)
  end

  S-->>U: boolean
  U-->>C: boolean
```

Participants (code mapping):
- `CompositionRoot`: `index(CompositionRoot).ts`
- `SendMoneyController`: `adapter/in/web/SendMoneyController(WebAdapter).ts`
- `SendMoneyUseCase`: `application/port/in/SendMoneyUseCase(InputPort).ts`
- `SendMoneyService`: `application/domain/service/SendMoneyService(ApplicationService).ts`
- `LoadAccountPort`: `application/port/out/LoadAccountPort(OutputPort).ts`
- `UpdateAccountStatePort`: `application/port/out/UpdateAccountStatePort(OutputPort).ts`
- `AccountPersistenceAdapter`: `adapter/out/persistence/adapter/AccountPersistenceAdapter(PersistenceAdapter).ts`
- `AccountRepositoryInMemory`: `adapter/out/persistence/repository/AccountRepository.InMemory.ts`
- `ActivityRepositoryInMemory`: `adapter/out/persistence/repository/ActivityRepository.InMemory.ts`
- `AccountMapper`: `adapter/out/persistence/mapper/AccountMapper(Mapper).ts`
- `Account`: `application/domain/model/Account(Entity).ts`
