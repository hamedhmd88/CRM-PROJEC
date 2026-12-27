# Technical requirements inventory

This inventory derives reusable capabilities from the [requirements matrix](../product/requirements/traceability-matrix.md) and [logical model](../domain/INDEX.md). A capability may use native platform facilities. It does not imply a package. Classification describes research scope.

M is mandatory, R recommended, O optional, D deferred and U unresolved. Deferred infrastructure remains conditional. Product behavior and approval retain their existing owners.

| Capability | Class | Requirement | Source references |
|---|---|---|---|
| TCAP-001 | M | Identity and sessions | BR-005, BR-010, BR-021, OQ-041 |
| TCAP-002 | M | Action and record authorization | BR-002, BR-003, BR-004, BR-019, INV-003 |
| TCAP-003 | M | Relational identity and integrity | INV-005, INV-011, INV-012, INV-018 |
| TCAP-004 | M | Atomic operations and safe retry | OQ-069, OQ-089, BR-063, BR-091 |
| TCAP-005 | M | Historical attribution and snapshots | INV-008, INV-014, INV-017, BR-105 |
| TCAP-006 | M | Exact commercial arithmetic | BR-071, BR-074, BR-076, BR-077, BR-078 |
| TCAP-007 | M | Validated input and forms | FR-060, BR-040, BR-108, BR-110 |
| TCAP-008 | M | Localized language and direction | STD-012, STD-021, BR-097 |
| TCAP-009 | M | Date, timezone and recurrence | BR-096, BR-097, INV-022 |
| TCAP-010 | M | Accessible responsive interaction | STD-021, AC-123, BR-098 |
| TCAP-011 | M | Scoped search, filtering and pagination | BR-026, BR-041, BR-109 |
| TCAP-012 | M | Authorized metrics and visualization | BR-061, BR-093, BR-099, BR-100 |
| TCAP-013 | M | Geographic aggregation and flows | BR-035, BR-100, INV-024 |
| TCAP-014 | M | Versioned user preferences and layout | BR-101, BR-107, INV-027 |
| TCAP-015 | M | Keyboard-accessible ordering and movement | BR-060, BR-101, BR-098 |
| TCAP-016 | M | Visual tokens and reduced motion | STD-021, BR-101 |
| TCAP-017 | M | Feedback channels and recovery | STD-021, BR-063, BR-104 |
| TCAP-018 | M | Persistent recipient notifications | BR-103, BR-104, INV-025 |
| TCAP-019 | M | Bounded scheduling and recovery | BR-096, BR-103, OQ-069 |
| TCAP-020 | M | File validation and private access | OQ-043, BR-033, INV-008 |
| TCAP-021 | M | Mapped import and safe export | BR-110, BR-094, INV-030 |
| TCAP-022 | M | Historical bilingual PDF output | BR-094, BR-079, STD-012 |
| TCAP-023 | M | Redacted audit and retention controls | BR-105, BR-106, OQ-042 |
| TCAP-024 | M | Versioned custom fields and policy | BR-107, BR-108, INV-028 |
| TCAP-025 | M | Reproducible tests and fixtures | INV-001, INV-011, INV-018, RISK-006 |
| TCAP-026 | M | Portable local development and deployment | RISK-002, RISK-003, RISK-004 |
| TCAP-027 | R | Operational logs and tracing | RISK-005, RISK-006, BR-105 |
| TCAP-028 | R | Component workbench and visual regression | BR-101, RISK-006 |
| TCAP-029 | O | Advanced visual effects and 3D | STD-021, RISK-003 |
| TCAP-030 | D | Dedicated distributed queues and external infrastructure | OQ-069, OQ-089 |
| TCAP-031 | U | Jurisdiction-specific tax and retention policy | OQ-090, OQ-042, OQ-043 |

## Feature coverage

Every feature in each listed module inherits its module capabilities below. Shared capabilities also apply across modules where the feature's [logical references](../product/requirements/traceability-matrix.md) require them. The feature catalog owns the exact IDs. These mappings cover all 253 feature rows without repeating their definitions.

| Module | Scope | Capabilities |
|---|---|---|
| MOD-01 | Authentication | TCAP-001, TCAP-002, TCAP-008, TCAP-010, TCAP-017, TCAP-023, TCAP-025, TCAP-026, TCAP-027 |
| MOD-02 | Dashboard and Intelligence | TCAP-008, TCAP-010, TCAP-011, TCAP-012, TCAP-013, TCAP-014, TCAP-015, TCAP-016, TCAP-017, TCAP-025, TCAP-026, TCAP-028, TCAP-029 |
| MOD-03 | Contacts | TCAP-003, TCAP-005, TCAP-007, TCAP-008, TCAP-010, TCAP-011, TCAP-017, TCAP-020, TCAP-021, TCAP-024, TCAP-025, TCAP-026, TCAP-031 |
| MOD-04 | Companies | TCAP-003, TCAP-005, TCAP-007, TCAP-008, TCAP-010, TCAP-011, TCAP-012, TCAP-013, TCAP-017, TCAP-024, TCAP-025, TCAP-026 |
| MOD-05 | Leads | TCAP-003, TCAP-004, TCAP-005, TCAP-007, TCAP-010, TCAP-011, TCAP-012, TCAP-017, TCAP-024, TCAP-025, TCAP-026 |
| MOD-06 | Deals | TCAP-003, TCAP-004, TCAP-005, TCAP-007, TCAP-010, TCAP-011, TCAP-012, TCAP-017, TCAP-024, TCAP-025, TCAP-026 |
| MOD-07 | Sales Pipeline | TCAP-003, TCAP-005, TCAP-010, TCAP-011, TCAP-012, TCAP-015, TCAP-016, TCAP-017, TCAP-025, TCAP-026, TCAP-028, TCAP-029 |
| MOD-08 | Products and Services | TCAP-003, TCAP-006, TCAP-007, TCAP-010, TCAP-011, TCAP-012, TCAP-017, TCAP-025, TCAP-026, TCAP-031 |
| MOD-09 | Quotes | TCAP-003, TCAP-004, TCAP-005, TCAP-006, TCAP-007, TCAP-008, TCAP-010, TCAP-011, TCAP-017, TCAP-021, TCAP-022, TCAP-025, TCAP-026, TCAP-031 |
| MOD-10 | Orders | TCAP-003, TCAP-004, TCAP-005, TCAP-006, TCAP-007, TCAP-010, TCAP-011, TCAP-012, TCAP-017, TCAP-021, TCAP-022, TCAP-025, TCAP-026, TCAP-031 |
| MOD-11 | Tasks and Activities | TCAP-007, TCAP-008, TCAP-009, TCAP-010, TCAP-015, TCAP-016, TCAP-017, TCAP-018, TCAP-019, TCAP-025, TCAP-026, TCAP-028, TCAP-030 |
| MOD-12 | Calendar | TCAP-008, TCAP-009, TCAP-010, TCAP-015, TCAP-016, TCAP-017, TCAP-019, TCAP-025, TCAP-026, TCAP-028 |
| MOD-13 | Reports and Analytics | TCAP-006, TCAP-008, TCAP-009, TCAP-010, TCAP-011, TCAP-012, TCAP-013, TCAP-017, TCAP-025, TCAP-026 |
| MOD-14 | Users | TCAP-001, TCAP-002, TCAP-004, TCAP-007, TCAP-010, TCAP-011, TCAP-017, TCAP-018, TCAP-020, TCAP-023, TCAP-025, TCAP-026, TCAP-027 |
| MOD-15 | Roles and Permissions | TCAP-002, TCAP-004, TCAP-010, TCAP-011, TCAP-017, TCAP-023, TCAP-025, TCAP-026 |
| MOD-16 | Teams | TCAP-002, TCAP-010, TCAP-011, TCAP-012, TCAP-017, TCAP-025, TCAP-026 |
| MOD-17 | Notifications | TCAP-010, TCAP-011, TCAP-017, TCAP-018, TCAP-019, TCAP-025, TCAP-026, TCAP-027, TCAP-030 |
| MOD-18 | Audit Logs | TCAP-005, TCAP-010, TCAP-011, TCAP-017, TCAP-021, TCAP-022, TCAP-023, TCAP-025, TCAP-026, TCAP-027, TCAP-031 |
| MOD-19 | Settings | TCAP-007, TCAP-008, TCAP-009, TCAP-010, TCAP-014, TCAP-016, TCAP-017, TCAP-023, TCAP-024, TCAP-025, TCAP-026, TCAP-028 |
| MOD-20 | Profile | TCAP-001, TCAP-007, TCAP-008, TCAP-009, TCAP-010, TCAP-014, TCAP-016, TCAP-017, TCAP-020, TCAP-024, TCAP-025, TCAP-026, TCAP-028 |
| MOD-21 | Global Utilities | TCAP-008, TCAP-010, TCAP-011, TCAP-017, TCAP-025, TCAP-026 |
| MOD-22 | Import and Export | TCAP-004, TCAP-007, TCAP-008, TCAP-010, TCAP-017, TCAP-019, TCAP-020, TCAP-021, TCAP-022, TCAP-025, TCAP-026, TCAP-027, TCAP-030, TCAP-031 |

## Interpretation

Mandatory behavior includes server-side authorization, safe concurrency, financial consistency, bilingual presentation and accessibility. Real-time transport, storage and PDF rendering require later compatibility validation. Optional effects must respect reduced motion. Tax jurisdiction, retention and file controls remain subject to the open decisions. Partially specified features retain their product status.

## Approval boundary

The approved TDEC directions cover capabilities and selected technologies. Capability classifications do not approve individual packages. See [Technology directions](technology-stack.md) and [Compatibility](compatibility-and-dependencies.md).
