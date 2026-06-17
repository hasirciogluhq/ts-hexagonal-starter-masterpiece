import { DomainRuleExecutionError } from "./error";

export class DomainRuleExecutionResult {
  constructor(
    public readonly _isSuccess: boolean,
    public readonly _error?: DomainRuleExecutionError,
    public readonly _message?: string,
  ) {}

  succeeded(): boolean {
    return this._isSuccess;
  }

  failed(): boolean {
    return !this._isSuccess;
  }

  message(): string {
    return this._message ?? this._error?.message ?? "Unknown error";
  }

  error(): DomainRuleExecutionError {
    return this._error ?? new DomainRuleExecutionError(this.message());
  }

  static fromError(error: DomainRuleExecutionError): DomainRuleExecutionResult {
    return new DomainRuleExecutionResult(false, error);
  }

  static success(): DomainRuleExecutionResult {
    return new DomainRuleExecutionResult(true);
  }

  static failure(error: DomainRuleExecutionError): DomainRuleExecutionResult {
    return new DomainRuleExecutionResult(false, error);
  }

  static failureWithMessage(message: string): DomainRuleExecutionResult {
    return new DomainRuleExecutionResult(
      false,
      new DomainRuleExecutionError(message),
      message,
    );
  }
}
