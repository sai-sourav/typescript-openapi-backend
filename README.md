# TypeScript OpenAPI Backend

An Express and TypeScript backend organized into modules. The API contract is
defined in `openapi.yaml`; generated TypeScript types are written to
`src/generated/openapi.types.ts`.

## Requirements

- Node.js
- npm

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

The development server listens on port `3000` by default. Set `PORT` to use a
different port:

```bash
PORT=3001 npm run dev
```

`npm run dev` sets `NODE_ENV=development`, which enables the Axios loan mocks
and serves Swagger UI at `http://localhost:3000/bff/api-docs`.

## API

The loan-list operation accepts a JSON request body with required `page` and
`limit` fields:

The runtime mounts APIs beneath `/bff`, but the OpenAPI paths omit that prefix
and the validator is currently registered globally. Requests to the runtime URL
below may therefore fail OpenAPI path matching until the prefixes are aligned.

```bash
curl --request POST 'http://localhost:3000/bff/external/loans/list' \
  --header 'Content-Type: application/json' \
  --data '{"page":1,"limit":10}'
```

In development, the response is mocked and has this shape:

```json
{
  "success": true,
  "message": "Loans retrieved successfully",
  "data": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "amount": 50000,
      "currency": "USD",
      "status": "active",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-02T00:00:00Z"
    }
  ]
}
```

The OpenAPI contract also describes loan creation, and the service and mock
adapter include a create operation. An incoming Express route for loan creation
is not currently registered.

## Configuration

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | HTTP server port |
| `API_BASE_URL` | `http://localhost:3000` | Base URL used by the shared Axios client |

The application loads variables from `.env` when present. Development mocks
intercept the loan service's Axios requests; outside development, configure
`API_BASE_URL` to point to the appropriate upstream API.

## Project scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server with Nodemon |
| `npm run build` | Regenerate OpenAPI types and compile TypeScript into `dist/` |
| `npm start` | Start the compiled application (run the build first) |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with automatic fixes |
| `npm run format` | Format TypeScript files in `src/` |
| `npm run generate:types` | Regenerate `src/generated/openapi.types.ts` |
| `npm run validate:spec` | Validate `openapi.yaml` |

Husky runs the build and lint checks before each commit. A failed check blocks
the commit.

## Project layout

- `src/config/` - Axios and application configuration
- `src/modules/` - Express modules and route handlers
- `src/shared/` - Request context, middleware, and shared types
- `src/utils/mocks/` - Development Axios mocks
- `src/generated/` - Types generated from the OpenAPI contract
- `openapi.yaml` - OpenAPI specification
