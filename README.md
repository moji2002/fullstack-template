<h1 align="center">Fullstack Template</h1>

<p align="center"><strong>Ship the product, not the plumbing.</strong></p>

<p align="center">
  A reusable fullstack starter with a typed Hono API, React frontend, live updates, and SQLite persistence.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Hono-API-4F8AFF" alt="Hono API" />
  <img src="https://img.shields.io/badge/pnpm-10.13.1-F69220?logo=pnpm&logoColor=white" alt="pnpm" />
  <img src="https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white" alt="SQLite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38BDF8?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

<p align="center">
  <img src="docs/github-preview.svg" alt="Fullstack Template architecture preview" width="960" />
</p>

<p align="center">
  <a href="#getting-started">
    <img src="https://img.shields.io/badge/Quick_start-pnpm_dev-8b5cf6?logo=pnpm&logoColor=white" alt="Quick start with pnpm dev" />
  </a>
</p>

## What is inside

| Area     | Included                                                               |
| -------- | ---------------------------------------------------------------------- |
| API      | Hono routes, Valibot validation, OpenAPI docs, and security middleware |
| Frontend | React, TanStack Query, shadcn/Base UI, and Tailwind CSS                |
| Data     | Drizzle ORM, SQLite migrations, and persistent storage                 |
| Quality  | TypeScript, Vitest, Oxlint, Prettier, and Knip                         |

## Requirements

- Node.js 24 or newer
- pnpm 10.13.1

## Getting started

```sh
pnpm install
pnpm dev
```

The development servers start at:

- Frontend: http://127.0.0.1:5173/
- API: http://127.0.0.1:3000
- API documentation: http://127.0.0.1:3000/api/v1/docs

The development command applies database migrations before starting the API and frontend.

Configuration is read from environment variables. See [`.env.example`](.env.example) for the supported values and defaults. Export the values in your shell or process manager to override them.

## Scripts

| Command             | Purpose                                                        |
| ------------------- | -------------------------------------------------------------- |
| `pnpm dev`          | Migrate the database and start the development servers         |
| `pnpm build`        | Typecheck and create production bundles                        |
| `pnpm start`        | Migrate the database and run the built API                     |
| `pnpm typecheck`    | Run TypeScript checks                                          |
| `pnpm test`         | Run the Vitest test suite                                      |
| `pnpm lint`         | Run Oxlint                                                     |
| `pnpm format:check` | Check Prettier formatting                                      |
| `pnpm check`        | Run linting, formatting, Knip, tests, and the production build |

Database commands have dedicated scripts:

```sh
# Create a new Drizzle migration after changing the schema
pnpm db:generate

# Apply migrations manually
pnpm db:migrate
```

For a production run, create the bundles first:

```sh
pnpm build
pnpm start
```

## Project structure

```text
api/
  app.ts                 # Application and dependency composition
  index.ts               # Server entry point
  contracts/             # Request and response schemas
  domain/                # Domain errors and rules
  infrastructure/        # Database and logging implementations
  middleware/            # Security, validation, errors, and request logging
  routes/                # HTTP route handlers
  services/              # Application services
  docs/                  # OpenAPI configuration
frontend/src/
  pages/                 # Route-level pages
  features/              # Feature components, hooks, and API operations
  components/            # Shared layout and shadcn UI components
  lib/                   # API client, query client, and utilities
  styles/                # Global theme
shared/                  # Contracts shared by the API and frontend
tests/                   # API, database, service, and contract tests
```

## API

| Method | Path                        | Description                        |
| ------ | --------------------------- | ---------------------------------- |
| GET    | `/api/v1/health`            | Empty `200` health response        |
| GET    | `/api/v1/state`             | Returns the application status     |
| POST   | `/api/v1/counter/increment` | Increments and returns the counter |
| POST   | `/api/v1/counter/reset`     | Resets and returns the counter     |
| GET    | `/api/v1/events`            | Server-sent counter updates        |
| GET    | `/api/v1/openapi.json`      | Runtime-generated OpenAPI document |
| GET    | `/api/v1/docs`              | Interactive API documentation      |

Counter mutations require an `Origin` header matching `APP_ORIGIN` and a JSON body of `{}`.

Error responses contain a human-readable `message` and a stable `error` code:

```json
{
  "message": "Route not found.",
  "error": "route_not_found"
}
```

## Database

The database uses Drizzle with SQLite. The default database is `./data/app.db`; the data directory is ignored by Git. Schema definitions are in `api/infrastructure/db/schema.ts`, and migrations are in `drizzle/`.

## Documentation

OpenAPI is generated on demand by the running application at `/api/v1/openapi.json`. Interactive documentation is available at `/api/v1/docs`; no generated `docs/openapi.json` artifact is required.
