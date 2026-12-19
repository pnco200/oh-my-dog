# OhMyDog! web client

[Project overview](../README.md) · [API setup](../backend/README.md#local-setup)

The [owner](pages/user) and [clinic](pages/admin) views use Next.js 13 (Pages Router), React 18, Material UI 5 and TypeScript.

## Local setup

Start the API on port 3000. Run these commands from `frontend/` with Node.js and npm (tested with 24.3 and 11.5). In a POSIX shell, use `cp` instead of `Copy-Item`.

```powershell
npm ci --ignore-scripts --no-audit --no-fund
Copy-Item .env.example .env.local
npm run dev -- -H 127.0.0.1 -p 3001
```

Open [the login page](http://localhost:3001/auth/login). Use **Acceder Como Invitado** to browse community features or follow the [two-session booking walkthrough](../README.md#try-a-booking) with the generated accounts.

Keep the ports in the [configuration template](.env.example) and start command. Several pages use `localhost:3000` for API requests and `localhost:3001` for navigation.

## Verification

Stop the development server before running a production build in the same directory.

```sh
npx tsc --noEmit --incremental false
npm run build
npm start -- -H 127.0.0.1 -p 3001
```

For the booking walkthrough, use a private window for the second account so the two sessions keep separate cookies.
