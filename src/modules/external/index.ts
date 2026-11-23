import { Router } from "express";
import { externalLoansModule } from "./loans";

const externalRouter = Router();

externalRouter.use(externalLoansModule.prefix, externalLoansModule.routes);

export const externalModule = {
  routes: externalRouter,
  prefix: "/external",
};
