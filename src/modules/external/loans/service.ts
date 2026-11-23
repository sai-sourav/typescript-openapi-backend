import { components } from "../../../generated/openapi.types";

class ExternalLoansService {
  async getLoans(request: components["schemas"]["LoanListRequest"]) {
    // Implementation for fetching loans
  }
}

export const externalLoansService = new ExternalLoansService();
