# Recruitment Accelerator (Minimal-dependency Demo)

## Concept note (1 page)
### Pain Points
1. **Fragmented workflow** — Sourcing, interviewing, and onboarding live in different tools (LinkedIn, spreadsheets, Calendly, Docs) causing context loss and manual sync.
2. **Scheduling friction** — Heavy dependence on third-party schedulers (Calendly) and manual interview coordination.
3. **Onboarding slippage** — No lightweight centralized checklist; HR loses track of paperwork and asset provisioning.

### Proposed Solution
A lightweight, self-hosted Recruitment Accelerator that:
- Centralizes candidates, jobs, applications, interviews, and onboarding checklists.
- Provides simple scheduling stored in-app (no external calendar dependency).
- Uses file-based SQLite DB; deployable on a single VM or laptop — minimal external integrations.

**How it's different / efficient**
- Single repository with REST API + minimal frontend (static) — easy to run.
- Uses SQLite (no external DB), native email/sms integrations optional later.
- Reduces dependency on external schedulers by storing interview slots and reminders in-app.

### Key Features (MVP)
- Candidate & Job CRUD
- Application linking (candidate → job)
- In-app interview scheduling (stores UTC ISO times)
- Onboarding checklist templates
- Export/import CSV (future)

### How it reduces external dependency
- Built-in scheduling and checklist features replace Calendly/Notion basics.
- SQLite DB avoids managed DB services.
- Simple static frontend (no build step required for demo).

## 2-3 Week Timeline (Phase-by-phase)
Week 1: MVP backend + DB schema + static frontend (this demo).
Week 2: Add search & filters, CSV import/export, basic auth, interview reminders.
Week 3: Polish UI, add small integrations (optional email via SMTP), packaging as Docker image.

## Deliverables included
- /server — Express + SQLite backend
- /client — static frontend (index.html)
- README with run steps and simple API description

## How to run (short)
1. Install Node.js (v16+).
2. Server:
   - cd server
   - npm install
   - npm run init-db
   - npm start
3. Client:
   - open client/index.html in browser (or serve via simple static server)
4. Server runs at http://localhost:4000

(Full instructions included in RELEASE_NOTES.txt)
