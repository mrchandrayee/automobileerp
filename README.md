# IAPFSAI — Automotive Dealership Operations Platform

An IAPFSAI automotive dealership operations platform demo for reviewing lead-to-delivery and after-sales workflows.

## Demo access
Open `/login` and choose one of the available demo roles:
- Admin
- Manager
- Sales
- Bank Agent
- Insurance Agent
- Technician

Role selection previews a role-specific workspace and navigation. It is a demo role switch, **not production authentication**.

## Included workflows
- Leads, sales pipeline, customers and vehicle inventory
- Test-drive / service appointments, service history and warranty
- Payments, dealer records, users and analytics
- Loan applications: lender, requested amount, documents/checklist, status and follow-up
- Insurance applications: insurer/plan, premium, quotation, customer approval and policy status

## Run locally
```bash
npm install
npm run dev
``
Open http://localhost:3000/login.

## Checks
```bash
npm run lint
npm run typecheck
npm run build
npm run check
``

## Demo limitations
This is an IAPFSAI interactive prototype using sample records saved in browser local storage. It does not provide server-backed multi-tenant data, real login/password authentication, enforced role permissions, document upload/storage, bank/CIBIL APIs, insurer APIs, telephony, payment processing, RTO/Vahan integrations, or production notifications. Do not enter real customer or financial data.

## Ownership
Designed and developed by IAPFSAI Technologies Private Limited.

Copyright © 2026 IAPFSAI Technologies Private Limited. All rights reserved. These capabilities require a separately scoped backend and authorized provider integrations.
