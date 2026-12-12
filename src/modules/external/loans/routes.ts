import { Router } from "express";
import { requestContextMiddleware } from "../../../shared/context";
import { externalLoansController } from "./controller";

const router = Router();

router.use(requestContextMiddleware);

router.post("/list", async (req, res, next) => externalLoansController.getLoans(req, res, next));

export default router;
