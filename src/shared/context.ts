import { AsyncLocalStorage } from "async_hooks";
import { RequestHandler } from "express";
import { IncomingHttpHeaders } from "http";

interface RequestContext {
  headers: IncomingHttpHeaders;
}

const requestContext = new AsyncLocalStorage<RequestContext>();

export const requestContextMiddleware: RequestHandler = (req, _res, next) => {
  requestContext.run({ headers: req.headers }, next);
};

export const getRequestContext = () => requestContext.getStore();
