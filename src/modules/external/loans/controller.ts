import { NextFunction, Response } from "express";
import { components } from "../../../generated/openapi.types";
import { externalLoansService } from "./service";

export class ExternalLoansController {
  async getLoans(req: any, res: Response, next: NextFunction) {
    try {
      const request: components["schemas"]["LoanListRequest"] = req.body;

      const data = await externalLoansService.getLoans(request);

      res.json(data);
    } catch (error) {
      next(error);
    }
  }
}

export const externalLoansController = new ExternalLoansController();
