// Shared validation helpers for input models and value objects.
export function assertDefined(value: unknown, message: string): void {
  if (value === null || value === undefined) {
    throw new Error(message);
  }
}

export function assertNonEmptyString(value: unknown, message: string): void {
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(message);
  }
}

export function assertPositiveNumber(value: unknown, message: string): void {
  if (typeof value !== "number" || Number.isNaN(value) || value <= 0) {
    throw new Error(message);
  }
}

export function assertInteger(value: unknown, message: string): void {
  if (typeof value !== "number" || !Number.isInteger(value)) {
    throw new Error(message);
  }
}
