# Digital Yatayat (frontend)

Ticket booking for reputed coach operators in Nepal. React 19, TypeScript, Vite, Tailwind v4, React Query, react-hook-form + zod, zustand.

## Run

```
yarn
cp .env.example .env
yarn dev
```

The backend (`Project-be`) must be running on the address in `VITE_API_URL`.

## Structure

- `src/app/home` public pages: landing, trip search, trip detail with seat map, my tickets, ticket, contact
- `src/app/auth` login, register, verify email
- `src/app/dashboard`, `trips`, `operators`, `bookings` admin screens
- `src/components/{ui,forms,layout,app}` shared pieces
- `src/services` axios classes, `src/hook/api` react-query hooks
- `src/constants/site.ts` contact details, cities and amenities. Change the sample details here.

Times are stored in UTC and shown in Nepal time (UTC+05:45).
# Digital-YataYat-FE
