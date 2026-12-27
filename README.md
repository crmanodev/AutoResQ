# AutoResQ

RoadAssist is a unified, mobile-first roadside assistance platform with:

- Customer experience: find nearby mechanics, describe vehicle issues, select a location, and compare sample providers.
- Mechanic experience: manage a business profile, availability, services, insights, subscriptions, and account settings.

This repository uses hardcoded demo data and local JSON seed files. Analytics, subscriptions, payments, OTPs, verification states, and availability are illustrative. Supabase and real payment integrations are intentionally not connected.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000/login`.

Use any 10-digit mobile number and demo OTP `123456`.

- Customer role: redirects to `/customer`
- Mechanic role: redirects to `/mechanic`

## Routes

- `/login`
- `/customer`
- `/customer/search`
- `/customer/mechanics/[id]`
- `/customer/recent`
- `/customer/help`
- `/customer/profile`
- `/mechanic`
- `/mechanic/business`
- `/mechanic/insights`
- `/mechanic/plans`
- `/mechanic/billing`
- `/mechanic/profile`

## Verification

```bash
npm run build
npm run lint
npm test
npm run test:e2e
```

Demo authentication and authorization are for development only. Production requires server-side authentication and Supabase Row Level Security.
