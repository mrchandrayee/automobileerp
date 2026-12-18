# IAPFSAI Automotive Dealership CRM & Operations Platform

**Designed and engineered by IAPFSAI Technologies Private Limited**

IAPFSAI builds production-focused software platforms that bring customer workflows, business operations and automation into one connected experience. This repository contains the interactive frontend demonstration of an automotive dealership CRM and operations platform, prepared around the dealership workflow shared for the client evaluation.

The solution is designed to complement an existing telecalling CRM rather than replace its lead management, calling, follow-up and WhatsApp capabilities. The dealership workspace focuses on the journey after customer enquiry: customer records, vehicle selection, test-drive coordination, bookings, finance documentation, insurance coordination, down-payment tracking and delivery readiness.

> **Demo scope:** This repository is a frontend demonstration with sample records and browser-local interactions. It is not connected to a live dealership database, telephony provider, bank, credit bureau, insurer, payment gateway, RTO/Vahan service or document-storage service.

## Client-oriented demonstration

The demonstration is organized around the dealership process below.

| Workflow area | Demonstration scope |
| --- | --- |
| Dealership overview | Booking pipeline, pending work, operational summaries and recent activity using sample data |
| Customer and lead journey | Customer context, vehicle interest, follow-up and sales records |
| Test drives and appointments | Appointment scheduling and status tracking |
| Booking management | Vehicle booking details, expected delivery and deposit status |
| Finance / loan coordination | Loan application records, lender details, document status and decision stages where represented in the demo |
| Insurance coordination | Insurance application records, insurer / plan details, quotation and policy status where represented in the demo |
| Document centre | KYC, finance, insurance and delivery document checklist records; no actual file upload service is connected |
| Payments | Sample payment records and payment status |
| Delivery readiness | Booking and handover progress represented through the available sample workflow |
| Team and workspace | Role-oriented navigation, settings and help information |

The intended end-to-end operating flow is:

1. A lead is captured and handled in the existing CRM.
2. The sales team works with the customer and the selected vehicle.
3. A test drive and booking are recorded.
4. Required customer and finance documents are collected and reviewed.
5. Finance and insurance progress is coordinated with the relevant external parties.
6. Down-payment and payment status are recorded.
7. The dealership confirms outstanding handover requirements before delivery.

The final production workflow, required approval rules and integration points must be validated with the client before connecting external services or processing real customer information.

## Technology

- **Frontend:** Next.js 16, React 19 and TypeScript
- **Styling:** Tailwind CSS 4 and custom responsive component styling
- **Icons:** Lucide React
- **Demonstration persistence:** Browser local storage

## Run locally

Requirements: Node.js compatible with the installed Next.js version and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available routes

The application uses the Next.js App Router.

| Route | Workspace |
| --- | --- |
| `/` | Dashboard |
| `/leads` | Leads |
| `/sales` | Sales |
| `/customers` | Customers |
| `/inventory` | Vehicle inventory |
| `/service` | Appointments |
| `/service/history` | Service history |
| `/service/warranty` | Warranty |
| `/marketing` | Marketing |
| `/payments` | Payments |
| `/loans` | Loan applications |
| `/insurance` | Insurance applications |
| `/bookings` | Bookings and delivery |
| `/documents` | Document centre |
| `/analytics` | Analytics |
| `/dealers` | Dealers |
| `/users` | Users and roles |
| `/settings` | Settings |
| `/help` | Help centre |
| `/login` | Demo role entry |

Some routes or workflows may be more complete than others. The route list describes the application surface, not a claim that every external integration or production operation is active.

## Demo data and limitations

- The demonstration uses fictional sample records. Do not enter real Aadhaar, PAN, bank statements, CIBIL information, customer documents or payment details.
- Record create, edit and delete actions are local demonstration interactions. Changes are stored in the current browser's local storage where available.
- The demo role selector is for evaluating role-oriented screens and navigation. It is **not** an authentication system or a server-enforced authorization boundary.
- Document status records are illustrative. Actual uploads, secure file storage, malware scanning, document verification and audit trails require backend implementation.
- Loan and insurance statuses are demonstration records. No bank, NBFC, credit bureau or insurer is connected, and no approval or policy is issued by this application.
- Payments and down-payment values shown in the demo are not payment transactions. No money is collected, transferred or reconciled.
- Telecalling, SIM-based calling, WhatsApp messaging, push notifications, mobile camera scanning and third-party APIs must be integrated and tested separately.
- Production use requires a secured backend, persistent database, tenant isolation, role-based access enforcement, audit logging, consent handling, operational monitoring and integration credentials.

## Quality checks

Run the repository checks before promoting changes:

```bash
npm run lint
npm run typecheck
npm run build
npm run check
```

## Product and delivery ownership

This software demonstration and its original implementation are developed and maintained by **IAPFSAI Technologies Private Limited**. Client-specific scope, branding, integrations, deployment configuration and production acceptance are governed by the applicable commercial agreement and written authorization.

## Copyright and permitted use

**Copyright © 2026 IAPFSAI Technologies Private Limited. All rights reserved.**

The original source code, application structure, UI implementation, visual assets created for this project, documentation and associated software materials in this repository are the intellectual property of IAPFSAI Technologies Private Limited, except for third-party libraries and materials that remain subject to their respective licences.

No part of this repository may be copied, republished, redistributed, sublicensed, sold, or used to create a competing or derivative commercial product without prior written permission from IAPFSAI Technologies Private Limited. Third-party dependencies remain governed by their own licences.

For licensing, partnership, implementation or deployment enquiries, contact IAPFSAI through [iapfsai.com](https://iapfsai.com).
