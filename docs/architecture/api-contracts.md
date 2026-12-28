# API contracts

## Ownership and status

This is the Phase 13 contract convention and proposed transport baseline. Product requirements and permission records retain their approval status. [API inventory](api-inventory.md) identifies proposed operations and links their source records. [Backend specifications](backend-specifications.md) owns execution rules. The [requirements matrix](../product/requirements/traceability-matrix.md) owns feature, FR, BR, AC, ENT and INV links. No endpoint or grant is implemented by this document.

## Boundaries and routes

Use /api/v1 for CRM HTTP contracts. Lowercase plural resources use hyphenated names. GET collection and GET by opaque ID read, POST creates, PATCH changes allowlisted fields. Explicit POST actions express transitions. Resource paths never accept client tenant authority. The provider owns its authentication routes and cookies; its adapter maps identities to CRM users. Keep provider routes outside the CRM version namespace and verify exact paths against the installed provider during Phase 15. Use /api/v1/session for the authorized CRM session projection. Server Components call authorized application services directly. Route Handlers and Server Actions share those services and policies. Client Components use typed HTTP clients. Only server modules import Prisma.

## Transport

JSON uses UTF-8. Send Content-Type application/json for JSON bodies and Accept application/json. Generate a request ID at the trusted boundary and return X-Request-ID. Validate path, query and body independently, reject unknown mutation fields, bound sizes and normalize before service calls. Never accept role grants, actor identity or scope from an untrusted payload without policy validation. Responses expose explicit DTO fields.

GET returns 200 with the resource or collection. POST creation returns 201 and Location. Successful commands return 200 with the current authorized representation or operation result. A bodyless successful action may return 204. Async acceptance returns 202 with operationId and a scoped status URL. GET never mutates. File and SSE responses use their own content types.

Collections accept limit (1–100, default 25), cursor, sort and allowlisted filters. Cursor binds normalized filters, sort, scope and a stable ID tie-breaker. Reject invalid or expired cursors with 400. Return items and page with nextCursor and hasMore. Counts are optional and scoped. Filter values are typed, dates use canonical ISO values, and sorting uses allowlisted fields. Never interpolate SQL identifiers from input.

## Error contract

Use RFC 9457 application/problem+json with type, title, status, code, requestId and optional fieldErrors containing path and code. Use stable codes without raw database messages. 400 INVALID_INPUT covers malformed input, 401 AUTH_REQUIRED missing or invalid session, 403 ACCESS_DENIED denied actions, 404 NOT_FOUND missing or concealed records, 409 VERSION_CONFLICT or IDEMPOTENCY_CONFLICT, 422 RULE_VIOLATION for valid input that violates domain rules, 429 RATE_LIMITED with Retry-After, and 500 INTERNAL_ERROR for unexpected failures. Use 503 SERVICE_UNAVAILABLE for temporary unavailable dependencies. Authorization policy determines 404 concealment consistently. Include a safe operation ID for uncertain outcomes where available.

Example response to an invalid request

```json
{"type":"about:blank","title":"Invalid request","status":400,"code":"INVALID_INPUT","requestId":"req-example","fieldErrors":[{"path":"name","code":"REQUIRED"}]}
```

## Shared contracts and lifecycle

Define Zod schemas at the shared boundary for request and response DTOs and infer TypeScript types. Keep form inputs, transport DTOs and persistence models distinct. Parse again on the server. PATCH requires expectedVersion for mutable records. Archive and restore are explicit transitions. Permanent deletion remains disabled where retention approval is pending. Actions recheck current state and permission. Related IDs require independent access checks.

## Example operations

GET /api/v1/contacts?limit=25&sort=name returns a scoped collection. Each item contains id, displayName and version. page contains nextCursor (nullable string) and hasMore (boolean). Require contacts.view and current record scope. POST /api/v1/contacts accepts an allowlisted contact creation DTO, validates related company and owner scope, commits audit and returns 201. PATCH /api/v1/contacts/{id} requires contacts.update and expectedVersion. A mismatched version returns 409. The inventory and owning requirements govern additional fields and actions.

```json
{"items":[{"id":"contact-example","displayName":"Example Contact","version":3}],"page":{"nextCursor":null,"hasMore":false}}
```

## Documentation and compatibility

OpenAPI 3.1 describes the HTTP boundary from the same Zod schemas once implementation begins. Publish the checked specification in the repository and validate examples and unique operation IDs in CI. The inventory is a specification catalog and is not a complete generated OpenAPI document. Provider endpoints are documented separately. Add compatible optional fields in v1. Breaking changes require a new version, migration window and explicit deprecation review.


## Shared routes and provider boundary

Mount Better Auth under /api/auth/[...all] after verifying its installed version. Its native routes own credentials and cookies. INT-001–008 describe the CRM identity policy and provider integration. API-S01 projects current CRM eligibility and permitted navigation capabilities. API-S02 streams recipient events. API-S03 reads an operation status only after checking its owner and the underlying resource permission. API-S06 accepts a CRM invitation using a single-use token. API-S04 and API-S05 describe private file transfer. The contacts permission shown is the representative parent guard. Other parent types require their own approved permission and scope. File routes remain gated by OQ-043.

Search accepts a bounded query and allowed resource types and applies each source permission before ranking. Dashboard and analytics reads accept typed date ranges and authorized dimensions. Profile preference changes validate locale, theme and time zone. Notification read state is recipient-scoped. Shared routes inherit the same error, audit and isolation rules as domain routes.

The [OpenAPI example](api-examples.openapi.json) covers three representative contact operations. It is a proposed sample, including an illustrative cookie name. Validate the installed provider configuration before publishing a full specification. Generate OpenAPI 3.1 from shared Zod schemas using supported JSON Schema conversions and explicit extensions for constraints that cannot be represented. Keep documentation private. Compare generated artifacts and test examples in CI.


## Shared type shapes

These TypeScript shapes describe transport boundaries. Implement them as strict Zod schemas with inferred types in Phase 15. Resource-specific schemas extend these shapes with the owning requirement fields. The example uses canonical strings for money and instants.

```ts
type ResourceId = string;
type Version = number;
type DecimalString = string;
type CurrencyCode = string;
type Instant = string;
type Page<T> = {
  items: T[];
  page: { nextCursor: string | null; hasMore: boolean };
};
type Patch<T> = { expectedVersion: Version; changes: T };
type OperationRef = {
  operationId: string;
  status: "pending" | "committed" | "rejected" | "partial";
};
type Problem = {
  type: string;
  title: string;
  status: number;
  code: string;
  requestId: string;
  fieldErrors?: { path: string; code: string }[];
};
type Money = { amount: DecimalString; currency: CurrencyCode };
```

The contact example uses a flat patch with expectedVersion and displayName. Other resource patches may use a documented changes object. Choose one shape per endpoint and publish its schema before implementation. Validate versions as positive integers, money as bounded decimal strings, currency against the approved catalog, and instants with explicit offsets. Preserve null and omission semantics. Reject empty patches and unknown fields.

Use Idempotency-Key only for commands with a documented durable outcome. A key belongs to one actor and operation fingerprint. Return the original authorized outcome on matching replay. Return 409 on mismatched reuse. Protect keys and request bodies from logs. The key retention window requires review with recovery policy.

## Phase 15.1 implemented boundary

The [backend checkpoint](backend-specifications.md) identifies the implemented subset of the inventory. The restricted auth mount returns a success flag and cookie for sign-in, and the session projection is available at GET /api/v1/session. Administrative commands require an Idempotency-Key and expectedVersion. Role assignment replaces roleIds, status changes accept status and session revocation accepts selection all. Problem responses include code, status, requestId and optional fieldErrors. The remaining inventory and OpenAPI examples retain their proposed status.
