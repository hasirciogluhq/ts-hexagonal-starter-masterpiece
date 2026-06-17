import { DomainRuleExecutionResult } from "@/modules/shared";
import { DomainRuleExecutionError } from "@/modules/shared/error";

export const IsImageUrlValid = (url: string): DomainRuleExecutionResult => {
  if (!url.startsWith("https://") && !url.startsWith("http://")) {
    return DomainRuleExecutionResult.failure(
      new DomainRuleExecutionError("Image URL is not valid"),
    );
  }

  return DomainRuleExecutionResult.success();
};

export const IsPriceValid = (
  price: number,
  currency: string,
): DomainRuleExecutionResult => {
  if (price <= 0) {
    return DomainRuleExecutionResult.failure(
      new DomainRuleExecutionError("Price is not valid (0 min)"),
    );
  }

  if (
    currency !== "USD" &&
    currency !== "EUR" &&
    currency !== "GBP" &&
    currency !== "JPY"
  ) {
    return DomainRuleExecutionResult.failure(
      new DomainRuleExecutionError(
        "Currency is not valid (USD, EUR, GBP, JPY)",
      ),
    );
  }

  if (price > 1000000) {
    return DomainRuleExecutionResult.failure(
      new DomainRuleExecutionError("Price is too high (1000000 max)"),
    );
  }

  return DomainRuleExecutionResult.success();
};
