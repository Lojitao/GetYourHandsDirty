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
    AccountPersistenceAdapter["AccountPersistenceAdapter (Persistence Adapter)\n`adapter/out/persistence/AccountPersistenceAdapter(PersistenceAdapter).ts`"]
    SpringDataAccountRepository["SpringDataAccountRepository (Repository Impl)\n`adapter/out/persistence/SpringDataAccountRepository(RepositoryImpl).ts`"]
  end

  CompositionRoot -->|wires| WebAdapter
  CompositionRoot -->|wires| SendMoneyService
  CompositionRoot -->|wires| AccountPersistenceAdapter
  CompositionRoot -->|wires| SpringDataAccountRepository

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
  AccountPersistenceAdapter -->|uses| SpringDataAccountRepository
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
  participant R as SpringDataAccountRepository
  participant A as Account (Domain)

  CR->>C: wiring
  CR->>S: wiring
  CR->>P: wiring
  CR->>R: wiring

  C->>U: sendMoney(command)
  U->>S: sendMoney(command)

  S->>L: loadAccount(sourceId)
  L->>P: loadAccount
  P->>R: findById
  R-->>P: Account
  P-->>L: Account
  L-->>S: Account

  S->>L: loadAccount(targetId)
  L->>P: loadAccount
  P->>R: findById
  R-->>P: Account
  P-->>L: Account
  L-->>S: Account

  S->>A: sendMoneyTo(target, amount)
  A-->>S: ok/false

  alt ok
    S->>W: updateAccountState(source)
    W->>P: updateAccountState
    P->>R: save(source)
    S->>W: updateAccountState(target)
    W->>P: updateAccountState
    P->>R: save(target)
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
- `AccountPersistenceAdapter`: `adapter/out/persistence/AccountPersistenceAdapter(PersistenceAdapter).ts`
- `SpringDataAccountRepository`: `adapter/out/persistence/SpringDataAccountRepository(RepositoryImpl).ts`
- `Account`: `application/domain/model/Account(Entity).ts`
