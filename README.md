# Fullstack Template

A reusable fullstack template with a Hono API, React frontend, TypeScript, TanStack Query, shadcn/Base UI, Tailwind CSS, Drizzle, SQLite, Valibot, and OpenAPI documentation.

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
- API documentation: http://127.0.0.1:3000/api/docs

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

| Method | Path                     | Description                        |
| ------ | ------------------------ | ---------------------------------- |
| GET    | `/api/health`            | Empty `200` health response        |
| GET    | `/api/state`             | Returns the application status     |
| POST   | `/api/counter/increment` | Increments and returns the counter |
| POST   | `/api/counter/reset`     | Resets and returns the counter     |
| GET    | `/api/events`            | Server-sent counter updates        |
| GET    | `/api/openapi.json`      | Runtime-generated OpenAPI document |
| GET    | `/api/docs`              | Interactive API documentation      |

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

OpenAPI is generated on demand by the running application at `/api/openapi.json`. Interactive documentation is available at `/api/docs`; no generated `docs/openapi.json` artifact is required.
