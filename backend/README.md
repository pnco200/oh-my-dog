# OhMyDog! API

[Project overview and booking walkthrough](../README.md) · [Web client](../frontend/README.md)

Run all commands from `backend/`. The API uses NestJS 8, TypeORM 0.3 and PostgreSQL. The local setup was exercised with Node.js 24.3, npm 11.5 and PostgreSQL 16. Git may be needed for a dependency pinned to a GitHub commit.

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

Keep `HOST=127.0.0.1`, `PORT=3000` and both database automation flags set to `false`. Leave email and Spaces settings empty. Start from a shell without overriding database or `NODE_ENV` variables. Check the target before applying migrations. Some migrations drop and recreate columns.

```powershell
Copy-Item src/common/envs/development.env src/common/envs/test.env
npm run build
npm run migration:run
npm run demo
npm run start:prod
```

The [demo script](scripts/demo.cjs) reads `development.env` directly. It requires the loopback database above, refuses populated demo tables and inserts both roles, two accounts, Luna and one consultation reason in a transaction. Save the two generated passwords when they appear. No email or file upload is involved. The migrations alone create the schema without the demo records.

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

Use `npm run start:dev` for watch mode. The [environment resolver](src/common/helper/env.helper.ts) uses `development.env` by default, `<NODE_ENV>.env` when specified, and `.env` as a fallback. Nest copies environment files into `dist/common/envs/` at build time. Rebuild after changing them. Never distribute that directory.

```sh
npm run build
npx tsc --noEmit --incremental false
npm test -- --runInBand
npm run test:e2e -- --runInBand
```

The [HTTP tests](test/app.e2e-spec.ts) use the compiled application, `test.env` and a migrated local database. Unit tests cover the greeting service, appointment decisions and missing storage configuration. Use `npm run test:cov` for unit coverage.

The [CLI data source](src/ormconfig.ts) reads compiled migrations. After building, generate a migration with `npx typeorm migration:generate ./src/migrations/ChangeName -d ./dist/ormconfig.js`. Review the SQL before rebuilding and applying it. Use `npm run migration:revert` only on a disposable database. It undoes the latest migration and can remove data. Avoid `npm run schema:sync` on any database you need to keep.

## Local use only

- Several endpoints decode tokens without verifying them or put them in URLs. Some responses include related user records. Keep the API private and avoid sharing request logs or raw responses.
- The [donation simulator](src/api/donation/entity/card.entity.ts) stores card numbers and security codes. Use fictional data only.
- Registration sends a generated password by email. The mail flows use `EMAIL_SERVICE`, `EMAIL_USER` and `EMAIL_PASSWORD`. Confirmation and recovery also need their own URLs. The demo bypasses mail.
- [Uploads](src/api/spaces/service/spaces.service.ts) require both Spaces keys, a bucket and its public URL. Uploads target the SFO3 region and request public read access. Leave these fields blank for local use.
