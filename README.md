# AxleOps

AxleOps is an independent, responsive Next.js frontend recreation for automotive dealership and workshop operations. It uses original demo branding and local sample data; it is not connected to the reference product or its services.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use the demo role choices on `/login` to enter. The email/password form is intentionally not connected to authentication.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
npm run check
```

## Routes and audit

The public reference audit, route inventory, feature matrix, and inferred entities are in [`replica/recon.md`](./replica/recon.md) and [`replica/features.csv`](./replica/features.csv). Architecture assumptions are in [`replica/architecture.md`](./replica/architecture.md); known gaps are in [`replica/limitations.md`](./replica/limitations.md).

## Demo behavior

Choose an Admin, Manager, Sales, or Technician demo role to see a distinct local dashboard and role-specific navigation. The dashboards summarize administration, dealership operations, sales, or workshop work using the same editable sample workspace. Create, edit, and delete records, search and filter lists, paginate, and navigate across the included modules. Changes are saved to this browser's local storage. Settings can restore the original sample data. Role selection does not enforce permissions, and no records are sent to a server.
