import {
  validateGetAccountBalanceRequest,
  type GetAccountBalanceRequest,
} from "./GetAccountBalanceRequest(WebModel)";
import type { GetAccountBalanceQuery } from "../../../application/port/in/GetAccountBalanceQuery(InputModel)";
import type { GetAccountBalanceUseCase } from "../../../application/port/in/GetAccountBalanceUseCase(InputPort)";

interface GetAccountBalanceHttpRequest {
  readonly headers: Record<string, string | undefined>;
  readonly params: {
    accountId: string;
  };
}

interface HttpResponse {
  status: number;
  body: { balance: number } | { error: string };
}

export class GetAccountBalanceController {
  private readonly getAccountBalanceUseCase: GetAccountBalanceUseCase;

  constructor(getAccountBalanceUseCase: GetAccountBalanceUseCase) {
    this.getAccountBalanceUseCase = getAccountBalanceUseCase;
  }

  handle(request: GetAccountBalanceHttpRequest): HttpResponse {
    if (!this.isAuthorized(request.headers)) {
      return { status: 401, body: { error: "Unauthorized" } };
    }

    try {
      const requestModel: GetAccountBalanceRequest = {
        accountId: request.params.accountId,
      };
      validateGetAccountBalanceRequest(requestModel);

      const query: GetAccountBalanceQuery = {
        accountId: requestModel.accountId,
      };
      const balance = this.getAccountBalanceUseCase.getAccountBalance(query);
      return { status: 200, body: { balance } };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      return { status: 400, body: { error: message } };
    }
  }

  private isAuthorized(headers: Record<string, string | undefined>): boolean {
    return Boolean(headers.authorization);
  }
}
