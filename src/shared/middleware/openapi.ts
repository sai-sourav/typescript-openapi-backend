import path from "path";
import { middleware as openApiValidatorMiddleware } from "express-openapi-validator";

const specPath = path.join(process.cwd(), "openapi.yaml");

export const openApiValidator = openApiValidatorMiddleware({
  apiSpec: specPath,
  validateRequests: true, // (default)
  validateResponses: false,
  validateSecurity: false, // false by default
  ignorePaths: /\/bff\/(openapi\.json|api-docs|health)/, // Ignore health check endpoint
});

export const openApiErrorHandler = (err: any, _req: any, res: any, next: any) => {
  if (err.status && err.status < 500) {
    // This is an OpenAPI validation error
    return res.status(err.status).json({
      code: "OPENAPI_VALIDATION_ERROR",
      message: err.message || "Invalid request",
      description: err.errors?.map((e: any) => e.message).join(", ") || "Request validation failed",
      object: err.errors ? { errors: err.errors } : undefined,
    });
  }
  next(err); // Pass to the next error handler (e.g., the general error handler)
};
