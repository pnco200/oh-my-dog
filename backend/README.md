# OhMyDog! API

[Project overview and booking walkthrough](../README.md) · [Web client](../frontend/README.md)

The API uses NestJS 8, TypeORM 0.3 and PostgreSQL. Run commands from `backend/`. The demo was tested with Node.js 24.3, npm 11.5 and PostgreSQL 16. Install Git for the dependency pinned to a GitHub commit.

## Local setup

Create an **empty local database** named `ohmydog_demo` with the default `public` schema. Use a database account that can create tables there. If PostgreSQL command-line tools are available, run `createdb -h 127.0.0.1 -U postgres ohmydog_demo`.

Install the locked dependencies and copy the [configuration template](src/common/envs/.env.example). Commands below use PowerShell. In a POSIX shell, replace `Copy-Item` with `cp`.

```powershell
npm ci --ignore-scripts --no-audit --no-fund
Copy-Item src/common/envs/.env.example src/common/envs/development.env
```

Set `DATABASE_USER`, `DATABASE_PASSWORD` and `DATABASE_PORT` for your local instance. Generate a separate value for each of `JWT_KEY`, `EMAIL_JWT_KEY` and `SECRET_API_KEY` by running the following command three times. Keep the values private.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Keep the default host, port and database flags. Leave optional integrations blank. Before running migrations, check that your shell settings point to the empty demo database. Some migrations recreate columns.

```powershell
Copy-Item src/common/envs/development.env src/common/envs/test.env
npm run build
npm run migration:run
npm run demo
npm run start:prod
```

Run the [demo script](scripts/demo.cjs) once on empty tables. It reads `development.env` and creates two accounts, Luna and a consultation reason. Save the passwords it prints for the [booking walkthrough](../README.md#try-a-booking).

Open [Swagger UI](http://localhost:3000/ing) or run the following check.

```sh
curl http://localhost:3000/ing/appointment/getAllMotives
```

With the demo data, the endpoint returns HTTP 200 and the following response. An empty catalog returns HTTP 204 with no response body.

```json
{
  "message": "Se encontraron motivos",
  "status": 200,
  "body": [{ "id": 4, "name": "Consulta general", "price": "1500" }]
}
```

## Development and verification

Use `npm run start:dev` for watch mode. The [environment resolver](src/common/helper/env.helper.ts) loads `development.env` by default, `<NODE_ENV>.env` when specified, and `.env` as a fallback. Rebuild after changing these files because Nest copies them into `dist/common/envs/`.

```sh
npm run build
npx tsc --noEmit --incremental false
npm test -- --runInBand
npm run test:e2e -- --runInBand
```

The [HTTP tests](test/app.e2e-spec.ts) use the compiled application, `test.env` and a migrated local database. Use `npm run test:cov` for unit coverage.

The [CLI](src/ormconfig.ts) uses compiled migrations. After building, run `npx typeorm migration:generate ./src/migrations/ChangeName -d ./dist/ormconfig.js`. Review the SQL and rebuild before applying it. Use `npm run migration:revert` and `npm run schema:sync` only on disposable databases because both can remove data.
