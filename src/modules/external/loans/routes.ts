import { Router } from "express";
import { externalLoansController } from "./controller";

const router = Router();

router.post("/list", async (req, res, next) => externalLoansController.getLoans(req, res, next));

export default router;
