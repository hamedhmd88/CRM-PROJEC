---
name: crm-api-contracts
description: Specify and review CRM API contracts, trusted backend boundaries and recovery behavior for domain operations.
---

Read docs/architecture/api-contracts.md and backend-specifications.md. Resolve feature and permission IDs through api-inventory.md and the owning requirements matrix.

Check transport validation, current authorization and record scope at the application boundary. Keep domain rules in services. Verify transaction ownership, version checks, idempotency, audit and outbox for consequential writes.

Run node scripts/generate-api-inventory.cjs --check after contract changes. Review affected security and commercial skills. Record unresolved policy decisions and test evidence in the owning documents.
