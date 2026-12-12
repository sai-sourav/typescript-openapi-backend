import type MockAdapter from "axios-mock-adapter";
import type { components } from "../../generated/openapi.types";

const loans: components["schemas"]["Loan"][] = [
  {
    id: "123e4567-e89b-12d3-a456-426614174000",
    amount: 50000,
    currency: "USD",
    status: "active",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-02T00:00:00Z",
  },
  {
    id: "123e4567-e89b-12d3-a456-426614174001",
    amount: 25000,
    currency: "USD",
    status: "pending",
    createdAt: "2024-02-01T00:00:00Z",
  },
];

export function mockLoans(mock: MockAdapter): void {
  mock.onPost("/external-mock/loans/list").reply(200, {
    success: true,
    message: "Loans retrieved successfully",
    data: loans,
  });

  mock.onPost("/external-mock/loans/create").reply((config) => {
    const request: components["schemas"]["CreateLoanRequest"] = JSON.parse(config.data);
    const loan: components["schemas"]["Loan"] = {
      id: "123e4567-e89b-12d3-a456-426614174002",
      amount: request.amount,
      currency: request.currency,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    return [
      201,
      {
        success: true,
        message: "Loan created successfully",
        data: loan,
      },
    ];
  });
}
