# Security architecture

## Identity and sessions

Better Auth owns credential verification, password hashing, authentication identity and session persistence through a verified Prisma adapter. CRM owns account eligibility, invitation policy, role assignments, delegation and recovery administrator protection. Map provider identities to stable CRM user identities. Review adapter schema and lifecycle hooks before adoption. Prevent public registration and allow administrator-issued invitations only.

Invitation tokens expire after 72 hours. Reissue revokes earlier tokens and acceptance consumes the current token atomically. Password recovery tokens expire after 30 minutes and are single-use. Successful recovery revokes prior sessions. Single-factor passwords require at least 15 characters, support long passwords without silent truncation and have no arbitrary periodic changes. Use provider-supported hashing and token mechanisms. Verify limits and algorithm behavior before adoption.

Idle timeout is 30 minutes and ordinary absolute lifetime is 12 hours. Remember Me has a maximum duration of 30 days. Keep idle, absolute and remembered limits distinct. Revalidate eligibility and revocation on protected requests. Renew only within policy limits. Rotate session identifiers at authentication and sensitive changes. Support logout and logout from all sessions. Suspension and deactivation deny access immediately. Reauthentication for privileged operations and concurrent session policy remain OQ-041 proposals. MFA may be added through provider capabilities after approval.

Use secure, HttpOnly, SameSite cookies and HTTPS in deployed environments. Validate origins and CSRF protections for mutations. Prevent fixation and enumeration with generic recovery responses and constant behavior where practical. Apply rate limiting and lockout abuse controls with reviewable thresholds. No thresholds are approved here. Use Mailpit locally and an approved transport elsewhere. Never log passwords, tokens or cookies.

```mermaid
sequenceDiagram
  participant B as Browser
  participant H as Better Auth
  participant C as CRM access service
  participant D as PostgreSQL
  B->>H: Credentials
  H->>D: Verify identity and session
  H-->>B: Protected session cookie
  B->>C: Protected operation
  C->>D: Current eligibility and effective grants
  C-->>B: Scoped result or denial
```

## Authorization

Default deny. Evaluate the requested resource and action against currently effective grants. Union positive grants for that permission only. Own, Assigned, Team and Organization scopes are independent predicates. Ownership and assignment remain independent. Support seven system roles, custom roles, multiple assignments and memberships, and optional primary team. Pending grants confer no access. Preserve pending sensitive Sales Manager permissions.

Evaluate delegation against the delegator's current authority and approved boundaries. Protect the last effective recovery administrator using a serialized transaction. Reevaluate after role, membership or account changes. Do not rely on stale session claims for grants. Apply predicates in queries and check resource actions before writes. Scope related records independently. Restrict fields where required by product policy.

Apply the same checks to Route Handlers, Server Actions, direct service calls, lists, detail, search, counts, dashboards, geographic aggregates, attachments, notifications, imports, exports and jobs. Bulk actions evaluate every record. Revalidate access when delivering generated exports. RLS is optional defense in depth after connection-pool and transaction-local context tests. Do not adopt a second policy engine by default.

## Trust boundaries and controls

| Threat | Control owner and future verification |
|---|---|
| Broken access control | Domain services and scoped queries, negative cross-role and cross-record tests |
| Injection | Parameterized ORM access, allowlisted filters and report fields, malicious input tests |
| Session abuse and CSRF | Provider and request boundary, cookie, origin, rotation and revocation tests |
| XSS | React escaping, sanitized rich content and CSP review, hostile content tests |
| Sensitive data exposure | DTO allowlists, redacted logs and audit, permission and export tests |
| File abuse and traversal | Private storage adapter, generated keys, content checks and quarantine policy, hostile upload tests |
| Spreadsheet injection | Export serializer neutralizes formula-like cells, spreadsheet fixture tests |
| Resource exhaustion | Bounded queries, streaming, workload limits and controlled retries, load tests |
| Race conditions | Database uniqueness, version checks and coordinated transactions, concurrent tests |
| Unsafe caching | Request-scoped authorization and isolated client cache, account-switch and revocation tests |
| Supply chain | Locked dependencies, peer and advisory review, clean installation checks |
| SSRF | Avoid arbitrary remote URLs, allowlist any approved outbound destinations, redirect tests |
| Secrets | Server-only configuration and rotation, scan logs and bundles |

## Privacy and audit

Store attributable, minimal audit records with action, resource, outcome, timestamp and correlation ID. Use allowlisted before and after fields. Exclude credentials and sensitive payloads. System actors have explicit identities. Authorize audit access and exports. Append-oriented storage does not provide tamper-proof guarantees. Retention and anonymization remain OQ-042, with permanent deletion disabled until policy approval. File limits and scanning requirements remain OQ-043. Test policy enforcement before enabling affected operations.

## Approved enforcement points

At every server entry resolve the current session, check account eligibility and evaluate the requested action against current effective grants. Apply record predicates before listing, counting or aggregating. Recheck referenced records on writes within the transaction. Deny pending grants, including sensitive Sales Manager permissions. Clear client caches after account or permission changes. OQ-041–043 remain open for security and privacy decisions.

## Phase 15 enforcement evidence

The restricted auth mount blocks signup, validates origins and returns safe responses without provider tokens. CRM session checks enforce eligibility, idle and absolute limits against the database. Administrative commands recheck permissions and delegation under an organization lock. Protected accounts cannot be changed through these commands. Successful commands write audit records and idempotency results in the same transaction. Invitation activation and remembered sessions remain disabled. The implementation is subject to the limitations recorded in the [backend checkpoint](backend-specifications.md).

## Phase 15.1 security findings

The previous protected-role check alone could miss a recovery administrator whose authority came from ordinary roles. The access service now checks effective organization grants and delegations for the required recovery actions on active credential-backed accounts inside the organization lock. Failed postconditions roll back the mutation and audit. The bootstrap refuses existing recovery authority or preconfigured protected-role grants. Future permission, role and delegation changes must share this lock and invariant.

Local authentication requests share rate-limit buckets when client identity resolves to the same address. Rapid test reruns produced a 429 and passed after the window expired. A production deployment must review trusted proxy and client-address handling, distributed abuse protection and recovery email reliability. Do not trust arbitrary forwarded headers. No production security certification is implied.
