import axiosInstance from "../../../config/axios";
import type { components, operations } from "../../../generated/openapi.types";

class ExternalLoansService {
  async getLoans(
    request: components["schemas"]["LoanListRequest"],
  ): Promise<operations["listLoans"]["responses"][200]["content"]["application/json"]> {
    const response = await axiosInstance.post<
      operations["listLoans"]["responses"][200]["content"]["application/json"]
    >("/external-mock/loans/list", request);

    return response.data;
  }

  async createLoan(
    request: components["schemas"]["CreateLoanRequest"],
  ): Promise<operations["createLoan"]["responses"][201]["content"]["application/json"]> {
    const response = await axiosInstance.post<
      operations["createLoan"]["responses"][201]["content"]["application/json"]
    >("/external-mock/loans/create", request);

    return response.data;
  }
}

export const externalLoansService = new ExternalLoansService();
