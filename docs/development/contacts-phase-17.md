# Phase 17 Contacts implementation evidence

Phase 17 is in progress. This record links implementation evidence to the approved [Contacts requirements](../product/requirements/contacts.md) and [API inventory](../architecture/api-inventory.md). Product decisions remain in their authoritative registers.

## Feature traceability

All rows use ENT-015 Contact. ENT-016 Company and ENT-017 Contact–Company Link support association. ContactNote and ContactNoteRevision support note history. The UI surface is /contacts unless marked unavailable. Permission names below use the contacts prefix except companies.view.

| Feature | Requirements / rules / acceptance | Models | API / permission | Evidence and status |
| --- | --- | --- | --- | --- |
| F-03-01 | FR-042, BR-026/035/039, AC-087/088 | Contact | API-046, view | Scoped list and paging, filters, page selection and locally stored column preferences. Integration and browser coverage. |
| F-03-02 | FR-043, BR-026/027/036, AC-089/090 | Contact, Company, ContactNote | API-046-detail, view; companies.view; manage_notes | Detail dialog with independently scoped company and notes. Integration scope tests. Implemented core. |
| F-03-03 | FR-044, BR-025/029/030/031/040, AC-091/092 | Contact | API-047/048, create/update; delete disabled | Create and edit forms, validation and duplicate review. Contract, integration and browser tests. Permanent deletion blocked by OQ-042. |
| F-03-04 | FR-045, BR-029/030/040, AC-093/094 | Contact, links | API-050/051, archive/restore | Lifecycle and history preservation, integration and browser tests. Implemented core. |
| F-03-05 | FR-046, BR-033/040, AC-095/096 | Contact | update and file authority | Blocked by OQ-043 file controls. No upload surface. |
| F-03-06 | FR-047, BR-027/028/040, AC-097/098 | Company, ContactCompanyLink | API-054, associate_company and companies.view | Dated primary link and independent authorization. Integration history test. Minimal Company persistence only. |
| F-03-07 | FR-048, BR-028/040, AC-099/100 | Contact | API-052/053, assign_owner/assign | Source and destination checks, delegation, active eligibility and audit. Integration transfer test. ID entry is available in action dialogs. |
| F-03-08 | FR-049, BR-032/026, AC-101/102 | Future tag and segment membership | API-055/056, manage_tags/manage_segments | Deferred. Shared label catalog and membership capabilities are not implemented. |
| F-03-09 | FR-050, BR-033/040, AC-103/104 | ContactNote, ContactNoteRevision | API-057/058, manage_notes/manage_attachments | Partial. Author edits retain revisions, parent access required. Integration test. Attachments blocked by OQ-043. Removal remains disabled. |
| F-03-10 | FR-051, BR-039/026, AC-105/106 | Future business events | API-059, view_timeline | Deferred until permission-aware business event projections exist. Security audit is separate. |
| F-03-11 | FR-052, BR-036/026, AC-107/108 | Future Deal | API-060, view_deals | Deferred to Deals implementation. |
| F-03-12 | FR-053, BR-031/040, AC-109/110 | Contact, links | API-061, detect_duplicates | Scoped email, phone and name with visible company matching. Reasoned override and audit. Integration tests. No merge. |
| F-03-13 | FR-054, BR-037/040, AC-111/112 | Contact, Operation | API-062, bulk plus action grants | Partial. Current-page archive and restore with per-record outcomes and idempotent reconciliation. Integration tests. Transfer, assignment, labels and export remain deferred. |
| F-03-14 | FR-055, BR-038/031/037/040, AC-113/114 | Future import/export jobs | API-063/064, import/export | Deferred to shared import/export workflow with preview, mapping and safe export. |

## Persistence and security

Migrations 202612270001_contacts and 202612270002_contact_note_history are additive. Composite foreign keys protect organization boundaries for links and notes. A partial unique index allows one current primary company link. Owner, assignee and team eligibility are checked in the service under the organization lock. Email and phone are deliberately nonunique. Ownership changes do not cascade. The service records previous ownership and assignment in audit metadata.

All commands revalidate the session and grants under the same organization lock used by access changes. Versions prevent lost updates. Idempotency keys are bound to command fingerprints. Bulk reserves its batch key and uses derived per-record keys. An interrupted batch can be reconciled with the same request. Read scope is applied before pagination. Signed cursors bind the actor and query. Duplicate candidates require both view and detection scope. No hidden candidate counts are returned.

Matching uses normalized exact email and phone and normalized name with an independently visible company. This is a conservative candidate heuristic. Advanced fuzzy matching and cross-country phone normalization remain open. Explicit override reasons are recorded. Note edits currently support the original author with current permission; independent authority to edit another author's note is not defined. Only the latest 100 notes are displayed. Note removal remains disabled pending retention decisions.

## Interface and limits

The protected Contacts page uses shared shell, table, dialogs, controls and notifications. It supports search, status and geographic filters, owner, assignee and team filters, name sorting, cursor paging, page selection, locally stored column visibility, details, create/edit, lifecycle actions, assignment, company association, notes and duplicate review. Assignment and company dialogs currently accept identifiers because authorized directory pickers are not available.

The [reference manifest](../../design/references/REFERENCE-MANIFEST.md) defines the visual hierarchy. The accepted Phase 16.1 shell and tokens are reused. Visual screenshots contain synthetic records only. Manual Product Owner acceptance of Contacts remains pending.

The table presents responsive cards on narrow screens. Permission and team changes alter the session access revision and clear cached business data on the next session recheck. Server checks remain authoritative for every request.

## Verification and commands

Run `npm run db:generate`, `npm run test:migrate`, `npm run test:integration`, `npm run check:local` and `npm run build`. Run `npm run test:contacts-browser` against the built application and validated isolated test database. Set `CAPTURE_PHASE_17=1` to capture synthetic screenshots under design/reviews/phase-17. The browser runner uses installed Microsoft Edge. Run `node scripts/test-contacts-seed.mjs` to verify repeatable development seed data on the isolated test target.

Final verification passed 32 unit and component tests, 18 PostgreSQL integration tests with one existing test skipped, TypeScript, ESLint, documentation checks and the production build. One real browser journey passed creation, editing, search, archive, restore, failed-request recovery and permission denial. Axe and overflow checks passed for English and Persian, light and dark, at 1440, 768 and 390 pixels. System theme and reduced motion were exercised in the browser. Twelve screenshots are in [Phase 17 visual evidence](../../design/reviews/phase-17/). Automated checks do not replace manual assistive technology or owner review.

Both additive migrations were deployed and reported up to date on the local development database. The isolated test database also applied both migrations successfully. The development database was not reset.

The normal local seed accepts `npm run db:seed -- --contacts-profile=development`, `demo` or `stress`. Profiles contain 40, 250 and 10,000 synthetic contacts respectively. Seeds create no credentials or permission grants. Existing records are preserved. Development migration is a separate explicit local operation. Never reset a database for this workflow.

Repeated development and stress seeds were verified on the isolated test database. With 10,000 synthetic contacts, 30 local first-page database queries measured a median of 3 ms and p95 of 7 ms. This measurement excludes HTTP, authorization and rendering. Run `node scripts/test-contacts-seed.mjs stress` and `node scripts/measure-contacts.mjs` to reproduce on the validated test target. The demo profile was not separately benchmarked.

## Remaining gates

Phase 17 remains in progress until essential quality gates and owner review are complete. No Phase 18 work has started. Docker, deployment TLS, screen reader review and production load testing retain their existing project-level gates. Full bulk scope, directory selection and related module dependencies remain open.

## Phase 17.1 permission governance

The proposed local profile covers implemented Contacts operations and minimal company association. Policy-blocked operations remain disabled. The owner must approve the exact profile before provisioning the local administrator. This work does not close the Contacts functional or visual review.
