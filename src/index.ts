import express, { Express } from "express";
import dotenv from "dotenv";
dotenv.config();
import { modules } from "./modules";
import cookieParser from "cookie-parser";
import { corsHandler, openApiErrorHandler, openApiValidator } from "./shared/middleware";
import { apiSpec } from "./config/openapi";
import swaggerUi from "swagger-ui-express";
import mockingUtility from "./utils/mocks";

const app: Express = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(corsHandler);

app.use(openApiValidator);

app.use(openApiErrorHandler);

if (process.env.NODE_ENV === "development") {
  mockingUtility();
  app.use("/bff/api-docs", swaggerUi.serve, swaggerUi.setup(apiSpec));
}

app.get("/bff/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

modules.forEach((module) => {
  app.use(`/bff${module.prefix}`, module.routes);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
