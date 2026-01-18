# TypeScript Coding Standard: Separation of Interface and Implementation

## 1. Core Principle
- **Interfaces for Specification, Classes for Implementation**: Always prioritize using an interface to describe the “shape” of an object or the “type” of function parameters.
- **Avoid Classes as Types**: Do not use a class directly as a type for function parameters or return values, unless explicit inheritance (`extends`) logic is required.

## 2. Function Parameter Specifications
- **Requirement**: Function parameters must be defined using an interface.
- **Rationale**: To reduce coupling, facilitate unit testing (mocking), and ensure functions depend on “contracts” rather than “implementation logic.”

```ts
// ❌ Incorrect: Depending on a Class (Implementation)
function processUser(user: UserService) { /* ... */ }

// ✅ Correct: Depending on an Interface (Contract)
interface IUserService {
  getData(): string;
}

function processUser(user: IUserService) { /* ... */ }
```

## 3. Class Definition Specifications
- When a class is created to implement business logic, it should explicitly use the `implements` keyword with its corresponding interface.
- **Naming Convention**: Interfaces should be clearly distinguishable from classes. You may use the `I` prefix (e.g., `IUser`) or descriptive names (e.g., `User` interface vs `UserImpl` class).

```ts
class UserService implements IUserService {
  getData() {
    return "Real Data Logic";
  }
}
```

## 4. Object Instantiation
- For simple Data Transfer Objects (DTOs), prioritize using interfaces with object literals.
- Use a class only when encapsulation (private members) or complex internal state management is strictly necessary.

## 5. Testability (Mocking)
- Function design must ensure that passing a plain object that matches the interface is sufficient for execution.
- The function should not rely on prototypes or instance-specific checks (e.g., `instanceof`) that require a `new Class()` instance.