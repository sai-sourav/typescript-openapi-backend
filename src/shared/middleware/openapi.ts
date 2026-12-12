import path from "path";
import { ErrorRequestHandler } from "express";
import { middleware as openApiValidatorMiddleware } from "express-openapi-validator";

const specPath = path.join(process.cwd(), "openapi.yaml");

interface OpenApiValidationError {
  status?: number;
  message?: string;
  errors?: { message: string }[];
}

export const openApiValidator = openApiValidatorMiddleware({
  apiSpec: specPath,
  validateRequests: true, // (default)
  validateResponses: false,
  validateSecurity: false, // false by default
  ignorePaths: /\/bff\/(openapi\.json|api-docs|health)/, // Ignore health check endpoint
});

export const openApiErrorHandler: ErrorRequestHandler = (err, _req, res, next) => {
  const validationError = err as OpenApiValidationError;

  if (validationError.status && validationError.status < 500) {
    // This is an OpenAPI validation error
    return res.status(validationError.status).json({
      code: "OPENAPI_VALIDATION_ERROR",
      message: validationError.message || "Invalid request",
      description:
        validationError.errors?.map((error) => error.message).join(", ") ||
        "Request validation failed",
      object: validationError.errors ? { errors: validationError.errors } : undefined,
    });
  }
  next(err); // Pass to the next error handler (e.g., the general error handler)
};
