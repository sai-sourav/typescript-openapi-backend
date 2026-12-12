import { Router } from "express";
import { externalLoansModule } from "./loans";
import { requestContextMiddleware } from "../../shared/context";

const externalRouter = Router();

externalRouter.use(requestContextMiddleware);

externalRouter.use(externalLoansModule.prefix, externalLoansModule.routes);

export const externalModule = {
  routes: externalRouter,
  prefix: "/external",
};
