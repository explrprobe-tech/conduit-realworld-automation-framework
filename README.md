# conduit-realworld-automation-framework
[![tests](https://github.com/explrprobe-tech/conduit-realworld-automation-framework/actions/workflows/tests-ci-pipelines.yml/badge.svg?branch=main)](https://github.com/explrprobe-tech/conduit-realworld-automation-framework/actions/workflows/tests-ci-pipelines.yml)

Test automation framework for the [RealWorld Conduit](https://github.com/TonyMckes/conduit-realworld-example-app) app: API, UI and database checks.

**Status:** in progress. The local test stand, CI and the first API and UI tests are ready; wider test coverage is next.

## Requirements

- Docker Desktop with Docker Compose v2

## Quick start

```bash
docker compose up --build
```

Open http://localhost:3001. The site and the API (`/api/...`) are served on the same port.

No setup is needed: every setting has a default value for local runs.

### In Docker

No Node.js or browsers needed on your machine. One command starts the database and the app, waits until they are ready, and runs the tests:

```bash
docker compose run --rm --build tests
```

The HTML report is saved to `playwright-report/index.html`. The app keeps running after the tests; stop it with `docker compose down`.

### Locally

The app must be running first: `docker compose up -d --build`.

Requires Node.js 22+.

```bash
npm ci
npx playwright install chromium
npx playwright test
```

| Command | What it does |
|---|---|
| `npx playwright test --ui` | Run tests in UI mode |
| `npx playwright show-report` | Open the HTML report |
| `npm run typecheck` | Check TypeScript types |

`BASE_URL` sets the app address. Default: `http://localhost:3001`.

## Services

| Service | What it is | Port on your machine |
|---|---|---|
| `conduit-app` | Conduit app (Node.js, production mode, pinned to upstream commit `5e127d8`) | `127.0.0.1:3001` |
| `conduit-db` | PostgreSQL 18 | `127.0.0.1:5432` |

- `conduit-app` starts only after `conduit-db` passes its health check (`pg_isready`).
- Database data is stored in the named volume `conduit-db-data`, so it survives `docker compose down`.
- Ports are bound to `127.0.0.1`, so they are reachable from your machine only.

## Configuration

All settings have defaults, so a `.env` file is optional. To override them:

```bash
cp .env.example .env      # Windows PowerShell: copy .env.example .env
```

Then edit the values in `.env`. The `.env` file is ignored by git.

| Variable | Default | Purpose |
|---|---|---|
| `DB_NAME` | `myapp_db` | Database name |
| `DB_USER` | `myuser` | Database user |
| `DB_PASSWORD` | `mypassword` | Database password |
| `JWT_KEY` | `jwt_key_only_for_dev` | Secret the app uses to sign login tokens |

> ⚠️ The defaults are for local runs only. Override them for any shared environment.

> ⚠️ PostgreSQL applies `DB_USER` / `DB_PASSWORD` only when it creates an empty database. After you change them, reset the volume: `docker compose down -v`.

## Useful commands

| Command | What it does |
|---|---|
| `docker compose up --build` | Build images and start the stand |
| `docker compose down` | Stop the stand, keep the data |
| `docker compose down -v` | Stop the stand and delete the database |
| `docker compose ps` | Show services and health status |
| `docker compose logs -f conduit-app` | Follow the app logs |
| `docker compose exec conduit-db psql -U myuser -d myapp_db` | Open `psql` in the database |

Table names start with a capital letter, so use double quotes in SQL: `SELECT * FROM "Users";`

## Project history

Earlier stages are kept for reference and are not used by `docker-compose.yml`:

- `DockerFile.postgresql`: stage 1, PostgreSQL as a standalone container.
- `DockerFile.sqlite-realworld-conduit-app`: stage 2, the app with SQLite in a single container.
