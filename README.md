# OhMyDog!

**Next.js · React · Material UI · NestJS · TypeScript · TypeORM · PostgreSQL**

OhMyDog! connects dog owners with a veterinary clinic. Owners request a visit for a specific dog and track the clinic's decision. Staff review the upcoming schedule and maintain each dog's vaccination, deworming and weight records. The Spanish-language interface also covers adoption, lost and found reports, dog walkers, daycare and donation campaigns.

[Run the API](backend/README.md) · [Start the web app](frontend/README.md) · [Try a booking](#try-a-booking) · [Credits](#credits)

![Owner's appointment form showing Luna's morning visit for Consulta general with status CONFIRMADO](docs/images/owner.png)

## Try a booking

Use a local PostgreSQL database and two separate browser sessions. The screenshots show the running app with fictional data from the [demo script](backend/scripts/demo.cjs).

1. Follow the [backend setup](backend/README.md#local-setup) to migrate an empty database and generate two logins. Start the [frontend](frontend/README.md#local-setup) on port 3001.
2. Sign in as `owner@example.com`. In **Turnos**, select **Consulta general**, the next weekday, **Franja Mañana** and **Luna**. Choose **Solicitar Turno**. The new row reads **PENDIENTE**.
3. Submit the same request again. The API responds with HTTP 409 because Luna already has a pending appointment for that reason.
4. In a private window, sign in as `clinic@example.com`. Open **Administrar Agenda** and select **Confirmar**. Reload **Turnos** in the first window to see **CONFIRMADO**.

![Clinic agenda showing Luna's pending request and the Confirmar and Rechazar actions](docs/images/agenda.png)

## How scheduling works

```mermaid
flowchart LR
    Owner["Owner · Turnos"] -->|Request| API["NestJS appointment API"]
    Staff["Clinic · Agenda"] -->|Review and decide| API
    API --> Rules["AppointmentService"]
    Rules --> Repo["AppointmentRepository"]
    Repo -->|TypeORM| DB[(PostgreSQL)]
```

The [owner form](frontend/pages/user/turnos.tsx) checks opening days and shifts. The [service](backend/src/api/appointment/service/appointment.service.ts) checks ownership, appointment dates, pending requests and eligibility for certain procedures. It records the owner's available discount on the appointment and resets the balance.

The [repository](backend/src/api/appointment/repository/appointment.repository.ts) uses both `isConfirmed` and `message` to distinguish pending requests from rejections. A pending request has no message. A rejection carries a reason, so the owner can submit another request. The [clinic agenda](frontend/pages/admin/agenda.tsx) shows upcoming requests and confirmations separately from rejection history.

## Scope

This Software Engineering II project is a local demonstration. Use fictional records only. The API does not consistently enforce authorization, and the donation simulator stores card fields. Keep both services on loopback and never enter real payment data. See the [API limitations](backend/README.md#local-use-only) and [frontend scope](frontend/README.md#scope).

## Credits

**Nicolas Panico** (`pnco200`), **Justina Guenaga** (`JustinaGuenaga`) and **Gaston Amantea** (`GastonAmantea`) developed the project in 2023. The source repositories are `GastonAmantea/ing-backend` and `GastonAmantea/ing-front`.

The backend uses the NestJS starter by Kamil Myśliwiec. The [backend manifest](backend/package.json) declares `UNLICENSED` and the [frontend manifest](frontend/package.json) declares `ISC`. No repository-wide license is specified.
