# OhMyDog! web client

[Project overview](../README.md) · [API setup](../backend/README.md#local-setup)

Run commands from `frontend/` with Node.js and npm. The client uses Next.js 13 (Pages Router), React 18, Material UI 5 and TypeScript. The local setup was exercised with Node.js 24.3 and npm 11.5.

## Local setup

Start the API on port 3000 first. Copy the [public configuration template](.env.example) using PowerShell, or use `cp` in a POSIX shell.

```powershell
npm ci --ignore-scripts --no-audit --no-fund
Copy-Item .env.example .env.local
npm run dev -- -H 127.0.0.1 -p 3001
```

Open [the login page](http://localhost:3001/auth/login). Use **Acceder Como Invitado** to browse community features or follow the [two-session booking walkthrough](../README.md#try-a-booking) with the generated accounts.

Keep the browser hostname `localhost` and these ports. The [shared Axios client](api/bigFanApi.ts) reads `NEXT_PUBLIC_SERVICE_URL`, but several pages call `http://localhost:3000/ing` directly and some navigation links target port 3001. Browser configuration is public. Never place credentials in `NEXT_PUBLIC_*` variables.

## Verification

Stop the development server before running a production build in the same directory.

```sh
npx tsc --noEmit --incremental false
npm run build
npm start -- -H 127.0.0.1 -p 3001
```

The package has no automated frontend test suite. For a browser check, sign in, submit a request, verify duplicate rejection and confirm the appointment from the clinic session. Use separate browser profiles or a private window because the [auth provider](context/auth/AuthProvider.tsx) stores the current session in cookies.

## Scope

- [Owner pages](pages/user) cover appointments, adoption, lost and found, breeding, donations and local care services. [Clinic pages](pages/admin) cover the agenda, client registration, dog records, campaigns and directories.
- The [Web3 utilities](services/web3), [sample pages](pages/hola) and template [terms](pages/terms.tsx) and [privacy text](pages/privacy.tsx) are separate from the veterinary workflow. The demo needs no wallet, external identity provider or chain configuration. Those template texts describe a different service.
- Use fictional records only. Read the [API limitations](../backend/README.md#local-use-only) before trying registration, uploads or donations.
