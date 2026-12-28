---
name: crm-security-review
description: Review CRM authentication, authorization, tenant scope and sensitive operations when changing trusted server boundaries.
---

Read the active domain requirements, access decisions and architecture security contracts. Identify the actor, action, resource and tenant scope at each trusted entry point.

Check session eligibility, revocation, server-side authorization, field exposure, audit and denial behavior. UI visibility never grants access. Include negative tests for cross-tenant access, stale permissions and session changes.

Keep unresolved session, file and privacy policies open under their owning questions. Escalate decisions to their owners. Avoid recording credentials or sensitive payloads in logs.

For API work, review docs/architecture/api-contracts.md and backend-specifications.md. Test trusted boundary guards, scoped operation status and stream revocation.

For access mutations, verify effective recovery authority under the organization lock across active credentials, grants and delegations. Test concurrent changes and transactional audit with an isolated PostgreSQL target. Follow docs/architecture/testing-strategy.md.
