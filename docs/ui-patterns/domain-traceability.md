# Domain and feature traceability

The [requirements matrix](../product/requirements/traceability-matrix.md) owns FR, BR, AC, INV and OQ references. The [permission registry](../product/requirements/permission-registry.md) owns PERM definitions. The [feedback matrix](../product/requirements/feedback-coverage-matrix.md) owns feedback scenarios for each feature. Every row below inherits PAT-001 and PAT-002 routing and the [system contract](INDEX.md). The component column retains the Phase 09 primary surface. Pattern components may add supporting surfaces.

Permission tags follow the [role matrix](../product/requirements/role-permission-matrix.md). E means explicit registry feature reference. C means permission context only. S identifies scoped role grants that require current Data Scope checks. U indicates at least one pending role grant in the matrix. N means role assignment is not applicable for that action and its public, self or system eligibility rules still apply. Tags can coexist. Resolve the exact action and scope through the owning requirement and shared authorization policy. No tag grants access. OQ references include decision history and open questions. Consult their current status. AC references are proposed acceptance criteria unless the owner explicitly states otherwise. No test has run.

## Domain ownership

| Domain | Modules | Interaction emphasis |
|---|---|---|
| Organization & Access | MOD-01, MOD-14, MOD-15, MOD-16 | Session, invitations, delegation and protected administration |
| Customer Management | MOD-03, MOD-04 | Scoped lists, forms, archive, duplicate review and history |
| Sales Lifecycle | MOD-05, MOD-06, MOD-07 | Qualification, conversion, stage and bulk actions |
| Commercial Management | MOD-08, MOD-09, MOD-10 | Exact values, versioned issuance and cancellation |
| Productivity & Collaboration | MOD-11, MOD-12 | Tasks, calendars, assignment and deadlines |
| Sales Intelligence | MOD-02, MOD-13 | Authorized metrics, widgets, charts and filters |
| Notifications & Auditability | MOD-17, MOD-18 | Durable notices, read state and immutable audit views |
| Settings & Global Utilities | MOD-19, MOD-20, MOD-21, MOD-22 | Preferences, search and scoped file exchange |

## Feature mapping

Server-only enforcement in F-01-08 and lockout decisions in F-01-07 use PAT-017 and PAT-018 for safe presentation. No new standalone control or disclosure is required. Calculation and persistence features retain their server ownership even where a presentation pattern is listed.

### MOD-01

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ | Presentation |
|---|---|---|---|---|---|---|---|---|
| F-01-01 | PAT-018, PAT-019 | CMP-008 | FR-001 | BR-002, BR-008, BR-009, BR-010, BR-011, BR-021, BR-022 | PERM-001 [E,N], PERM-002 [E,N] | AC-001, AC-002 | OQ-011, OQ-013, OQ-015, OQ-018, OQ-019 | PAGE-001 / TPL-010 · page context |
| F-01-02 | PAT-018, PAT-003, PAT-019 | CMP-008 | FR-002 | BR-006, BR-007, BR-008, BR-014, BR-020 | PERM-003 [E,N] | AC-003, AC-004 | OQ-012, OQ-017 | PAGE-025 / TPL-010 · page context |
| F-01-03 | PAT-018, PAT-003, PAT-019 | CMP-008 | FR-003 | BR-008, BR-009, BR-011, BR-021 | PERM-004 [E,N], PERM-005 [E,N] | AC-005, AC-006 | OQ-013, OQ-014, OQ-021 | PAGE-026 / TPL-010 · page context |
| F-01-04 | PAT-003 | CMP-008 | FR-004 | BR-010, BR-011, BR-020 | PERM-006 [E,N] | AC-007, AC-008 | OQ-013, OQ-015, OQ-021 | PAGE-001 / TPL-010 · form or overlay |
| F-01-05 | PAT-018, PAT-020 | CMP-058 | FR-005 | BR-002, BR-010, BR-020 | PERM-007 [E,N], PERM-008 [E,N] | AC-009, AC-010 | OQ-015, OQ-018, OQ-021 | PAGE-001 / TPL-010 · state or background |
| F-01-06 | PAT-018 | CMP-011 | FR-006 | BR-010, BR-011 | PERM-009 [E,N] | AC-011, AC-012 | OQ-015, OQ-021 | PAGE-001 / TPL-010 · access state |
| F-01-07 | PAT-018 | CMP-053 | FR-007 | BR-009, BR-021 | PERM-010 [E,N] | AC-013, AC-014 | OQ-013, OQ-021 | PAGE-001 / TPL-010 · state or background |
| F-01-08 | PAT-017 | CMP-055 | FR-008 | BR-002, BR-010, BR-020 | PERM-011 [E,N] | AC-015, AC-016 | OQ-018 | PAGE-027 / TPL-013 · state or background |
| F-01-09 | PAT-017 | CMP-055 | FR-009 | BR-002, BR-021, BR-022 | PERM-011 [C,N] | AC-017, AC-018 | OQ-020 | PAGE-027 / TPL-013 · page context |


### MOD-02

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-02-01 | PAT-026 | CMP-074 | FR-168 | BR-100, BR-099 | PERM-163 [E,S,U] | AC-368, AC-369 | OQ-101 | PAGE-002 / TPL-001 · page context · VIZ-007, WGT-005 |
| F-02-02 | PAT-026 | CMP-074 | FR-169 | BR-100, BR-099 | PERM-161 [C,S,U] | AC-370, AC-371 | OQ-101 | PAGE-002 / TPL-001 · visualization · VIZ-008, WGT-005 |
| F-02-03 | PAT-026 | CMP-026 | FR-170 | BR-099, BR-100 | PERM-161 [E,S,U] | AC-372, AC-373 | — | PAGE-002 / TPL-001 · page context · WGT-001 |
| F-02-04 | PAT-026 | CMP-071 | FR-171 | BR-099, BR-100 | PERM-164 [E,U] | AC-374, AC-375 | OQ-099 | PAGE-002 / TPL-001 · visualization · WGT-002 |
| F-02-05 | PAT-026 | CMP-071 | FR-172 | BR-099, BR-100 | PERM-161 [C,S,U] | AC-376, AC-377 | OQ-099 | PAGE-002 / TPL-001 · visualization · WGT-003 |
| F-02-06 | PAT-026 | CMP-072 | FR-173 | BR-099, BR-100 | PERM-161 [C,S,U] | AC-378, AC-379 | OQ-099 | PAGE-002 / TPL-001 · visualization · WGT-004 |
| F-02-07 | PAT-006 | CMP-096 | FR-174 | BR-099, BR-100 | PERM-161 [C,S,U] | AC-380, AC-381 | — | PAGE-002 / TPL-001 · action or recovery · WGT-007 |
| F-02-08 | PAT-026 | CMP-071 | FR-175 | BR-099, BR-100 | PERM-161 [C,S,U] | AC-382, AC-383 | OQ-099 | PAGE-002 / TPL-001 · visualization · VIZ-006, WGT-006 |
| F-02-09 | PAT-022 | CMP-075 | FR-176 | BR-101 | PERM-162 [E,S] | AC-384, AC-385 | OQ-100 | PAGE-002 / TPL-001 · page context |
| F-02-10 | PAT-022 | CMP-075 | FR-177 | BR-101 | PERM-161 [C,S,U] | AC-386, AC-387 | OQ-100 | PAGE-002 / TPL-001 · workspace control |
| F-02-11 | PAT-022 | CMP-075 | FR-178 | BR-101 | PERM-161 [C,S,U] | AC-388, AC-389 | OQ-100 | PAGE-002 / TPL-001 · workspace control |
| F-02-12 | PAT-022 | CMP-075 | FR-179 | BR-101 | PERM-161 [C,S,U] | AC-390, AC-391 | OQ-100 | PAGE-002 / TPL-001 · state or background |
| F-02-13 | PAT-012 | CMP-060 | FR-180 | BR-099 | PERM-161 [C,S,U] | AC-392, AC-393 | OQ-099 | PAGE-002 / TPL-001 · local control |


### MOD-03

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-03-01 | PAT-009 | CMP-058 | FR-042 | BR-026, BR-035, BR-039 | PERM-046 [E,S,U] | AC-087, AC-088 | — | PAGE-003 / TPL-002 · page context |
| F-03-02 | PAT-006 | CMP-092 | FR-043 | BR-026, BR-027, BR-036 | PERM-046 [C,S,U] | AC-089, AC-090 | — | PAGE-004 / TPL-003 · page context |
| F-03-03 | PAT-003, PAT-005, PAT-019 | CMP-020 | FR-044 | BR-025, BR-029, BR-030, BR-031, BR-040 | PERM-047 [E,S,U], PERM-048 [E,S,U], PERM-049 [E,U] | AC-091, AC-092 | OQ-022, OQ-028, OQ-029, OQ-042, OQ-046 | PAGE-003 / TPL-002 · form or overlay |
| F-03-04 | PAT-005, PAT-019 | CMP-046 | FR-045 | BR-029, BR-030, BR-040 | PERM-050 [E,S,U], PERM-051 [E,S,U] | AC-093, AC-094 | OQ-027, OQ-042 | PAGE-003 / TPL-002 · action or recovery |
| F-03-05 | PAT-004 | CMP-024 | FR-046 | BR-033, BR-040 | PERM-046 [C,S,U] | AC-095, AC-096 | OQ-032, OQ-043, OQ-044 | PAGE-003 / TPL-002 · form or overlay |
| F-03-06 | PAT-004 | CMP-015 | FR-047 | BR-027, BR-028, BR-040 | PERM-054 [E,S,U] | AC-097, AC-098 | OQ-024 | PAGE-004 / TPL-003 · page context |
| F-03-07 | PAT-006 | CMP-094 | FR-048 | BR-028, BR-040 | PERM-052 [E,S,U], PERM-053 [E,S,U] | AC-099, AC-100 | OQ-025, OQ-026 | PAGE-003 / TPL-002 · action or recovery |
| F-03-08 | PAT-012 | CMP-019 | FR-049 | BR-032, BR-026 | PERM-055 [E,S,U], PERM-056 [E,S,U] | AC-101, AC-102 | OQ-030 | PAGE-003 / TPL-002 · local control |
| F-03-09 | PAT-023 | CMP-088 | FR-050 | BR-033, BR-040 | PERM-057 [E,S,U], PERM-058 [E,S,U] | AC-103, AC-104 | OQ-031, OQ-032, OQ-045 | PAGE-003 / TPL-002 · file flow |
| F-03-10 | PAT-006 | CMP-096 | FR-051 | BR-039, BR-026 | PERM-059 [E,S,U] | AC-105, AC-106 | OQ-043, OQ-044 | PAGE-004 / TPL-003 · page context |
| F-03-11 | PAT-016 | CMP-093 | FR-052 | BR-036, BR-026 | PERM-060 [E,S,U] | AC-107, AC-108 | — | PAGE-004 / TPL-003 · page context |
| F-03-12 | PAT-004, PAT-020 | CMP-053 | FR-053 | BR-031, BR-040 | PERM-061 [E,S,U] | AC-109, AC-110 | OQ-029, OQ-046 | PAGE-003 / TPL-002 · form or overlay |
| F-03-13 | PAT-010 | CMP-062 | FR-054 | BR-037, BR-040 | PERM-062 [E,S,U] | AC-111, AC-112 | OQ-037 | PAGE-003 / TPL-002 · page context |
| F-03-14 | PAT-024 | CMP-090 | FR-055 | BR-038, BR-031, BR-037, BR-040 | PERM-063 [E,S,U], PERM-064 [E,S,U] | AC-113, AC-114 | OQ-038, OQ-039 | PAGE-003 / TPL-002 · file flow |


### MOD-04

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-04-01 | PAT-009 | CMP-058 | FR-056 | BR-026, BR-035, BR-034 | PERM-065 [E,S,U] | AC-115, AC-116 | — | PAGE-005 / TPL-002 · page context |
| F-04-02 | PAT-006 | CMP-092 | FR-057 | BR-026, BR-027, BR-036 | PERM-065 [C,S,U] | AC-117, AC-118 | — | PAGE-006 / TPL-003 · page context |
| F-04-03 | PAT-003, PAT-005, PAT-019 | CMP-020 | FR-058 | BR-025, BR-029, BR-030, BR-031, BR-040 | PERM-066 [E,S,U], PERM-067 [E,S,U], PERM-068 [E,U], PERM-069 [E,S,U], PERM-070 [E,S,U] | AC-119, AC-120 | OQ-023, OQ-027, OQ-028, OQ-029, OQ-042, OQ-046 | PAGE-005 / TPL-002 · form or overlay |
| F-04-04 | PAT-004 | CMP-014 | FR-059 | BR-034, BR-040 | PERM-073 [E,S,U] | AC-121, AC-122 | OQ-033 | PAGE-005 / TPL-002 · form or overlay |
| F-04-05 | PAT-004 | CMP-027 | FR-060 | BR-034, BR-040 | PERM-065 [C,S,U] | AC-123, AC-124 | OQ-034, OQ-043, OQ-044, OQ-113 | PAGE-005 / TPL-002 · form or overlay |
| F-04-06 | PAT-004 | CMP-027 | FR-061 | BR-035, BR-040 | PERM-065 [C,S,U] | AC-125, AC-126 | OQ-035, OQ-045 | PAGE-005 / TPL-002 · form or overlay |
| F-04-07 | PAT-016 | CMP-092 | FR-062 | BR-027, BR-026, BR-040 | PERM-074 [E,S,U] | AC-127, AC-128 | OQ-024 | PAGE-006 / TPL-003 · page context |
| F-04-08 | PAT-016 | CMP-093 | FR-063 | BR-036, BR-029, BR-040 | PERM-075 [E,S,U] | AC-129, AC-130 | — | PAGE-006 / TPL-003 · page context |
| F-04-09 | PAT-026 | CMP-071 | FR-064 | BR-036, BR-026 | PERM-076 [E,S,U] | AC-131, AC-132 | OQ-036 | PAGE-005 / TPL-002 · visualization |
| F-04-10 | PAT-006 | CMP-096 | FR-065 | BR-039, BR-026 | PERM-077 [E,S,U] | AC-133, AC-134 | — | PAGE-005 / TPL-002 · action or recovery |
| F-04-11 | PAT-006 | CMP-094 | FR-066 | BR-028, BR-040 | PERM-071 [E,S,U], PERM-072 [E,S,U] | AC-135, AC-136 | OQ-025, OQ-026 | PAGE-005 / TPL-002 · action or recovery |
| F-04-12 | PAT-010 | CMP-062 | FR-067 | BR-037, BR-029, BR-040 | PERM-078 [E,S,U] | AC-137, AC-138 | OQ-037 | PAGE-005 / TPL-002 · page context |


### MOD-05

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-05-01 | PAT-009 | CMP-058 | FR-068 | BR-041, BR-044, BR-063 | PERM-079 [E,S,U] | AC-145, AC-146 | OQ-047 | PAGE-007 / TPL-002 · page context |
| F-05-02 | PAT-006 | CMP-093 | FR-069 | BR-041, BR-042, BR-044, BR-048 | PERM-080 [E,S,U], PERM-081 [E,S,U] | AC-147, AC-148 | OQ-047, OQ-051 | PAGE-028 / TPL-003 · page context |
| F-05-03 | PAT-004 | CMP-014 | FR-070 | BR-043 | PERM-088 [E,S,U] | AC-149, AC-150 | OQ-048 | PAGE-007 / TPL-002 · form or overlay |
| F-05-04 | PAT-004 | CMP-023 | FR-071 | BR-044, BR-045, BR-048, BR-063 | PERM-079 [C,S,U] | AC-151, AC-152 | OQ-049 | PAGE-007 / TPL-002 · form or overlay |
| F-05-05 | PAT-004 | CMP-095 | FR-072 | BR-045, BR-041, BR-063 | PERM-089 [E,S,U] | AC-153, AC-154 | OQ-050, OQ-070 | PAGE-007 / TPL-002 · form or overlay |
| F-05-06 | PAT-006 | CMP-081 | FR-073 | BR-042, BR-041, BR-063 | PERM-082 [E,S,U] | AC-155, AC-156 | OQ-047, OQ-067 | PAGE-028 / TPL-003 · page context |
| F-05-07 | PAT-006 | CMP-020 | FR-074 | BR-045, BR-046, BR-044 | PERM-083 [E,S,U] | AC-157, AC-158 | OQ-049 | PAGE-007 / TPL-002 · page context |
| F-05-08 | PAT-006, PAT-004, PAT-019, PAT-020 | CMP-046 | FR-075 | BR-047, BR-048, BR-054, BR-063 | PERM-084 [E,S,U] | AC-159, AC-160 | OQ-051, OQ-052, OQ-068 | PAGE-007 / TPL-002 · page context |
| F-05-09 | PAT-004 | CMP-053 | FR-076 | BR-048, BR-054, BR-041 | PERM-085 [E,S,U], PERM-086 [E,S,U] | AC-161, AC-162 | OQ-052, OQ-046 | PAGE-007 / TPL-002 · form or overlay |
| F-05-10 | PAT-006 | CMP-030 | FR-077 | BR-048, BR-064, BR-041 | PERM-087 [E,S,U] | AC-163, AC-164 | OQ-051 | PAGE-007 / TPL-002 · action or recovery |
| F-05-11 | PAT-010 | CMP-062 | FR-078 | BR-042, BR-062, BR-063 | PERM-079 [C,S,U] | AC-165, AC-166 | OQ-047, OQ-068 | PAGE-007 / TPL-002 · feature composition |
| F-05-12 | PAT-026 | CMP-071 | FR-079 | BR-061, BR-064, BR-041 | PERM-090 [E,S,U] | AC-167, AC-168 | OQ-066 | PAGE-007 / TPL-002 · visualization |


### MOD-06

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-06-01 | PAT-009 | CMP-058 | FR-080 | BR-041, BR-050, BR-061 | PERM-091 [E,S,U] | AC-169, AC-170 | OQ-053 | PAGE-008 / TPL-002 · page context |
| F-06-02 | PAT-006 | CMP-093 | FR-081 | BR-041, BR-049, BR-054, BR-063 | PERM-093 [E,S,U] | AC-171, AC-172 | OQ-053 | PAGE-029 / TPL-003 · page context |
| F-06-03 | PAT-003 | CMP-020 | FR-082 | BR-050, BR-056, BR-057, BR-063 | PERM-092 [E,S,U], PERM-094 [E,S,U], PERM-095 [E,S,U] | AC-173, AC-174 | OQ-053, OQ-058 | PAGE-008 / TPL-002 · form or overlay |
| F-06-04 | PAT-004 | CMP-010 | FR-083 | BR-051, BR-052, BR-061, BR-064 | PERM-091 [C,S,U] | AC-175, AC-176 | OQ-054 | PAGE-008 / TPL-002 · form or overlay |
| F-06-05 | PAT-004 | CMP-016 | FR-084 | BR-052, BR-059, BR-064 | PERM-098 [E,S,U] | AC-177, AC-178 | OQ-055, OQ-063, OQ-071 | PAGE-008 / TPL-002 · form or overlay |
| F-06-06 | PAT-004 | CMP-017 | FR-085 | BR-053, BR-056 | PERM-091 [C,S,U] | AC-179, AC-180 | OQ-056 | PAGE-008 / TPL-002 · form or overlay |
| F-06-07 | PAT-016 | CMP-092 | FR-086 | BR-054, BR-041, BR-063 | PERM-091 [C,S,U] | AC-181, AC-182 | OQ-053 | PAGE-029 / TPL-003 · page context |
| F-06-08 | PAT-004 | CMP-084 | FR-087 | BR-055, BR-051, BR-063 | PERM-097 [E,S,U] | AC-183, AC-184 | OQ-059 | PAGE-008 / TPL-002 · form or overlay |
| F-06-09 | PAT-006 | CMP-094 | FR-088 | BR-042, BR-041, BR-057 | PERM-096 [E,S,U] | AC-185, AC-186 | OQ-047, OQ-067 | PAGE-008 / TPL-002 · action or recovery |
| F-06-10 | PAT-006 | CMP-096 | FR-089 | BR-041, BR-056, BR-064 | PERM-091 [C,S,U] | AC-187, AC-188 | — | PAGE-029 / TPL-003 · page context |
| F-06-11 | PAT-006, PAT-005, PAT-019 | CMP-023 | FR-090 | BR-056, BR-052, BR-058, BR-063 | PERM-101 [E,S,U], PERM-102 [E,S,U], PERM-103 [E,S,U] | AC-189, AC-190 | OQ-057, OQ-062 | PAGE-008 / TPL-002 · page context |
| F-06-12 | PAT-004 | CMP-014 | FR-091 | BR-056, BR-064 | PERM-091 [C,S,U] | AC-191, AC-192 | OQ-057 | PAGE-008 / TPL-002 · form or overlay |
| F-06-13 | PAT-006 | CMP-030 | FR-092 | BR-064, BR-059, BR-041 | PERM-104 [E,S,U] | AC-193, AC-194 | — | PAGE-029 / TPL-003 · page context |
| F-06-14 | PAT-010, PAT-019, PAT-020 | CMP-062 | FR-093 | BR-062, BR-063, BR-056 | PERM-091 [C,S,U] | AC-195, AC-196 | OQ-057, OQ-058, OQ-068, OQ-072 | PAGE-008 / TPL-002 · feature composition |


### MOD-07

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-07-01 | PAT-004 | CMP-077 | FR-094 | BR-057, BR-058, BR-041 | PERM-105 [E,S,U], PERM-106 [E,U], PERM-108 [E,U], PERM-109 [E,U] | AC-197, AC-198 | OQ-060, OQ-061, OQ-064 | PAGE-009 / TPL-005 · form or overlay |
| F-07-02 | PAT-004 | CMP-020 | FR-095 | BR-058, BR-057, BR-059 | PERM-110 [E,U] | AC-199, AC-200 | OQ-061, OQ-064 | PAGE-009 / TPL-005 · page context |
| F-07-03 | PAT-021 | CMP-077 | FR-096 | BR-057, BR-061, BR-041 | PERM-105 [C,S,U] | AC-201, AC-202 | OQ-065, OQ-066 | PAGE-009 / TPL-005 · page context |
| F-07-04 | PAT-021, PAT-017, PAT-019, PAT-020, PAT-027 | CMP-078 | FR-097 | BR-059, BR-063, BR-064 | PERM-099 [E,S,U], PERM-100 [E,S,U] | AC-203, AC-204 | OQ-062, OQ-065, OQ-068 | PAGE-009 / TPL-005 · page context |
| F-07-05 | PAT-022 | CMP-078 | FR-098 | BR-058, BR-063, BR-064 | PERM-111 [E,U] | AC-205, AC-206 | OQ-064 | PAGE-009 / TPL-005 · workspace control |
| F-07-06 | PAT-004 | CMP-016 | FR-099 | BR-052, BR-058, BR-064 | PERM-112 [E,U] | AC-207, AC-208 | OQ-055, OQ-063, OQ-071 | PAGE-009 / TPL-005 · form or overlay |
| F-07-07 | PAT-004 | CMP-053 | FR-100 | BR-059, BR-056, BR-063 | PERM-113 [E,U] | AC-209, AC-210 | OQ-062, OQ-068 | PAGE-009 / TPL-005 · state or background |
| F-07-08 | PAT-004 | CMP-020 | FR-101 | BR-057, BR-058, BR-060, BR-064 | PERM-107 [E,U] | AC-211, AC-212 | OQ-060, OQ-064 | PAGE-009 / TPL-005 · form or overlay |
| F-07-09 | PAT-004 | CMP-023 | FR-102 | BR-058, BR-064 | PERM-105 [C,S,U] | AC-213, AC-214 | — | PAGE-009 / TPL-005 · form or overlay |
| F-07-10 | PAT-021 | CMP-077 | FR-103 | BR-041, BR-053, BR-054, BR-064 | PERM-105 [C,S,U] | AC-215, AC-216 | — | PAGE-009 / TPL-005 · workspace control |
| F-07-11 | PAT-012 | CMP-060 | FR-104 | BR-041, BR-061, BR-064 | PERM-105 [C,S,U] | AC-217, AC-218 | OQ-065, OQ-066 | PAGE-009 / TPL-005 · local control |
| F-07-12 | PAT-006 | CMP-030 | FR-105 | BR-064, BR-058, BR-059 | PERM-105 [C,S,U] | AC-219, AC-220 | OQ-066 | PAGE-009 / TPL-005 · action or recovery |
| F-07-13 | PAT-027, PAT-021 | CMP-078 | FR-106 | BR-059, BR-063, BR-064 | PERM-105 [C,S,U] | AC-221, AC-222 | OQ-062, OQ-065, OQ-068 | PAGE-009 / TPL-005 · page context |


### MOD-08

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-08-01 | PAT-009 | CMP-058 | FR-107 | BR-065, BR-066 | PERM-114 [E,S,U], PERM-115 [E,U] | AC-235, AC-236 | OQ-073 | PAGE-010 / TPL-002 · page context |
| F-08-02 | PAT-009 | CMP-058 | FR-108 | BR-065, BR-066 | PERM-114 [C,S,U] | AC-237, AC-238 | OQ-073, OQ-080 | PAGE-010 / TPL-002 · page context |
| F-08-03 | PAT-006 | CMP-027 | FR-109 | BR-065, BR-089 | PERM-116 [E,U] | AC-239, AC-240 | — | PAGE-010 / TPL-002 · action or recovery |
| F-08-04 | PAT-004 | CMP-014 | FR-110 | BR-067 | PERM-119 [E,U] | AC-241, AC-242 | OQ-074 | PAGE-010 / TPL-002 · form or overlay |
| F-08-05 | PAT-004 | CMP-008 | FR-111 | BR-068 | PERM-114 [C,S,U] | AC-243, AC-244 | OQ-074, OQ-094 | PAGE-010 / TPL-002 · form or overlay |
| F-08-06 | PAT-004 | CMP-010 | FR-112 | BR-069, BR-070 | PERM-120 [E,U] | AC-245, AC-246 | OQ-075, OQ-076 | PAGE-010 / TPL-002 · page context |
| F-08-07 | PAT-004 | CMP-027 | FR-113 | BR-070, BR-071 | PERM-122 [E,S,U], PERM-123 [E,U] | AC-247, AC-248 | OQ-075 | PAGE-030 / TPL-002 · page context |
| F-08-08 | PAT-004 | CMP-014 | FR-114 | BR-071 | PERM-114 [C,S,U] | AC-249, AC-250 | OQ-076, OQ-091 | PAGE-010 / TPL-002 · form or overlay |
| F-08-09 | PAT-004 | CMP-086 | FR-115 | BR-073, BR-074 | PERM-124 [E,S,U], PERM-125 [E,U] | AC-251, AC-252 | OQ-077, OQ-093 | PAGE-030 / TPL-002 · page context |
| F-08-10 | PAT-004 | CMP-086 | FR-116 | BR-075, BR-076 | PERM-127 [E,S,U], PERM-128 [E,U] | AC-253, AC-254 | OQ-078 | PAGE-030 / TPL-002 · page context |
| F-08-11 | PAT-006 | CMP-023 | FR-117 | BR-066 | PERM-117 [E,U], PERM-118 [E,U] | AC-255, AC-256 | — | PAGE-010 / TPL-002 · action or recovery |
| F-08-12 | PAT-026 | CMP-071 | FR-118 | BR-092 | PERM-121 [E,S,U] | AC-257, AC-258 | OQ-086 | PAGE-010 / TPL-002 · visualization · VIZ-011 |


### MOD-09

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-09-01 | PAT-009 | CMP-058 | FR-119 | BR-080, BR-089 | PERM-130 [E,S,U] | AC-259, AC-260 | — | PAGE-011 / TPL-002 · page context |
| F-09-02 | PAT-004, PAT-019 | CMP-084 | FR-120 | BR-080, BR-078 | PERM-131 [E,S,U], PERM-132 [E,S,U] | AC-261, AC-262 | OQ-081, OQ-080 | PAGE-012 / TPL-008 · page context |
| F-09-03 | PAT-006 | CMP-087 | FR-121 | BR-079, BR-089 | PERM-130 [C,S,U] | AC-263, AC-264 | — | PAGE-031 / TPL-008 · page context |
| F-09-04 | PAT-004 | CMP-084 | FR-122 | BR-072, BR-079 | PERM-130 [C,S,U] | AC-265, AC-266 | OQ-081 | PAGE-012 / TPL-008 · page context |
| F-09-05 | PAT-004 | CMP-084 | FR-123 | BR-072, BR-069 | PERM-138 [E,U] | AC-267, AC-268 | OQ-080, OQ-075, OQ-091, OQ-092 | PAGE-011 / TPL-002 · form or overlay |
| F-09-06 | PAT-004 | CMP-086 | FR-124 | BR-073, BR-074, BR-075, BR-076 | PERM-126 [E,U], PERM-129 [E,U], PERM-139 [E,U] | AC-269, AC-270 | OQ-077, OQ-078, OQ-091, OQ-093 | PAGE-011 / TPL-002 · form or overlay |
| F-09-07 | PAT-004 | CMP-085 | FR-125 | BR-076, BR-077, BR-078 | PERM-130 [C,S,U] | AC-271, AC-272 | OQ-079, OQ-091, OQ-093 | PAGE-012 / TPL-008 · state or background |
| F-09-08 | PAT-006, PAT-005, PAT-019, PAT-020 | CMP-097 | FR-126 | BR-082, BR-083 | PERM-133 [E,U], PERM-135 [E,U], PERM-136 [E,U], PERM-137 [E,U] | AC-273, AC-274 | OQ-082 | PAGE-011 / TPL-002 · page context |
| F-09-09 | PAT-004 | CMP-017 | FR-127 | BR-083 | PERM-130 [C,S,U] | AC-275, AC-276 | OQ-082 | PAGE-011 / TPL-002 · form or overlay |
| F-09-10 | PAT-006, PAT-004, PAT-019, PAT-020 | CMP-030 | FR-128 | BR-081 | PERM-134 [E,S,U], PERM-141 [E,S,U] | AC-277, AC-278 | OQ-082 | PAGE-031 / TPL-008 · page context |
| F-09-11 | PAT-024 | CMP-091 | FR-129 | BR-079, BR-094 | PERM-140 [E,S,U] | AC-279, AC-280 | OQ-088 | PAGE-031 / TPL-008 · page context |
| F-09-12 | PAT-006, PAT-004, PAT-019, PAT-020 | CMP-046 | FR-130 | BR-079, BR-083, BR-084, BR-088 | PERM-142 [E,U] | AC-281, AC-282 | OQ-083, OQ-089 | PAGE-031 / TPL-008 · page context |


### MOD-10

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-10-01 | PAT-009 | CMP-058 | FR-131 | BR-085, BR-089 | PERM-143 [E,S,U] | AC-283, AC-284 | — | PAGE-013 / TPL-002 · page context |
| F-10-02 | PAT-006 | CMP-087 | FR-132 | BR-079, BR-085, BR-089 | PERM-143 [C,S,U] | AC-285, AC-286 | — | PAGE-032 / TPL-008 · page context |
| F-10-03 | PAT-006 | CMP-084 | FR-133 | BR-084, BR-085, BR-088, BR-090 | PERM-144 [E,U] | AC-287, AC-288 | OQ-083, OQ-089 | PAGE-013 / TPL-002 · action or recovery |
| F-10-04 | PAT-004 | CMP-084 | FR-134 | BR-079, BR-087 | PERM-143 [C,S,U] | AC-289, AC-290 | OQ-084 | PAGE-013 / TPL-002 · form or overlay |
| F-10-05 | PAT-006 | CMP-097 | FR-135 | BR-086, BR-087 | PERM-145 [E,U], PERM-146 [E,U] | AC-291, AC-292 | OQ-084 | PAGE-013 / TPL-002 · page context |
| F-10-06 | PAT-006 | CMP-027 | FR-136 | BR-085 | PERM-143 [C,S,U] | AC-293, AC-294 | OQ-084, OQ-089 | PAGE-013 / TPL-002 · action or recovery |
| F-10-07 | PAT-016 | CMP-030 | FR-137 | BR-089 | PERM-148 [E,S,U] | AC-295, AC-296 | — | PAGE-032 / TPL-008 · page context |
| F-10-08 | PAT-016 | CMP-092 | FR-138 | BR-088, BR-079 | PERM-143 [C,S,U] | AC-297, AC-298 | OQ-081 | PAGE-013 / TPL-002 · local control |
| F-10-09 | PAT-026 | CMP-085 | FR-139 | BR-092 | PERM-143 [C,S,U] | AC-299, AC-300 | OQ-086 | PAGE-013 / TPL-002 · visualization |
| F-10-10 | PAT-005, PAT-019, PAT-020 | CMP-046 | FR-140 | BR-086, BR-087, BR-090 | PERM-147 [E,U] | AC-301, AC-302 | OQ-085, OQ-089 | PAGE-032 / TPL-008 · page context |
| F-10-11 | PAT-024 | CMP-091 | FR-141 | BR-094 | PERM-149 [E,U] | AC-303, AC-304 | OQ-088 | PAGE-032 / TPL-008 · page context |


### MOD-11

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-11-01 | PAT-009 | CMP-080 | FR-142 | BR-095 | PERM-150 [E,S,U], PERM-151 [E,S,U] | AC-315, AC-316 | — | PAGE-014 / TPL-002 · page context |
| F-11-02 | PAT-009 | CMP-080 | FR-143 | BR-095 | PERM-150 [C,S,U] | AC-317, AC-318 | — | PAGE-014 / TPL-002 · page context |
| F-11-03 | PAT-009 | CMP-080 | FR-144 | BR-095 | PERM-150 [C,S,U] | AC-319, AC-320 | OQ-097 | PAGE-014 / TPL-002 · page context |
| F-11-04 | PAT-021 | CMP-077 | FR-145 | BR-095 | PERM-150 [C,S,U] | AC-321, AC-322 | — | PAGE-014 / TPL-002 · workspace control |
| F-11-05 | PAT-004 | CMP-082 | FR-146 | BR-095 | PERM-150 [C,S,U] | AC-323, AC-324 | — | PAGE-014 / TPL-002 · form or overlay |
| F-11-06 | PAT-004 | CMP-017 | FR-147 | BR-095 | PERM-150 [C,S,U] | AC-325, AC-326 | OQ-096 | PAGE-014 / TPL-002 · form or overlay |
| F-11-07 | PAT-006 | CMP-081 | FR-148 | BR-095 | PERM-153 [E,U] | AC-327, AC-328 | OQ-097 | PAGE-014 / TPL-002 · action or recovery |
| F-11-08 | PAT-006 | CMP-023 | FR-149 | BR-095 | PERM-152 [E,U] | AC-329, AC-330 | OQ-097 | PAGE-014 / TPL-002 · action or recovery · VIZ-010 |
| F-11-09 | PAT-022 | CMP-083 | FR-150 | BR-096 | PERM-154 [E,U] | AC-331, AC-332 | OQ-095 | PAGE-014 / TPL-002 · workspace control |
| F-11-10 | PAT-002 | CMP-053 | FR-151 | BR-096 | PERM-155 [E,S,U] | AC-333, AC-334 | OQ-098 | PAGE-014 / TPL-002 · feature composition |
| F-11-11 | PAT-006 | CMP-080 | FR-152 | BR-098 | PERM-157 [E,U] | AC-335, AC-336 | — | PAGE-016 / TPL-007 · page context |
| F-11-12 | PAT-006 | CMP-080 | FR-153 | BR-098 | PERM-150 [C,S,U] | AC-337, AC-338 | OQ-096 | PAGE-016 / TPL-007 · page context |
| F-11-13 | PAT-006 | CMP-096 | FR-154 | BR-098 | PERM-156 [E,S,U] | AC-339, AC-340 | — | PAGE-016 / TPL-007 · page context |
| F-11-14 | PAT-016 | CMP-027 | FR-155 | BR-098 | PERM-150 [C,S,U] | AC-341, AC-342 | — | PAGE-016 / TPL-007 · page context |


### MOD-12

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-12-01 | PAT-022 | CMP-079 | FR-156 | BR-097 | PERM-158 [E,S,U] | AC-343, AC-344 | — | PAGE-015 / TPL-006 · workspace control |
| F-12-02 | PAT-022, PAT-028 | CMP-079 | FR-157 | BR-097 | PERM-158 [C,S,U] | AC-345, AC-346 | OQ-096 | PAGE-015 / TPL-006 · workspace control |
| F-12-03 | PAT-022 | CMP-079 | FR-158 | BR-097 | PERM-158 [C,S,U] | AC-347, AC-348 | — | PAGE-015 / TPL-006 · page context |
| F-12-04 | PAT-022 | CMP-079 | FR-159 | BR-097 | PERM-158 [C,S,U] | AC-349, AC-350 | — | PAGE-015 / TPL-006 · workspace control |
| F-12-05 | PAT-022 | CMP-079 | FR-160 | BR-097 | PERM-158 [C,S,U] | AC-351, AC-352 | — | PAGE-015 / TPL-006 · workspace control |
| F-12-06 | PAT-022 | CMP-079 | FR-161 | BR-097 | PERM-158 [C,S,U] | AC-353, AC-354 | — | PAGE-015 / TPL-006 · workspace control |
| F-12-07 | PAT-003 | CMP-020 | FR-162 | BR-097, BR-098 | PERM-159 [E,U] | AC-355, AC-356 | OQ-096 | PAGE-015 / TPL-006 · page context |
| F-12-08 | PAT-022, PAT-027, PAT-019 | CMP-078 | FR-163 | BR-097 | PERM-158 [C,S,U] | AC-357, AC-358 | OQ-096 | PAGE-015 / TPL-006 · workspace control |
| F-12-09 | PAT-022 | CMP-078 | FR-164 | BR-097, BR-096 | PERM-158 [C,S,U] | AC-359, AC-360 | OQ-095, OQ-096 | PAGE-015 / TPL-006 · workspace control |
| F-12-10 | PAT-004 | CMP-014 | FR-165 | BR-098 | PERM-160 [E,U] | AC-361, AC-362 | OQ-098 | PAGE-015 / TPL-006 · form or overlay |
| F-12-11 | PAT-028 | CMP-017 | FR-166 | BR-097 | PERM-158 [C,S,U] | AC-363, AC-364 | OQ-096 | PAGE-015 / TPL-006 · state or background |
| F-12-12 | PAT-022 | CMP-079 | FR-167 | BR-098, BR-095 | PERM-158 [C,S,U] | AC-365, AC-366 | OQ-098 | PAGE-015 / TPL-006 · page context |


### MOD-13

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-13-01 | PAT-009 | CMP-058 | FR-181 | BR-099, BR-102 | PERM-165 [E,S,U] | AC-394, AC-395 | OQ-102 | PAGE-018 / TPL-009 · page context · VIZ-005, VIZ-009, VIZ-013 |
| F-13-02 | PAT-026 | CMP-071 | FR-182 | BR-099, BR-102 | PERM-165 [C,S,U] | AC-396, AC-397 | OQ-099 | PAGE-017 / TPL-009 · page context · VIZ-001 |
| F-13-03 | PAT-026 | CMP-072 | FR-183 | BR-099, BR-102 | PERM-165 [C,S,U] | AC-398, AC-399 | OQ-099 | PAGE-017 / TPL-009 · page context · VIZ-004 |
| F-13-04 | PAT-026 | CMP-071 | FR-184 | BR-099, BR-102 | PERM-165 [C,S,U] | AC-400, AC-401 | OQ-099 | PAGE-018 / TPL-009 · visualization · VIZ-012 |
| F-13-05 | PAT-026 | CMP-072 | FR-185 | BR-099, BR-102 | PERM-165 [C,S,U] | AC-402, AC-403 | OQ-099 | PAGE-017 / TPL-009 · page context · VIZ-003 |
| F-13-06 | PAT-026 | CMP-071 | FR-186 | BR-099, BR-102 | PERM-165 [C,S,U] | AC-404, AC-405 | OQ-099 | PAGE-018 / TPL-009 · visualization · VIZ-002 |
| F-13-07 | PAT-026 | CMP-071 | FR-187 | BR-099, BR-102 | PERM-165 [C,S,U] | AC-406, AC-407 | OQ-099 | PAGE-018 / TPL-009 · visualization |
| F-13-08 | PAT-026 | CMP-074 | FR-188 | BR-099, BR-102 | PERM-165 [C,S,U] | AC-408, AC-409 | OQ-101 | PAGE-017 / TPL-009 · page context |
| F-13-09 | PAT-012 | CMP-060 | FR-189 | BR-099, BR-102 | PERM-165 [C,S,U] | AC-410, AC-411 | OQ-102 | PAGE-018 / TPL-009 · page context |
| F-13-10 | PAT-012 | CMP-060 | FR-190 | BR-099, BR-102 | PERM-165 [C,S,U] | AC-412, AC-413 | OQ-099 | PAGE-018 / TPL-009 · local control |
| F-13-11 | PAT-009 | CMP-058 | FR-191 | BR-099, BR-102 | PERM-166 [E,S,U] | AC-414, AC-415 | OQ-100 | PAGE-018 / TPL-009 · page context |
| F-13-12 | PAT-024 | CMP-091 | FR-192 | BR-099, BR-102 | PERM-167 [E,U] | AC-416, AC-417 | OQ-102 | PAGE-018 / TPL-009 · page context |
| F-13-13 | PAT-004 | CMP-060 | FR-193 | BR-099, BR-102 | PERM-168 [E,U] | AC-418, AC-419 | OQ-102 | PAGE-018 / TPL-009 · page context |


### MOD-14

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-14-01 | PAT-009 | CMP-058 | FR-010 | BR-002, BR-012, BR-018 | PERM-012 [E,S,U] | AC-019, AC-020 | OQ-001, OQ-008 | PAGE-019 / TPL-012 · page context |
| F-14-02 | PAT-006 | CMP-027 | FR-011 | BR-002, BR-012, BR-018 | PERM-013 [E,S,U] | AC-021, AC-022 | OQ-001, OQ-008 | PAGE-019 / TPL-012 · action or recovery |
| F-14-03 | PAT-003 | CMP-020 | FR-012 | BR-001, BR-005, BR-006, BR-012 | PERM-014 [E,S,U] | AC-023, AC-024 | OQ-009, OQ-010, OQ-011 | PAGE-019 / TPL-012 · page context |
| F-14-04 | PAT-006, PAT-003, PAT-019 | CMP-020 | FR-013 | BR-006, BR-007, BR-008, BR-012 | PERM-015 [E,S,U] | AC-025, AC-026 | OQ-012, OQ-017 | PAGE-019 / TPL-012 · page context |
| F-14-05 | PAT-003 | CMP-020 | FR-014 | BR-012, BR-024 | PERM-016 [E,S,U] | AC-027, AC-028 | OQ-019 | PAGE-019 / TPL-012 · form or overlay |
| F-14-06 | PAT-005, PAT-019, PAT-020 | CMP-046 | FR-015 | BR-005, BR-010, BR-013, BR-020, BR-024 | PERM-017 [E,S,U] | AC-029, AC-030 | OQ-009, OQ-010, OQ-011, OQ-018 | PAGE-019 / TPL-012 · page context |
| F-14-07 | PAT-006 | CMP-015 | FR-016 | BR-004, BR-005, BR-019, BR-020 | PERM-018 [E,S,U] | AC-031, AC-032 | OQ-002, OQ-008, OQ-009, OQ-018 | PAGE-019 / TPL-012 · page context |
| F-14-08 | PAT-006 | CMP-015 | FR-017 | BR-004, BR-014, BR-019, BR-020 | PERM-019 [E,S,U] | AC-033, AC-034 | OQ-003, OQ-004, OQ-005, OQ-018 | PAGE-019 / TPL-012 · action or recovery |
| F-14-09 | PAT-006 | CMP-030 | FR-018 | BR-002, BR-020 | PERM-020 [E,S,U] | AC-035, AC-036 | OQ-010 | PAGE-019 / TPL-012 · action or recovery |
| F-14-10 | PAT-006 | CMP-046 | FR-019 | BR-010, BR-012, BR-020 | PERM-021 [E,S,U] | AC-037, AC-038 | OQ-015, OQ-018 | PAGE-019 / TPL-012 · action or recovery |
| F-14-11 | PAT-006 | CMP-058 | FR-020 | BR-007, BR-008, BR-012 | PERM-022 [E,S,U] | AC-039, AC-040 | OQ-012, OQ-017 | PAGE-019 / TPL-012 · page context |


### MOD-15

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-15-01 | PAT-009 | CMP-058 | FR-021 | BR-005, BR-017 | PERM-023 [E,S,U] | AC-041, AC-042 | OQ-001, OQ-009 | PAGE-020 / TPL-012 · page context |
| F-15-02 | PAT-009 | CMP-058 | FR-022 | BR-004, BR-017, BR-019 | PERM-043 [E,S,U], PERM-044 [E,S,U] | AC-043, AC-044 | OQ-001, OQ-002 | PAGE-020 / TPL-012 · page context |
| F-15-03 | PAT-003 | CMP-020 | FR-023 | BR-004, BR-017, BR-019 | PERM-024 [E,S,U] | AC-045, AC-046 | OQ-001, OQ-008 | PAGE-020 / TPL-012 · form or overlay |
| F-15-04 | PAT-003, PAT-017, PAT-019, PAT-020 | CMP-020 | FR-024 | BR-004, BR-005, BR-017, BR-019, BR-024 | PERM-025 [E,S,U] | AC-047, AC-048 | OQ-001, OQ-008, OQ-009 | PAGE-020 / TPL-012 · form or overlay |
| F-15-05 | PAT-009 | CMP-058 | FR-025 | BR-003, BR-019 | PERM-026 [E,S,U] | AC-049, AC-050 | OQ-001, OQ-007 | PAGE-020 / TPL-012 · page context |
| F-15-06 | PAT-012 | CMP-060 | FR-026 | BR-003, BR-019 | PERM-023 [C,S,U] | AC-051, AC-052 | OQ-001, OQ-007 | PAGE-020 / TPL-012 · local control |
| F-15-07 | PAT-004 | CMP-027 | FR-027 | BR-003, BR-018, BR-019 | PERM-027 [E,S,U] | AC-053, AC-054 | OQ-006, OQ-007 | PAGE-020 / TPL-012 · page context |
| F-15-08 | PAT-006 | CMP-015 | FR-028 | BR-004, BR-005, BR-019, BR-020, BR-024 | PERM-028 [E,S,U] | AC-055, AC-056 | OQ-002, OQ-008, OQ-009 | PAGE-020 / TPL-012 · action or recovery |
| F-15-09 | PAT-017 | CMP-027 | FR-029 | BR-003, BR-018, BR-019 | PERM-029 [E,S,U] | AC-057, AC-058 | OQ-002, OQ-007, OQ-018 | PAGE-020 / TPL-012 · page context |
| F-15-10 | PAT-017 | CMP-053 | FR-030 | BR-005, BR-017 | PERM-030 [E,N] | AC-059, AC-060 | OQ-001, OQ-009 | PAGE-020 / TPL-012 · access state |
| F-15-11 | PAT-006 | CMP-030 | FR-031 | BR-020 | PERM-031 [E,S,U] | AC-061, AC-062 | OQ-019 | PAGE-020 / TPL-012 · action or recovery |


### MOD-16

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-16-01 | PAT-009 | CMP-058 | FR-032 | BR-002, BR-018 | PERM-032 [E,S,U] | AC-063, AC-064 | OQ-003, OQ-005 | PAGE-021 / TPL-012 · page context |
| F-16-02 | PAT-006 | CMP-027 | FR-033 | BR-002, BR-018 | PERM-033 [E,S,U] | AC-065, AC-066 | OQ-005 | PAGE-021 / TPL-012 · action or recovery |
| F-16-03 | PAT-003 | CMP-020 | FR-034 | BR-012, BR-024 | PERM-034 [E,S,U], PERM-035 [E,S,U], PERM-041 [E,S,U], PERM-042 [E,S,U] | AC-067, AC-068 | OQ-003, OQ-019 | PAGE-021 / TPL-012 · page context |
| F-16-04 | PAT-006 | CMP-081 | FR-035 | BR-015, BR-024 | PERM-036 [E,S,U] | AC-069, AC-070 | OQ-005 | PAGE-021 / TPL-012 · action or recovery |
| F-16-05 | PAT-004 | CMP-015 | FR-036 | BR-014, BR-015, BR-019, BR-020, BR-024 | PERM-037 [E,S,U] | AC-071, AC-072 | OQ-003, OQ-004, OQ-005, OQ-018 | PAGE-021 / TPL-012 · page context |
| F-16-06 | PAT-006 | CMP-015 | FR-037 | BR-014, BR-016, BR-013, BR-020 | PERM-038 [E,S,U], PERM-045 [E,S,U] | AC-073, AC-074 | OQ-003, OQ-006, OQ-010 | PAGE-021 / TPL-012 · action or recovery |
| F-16-07 | PAT-026 | CMP-071 | FR-038 | BR-002, BR-003, BR-018 | PERM-039 [E,S,U] | AC-075, AC-076 | OQ-005, OQ-006 | PAGE-021 / TPL-012 · visualization |
| F-16-08 | PAT-017 | CMP-027 | FR-039 | BR-003, BR-014, BR-016, BR-018, BR-019 | PERM-040 [E,S,U] | AC-077, AC-078 | OQ-003, OQ-006, OQ-007, OQ-018 | PAGE-021 / TPL-012 · page context |


### MOD-17

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-17-01 | PAT-015 | CMP-053 | FR-194 | BR-103, BR-104 | PERM-169 [E,S] | AC-421, AC-422 | OQ-105 | PAGE-033 / TPL-002 · page context |
| F-17-02 | PAT-008, PAT-001, PAT-020 | CMP-052 | FR-195 | BR-103, BR-104 | PERM-169 [C,S] | AC-423, AC-424 | OQ-105 | PAGE-033 / TPL-002 · state or background |
| F-17-03 | PAT-001 | CMP-023 | FR-196 | BR-104, BR-103 | PERM-169 [C,S] | AC-425, AC-426 | OQ-105 | PAGE-033 / TPL-002 · feature composition |
| F-17-04 | PAT-006 | CMP-053 | FR-197 | BR-104, BR-103 | PERM-170 [E,S] | AC-427, AC-428 | — | PAGE-033 / TPL-002 · page context |
| F-17-05 | PAT-006 | CMP-053 | FR-198 | BR-104, BR-103 | PERM-169 [C,S] | AC-429, AC-430 | OQ-105 | PAGE-033 / TPL-002 · page context |
| F-17-06 | PAT-012 | CMP-060 | FR-199 | BR-104, BR-103 | PERM-169 [C,S] | AC-431, AC-432 | — | PAGE-033 / TPL-002 · page context |
| F-17-07 | PAT-003 | CMP-020 | FR-200 | BR-103, BR-104 | PERM-171 [E,S] | AC-433, AC-434 | OQ-103 | PAGE-033 / TPL-002 · form or overlay |
| F-17-08 | PAT-016 | CMP-006 | FR-201 | BR-103, BR-104 | PERM-169 [C,S] | AC-435, AC-436 | OQ-103 | PAGE-033 / TPL-002 · local control |
| F-17-09 | PAT-020 | CMP-056 | FR-202 | BR-103, BR-104 | PERM-169 [C,S] | AC-437, AC-438 | OQ-105 | PAGE-033 / TPL-002 · action or recovery |


### MOD-18

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-18-01 | PAT-009 | CMP-058 | FR-203 | BR-105, BR-106 | PERM-172 [E,U] | AC-439, AC-440 | OQ-106 | PAGE-022 / TPL-012 · page context |
| F-18-02 | PAT-006 | CMP-027 | FR-204 | BR-105, BR-106 | PERM-172 [C,U] | AC-441, AC-442 | — | PAGE-022 / TPL-012 · action or recovery |
| F-18-03 | PAT-006 | CMP-027 | FR-205 | BR-105, BR-106 | PERM-172 [C,U] | AC-443, AC-444 | — | PAGE-022 / TPL-012 · action or recovery |
| F-18-04 | PAT-006 | CMP-027 | FR-206 | BR-105, BR-106 | PERM-172 [C,U] | AC-445, AC-446 | — | PAGE-022 / TPL-012 · action or recovery |
| F-18-05 | PAT-006 | CMP-027 | FR-207 | BR-105, BR-106 | PERM-172 [C,U] | AC-447, AC-448 | OQ-106 | PAGE-022 / TPL-012 · page context |
| F-18-06 | PAT-006 | CMP-027 | FR-208 | BR-105, BR-106 | PERM-172 [C,U] | AC-449, AC-450 | — | PAGE-022 / TPL-012 · action or recovery |
| F-18-07 | PAT-006 | CMP-027 | FR-209 | BR-105, BR-106 | PERM-172 [C,U] | AC-451, AC-452 | OQ-106 | PAGE-022 / TPL-012 · action or recovery |
| F-18-08 | PAT-009 | CMP-053 | FR-210 | BR-105, BR-106 | PERM-173 [E,U] | AC-453, AC-454 | OQ-106 | PAGE-022 / TPL-012 · feature composition |
| F-18-09 | PAT-012 | CMP-060 | FR-211 | BR-105, BR-106 | PERM-172 [C,U] | AC-455, AC-456 | OQ-106 | PAGE-022 / TPL-012 · page context |
| F-18-10 | PAT-024 | CMP-091 | FR-212 | BR-105, BR-106 | PERM-174 [E,U] | AC-457, AC-458 | OQ-104, OQ-106 | PAGE-022 / TPL-012 · page context |
| F-18-11 | PAT-017 | CMP-027 | FR-213 | BR-105, BR-106 | PERM-172 [C,U] | AC-459, AC-460 | — | PAGE-022 / TPL-012 · page context |


### MOD-19

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-19-01 | PAT-003 | CMP-020 | FR-214 | BR-107, BR-108 | PERM-176 [E,U] | AC-462, AC-463 | OQ-107 | PAGE-023 / TPL-011 · page context |
| F-19-02 | PAT-003 | CMP-020 | FR-215 | BR-107, BR-108 | PERM-175 [E,U] | AC-464, AC-465 | OQ-107 | PAGE-023 / TPL-011 · form or overlay |
| F-19-03 | PAT-028 | CMP-043 | FR-216 | BR-107, BR-108 | PERM-175 [C,U] | AC-466, AC-467 | — | PAGE-023 / TPL-011 · page context |
| F-19-04 | PAT-028 | CMP-043 | FR-217 | BR-107, BR-108 | PERM-175 [C,U] | AC-468, AC-469 | — | PAGE-023 / TPL-011 · page context |
| F-19-05 | PAT-028 | CMP-020 | FR-218 | BR-107, BR-108 | PERM-175 [C,U] | AC-470, AC-471 | OQ-107 | PAGE-023 / TPL-011 · feature composition |
| F-19-06 | PAT-004 | CMP-014 | FR-219 | BR-107, BR-108 | PERM-177 [E,U] | AC-472, AC-473 | OQ-107 | PAGE-023 / TPL-011 · form or overlay |
| F-19-07 | PAT-028 | CMP-020 | FR-220 | BR-107, BR-108 | PERM-175 [C,U] | AC-474, AC-475 | OQ-107 | PAGE-023 / TPL-011 · feature composition |
| F-19-08 | PAT-004 | CMP-020 | FR-221 | BR-107, BR-108 | PERM-175 [C,U] | AC-476, AC-477 | OQ-107 | PAGE-023 / TPL-011 · page context |
| F-19-09 | PAT-004 | CMP-019 | FR-222 | BR-108 | PERM-180 [E,U] | AC-478, AC-479 | OQ-108 | PAGE-023 / TPL-011 · form or overlay |
| F-19-10 | PAT-004 | CMP-019 | FR-223 | BR-108 | PERM-181 [E,U] | AC-480, AC-481 | OQ-108 | PAGE-023 / TPL-011 · form or overlay |
| F-19-11 | PAT-003 | CMP-020 | FR-224 | BR-107 | PERM-178 [E,U] | AC-482, AC-483 | OQ-107 | PAGE-034 / TPL-011 · page context |
| F-19-12 | PAT-003 | CMP-020 | FR-225 | BR-107 | PERM-179 [E,U] | AC-484, AC-485 | OQ-107 | PAGE-023 / TPL-011 · page context |


### MOD-20

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-20-01 | PAT-003 | CMP-020 | FR-226 | BR-107 | PERM-182 [E,S] | AC-486, AC-487 | — | PAGE-024 / TPL-011 · page context |
| F-20-02 | PAT-003 | CMP-024 | FR-227 | BR-107 | PERM-182 [C,S] | AC-488, AC-489 | OQ-112 | PAGE-024 / TPL-011 · form or overlay |
| F-20-03 | PAT-003 | CMP-020 | FR-228 | BR-107 | PERM-006 [C,N] | AC-490, AC-491 | — | PAGE-024 / TPL-011 · form or overlay |
| F-20-04 | PAT-028 | CMP-043 | FR-229 | BR-107 | PERM-183 [E,S] | AC-492, AC-493 | — | PAGE-024 / TPL-011 · page context |
| F-20-05 | PAT-028 | CMP-043 | FR-230 | BR-107 | PERM-183 [C,S] | AC-494, AC-495 | — | PAGE-024 / TPL-011 · page context |
| F-20-06 | PAT-028 | CMP-020 | FR-231 | BR-107 | PERM-183 [C,S] | AC-496, AC-497 | — | PAGE-024 / TPL-011 · page context |
| F-20-07 | PAT-022 | CMP-075 | FR-232 | BR-107 | PERM-183 [C,S] | AC-498, AC-499 | OQ-107 | PAGE-024 / TPL-011 · page context |
| F-20-08 | PAT-018 | CMP-058 | FR-233 | BR-107 | PERM-007 [C,N] | AC-500, AC-501 | — | PAGE-024 / TPL-011 · access state |
| F-20-09 | PAT-003 | CMP-020 | FR-234 | BR-107 | PERM-183 [C,S] | AC-502, AC-503 | OQ-107 | PAGE-024 / TPL-011 · form or overlay |


### MOD-21

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-21-01 | PAT-011 | CMP-041 | FR-235 | BR-109, BR-107 | PERM-184 [E,S] | AC-504, AC-505 | OQ-109 | PAGE-036 / Shell · page context |
| F-21-02 | PAT-011 | CMP-041 | FR-236 | BR-109, BR-107 | PERM-184 [C,S] | AC-506, AC-507 | OQ-109 | PAGE-036 / Shell · page context |
| F-21-03 | PAT-027 | CMP-041 | FR-237 | BR-109, BR-107 | PERM-184 [C,S] | AC-508, AC-509 | OQ-109 | PAGE-036 / Shell · feature composition |
| F-21-04 | PAT-016 | CMP-023 | FR-238 | BR-109, BR-107 | PERM-185 [E,S] | AC-510, AC-511 | OQ-109 | PAGE-036 / Shell · local control |
| F-21-05 | PAT-016 | CMP-030 | FR-239 | BR-109, BR-107 | PERM-184 [C,S] | AC-512, AC-513 | OQ-109 | PAGE-036 / Shell · local control |
| F-21-06 | PAT-016 | CMP-036 | FR-240 | BR-109, BR-107 | PERM-184 [C,S] | AC-514, AC-515 | — | PAGE-036 / Shell · local control |
| F-21-07 | PAT-013 | CMP-001 | FR-241 | BR-109, BR-107 | PERM-184 [C,S] | AC-516, AC-517 | OQ-109 | PAGE-036 / Shell · feature composition |
| F-21-08 | PAT-012 | CMP-060 | FR-242 | BR-109, BR-107 | PERM-184 [C,S] | AC-518, AC-519 | OQ-107 | PAGE-036 / Shell · local control |
| F-21-09 | PAT-014 | CMP-049 | FR-243 | BR-109, BR-107 | PERM-184 [C,S] | AC-520, AC-521 | OQ-109 | PAGE-036 / Shell · page context |


### MOD-22

| Feature | Patterns | Component | FR | BR | PERM | AC | OQ |
|---|---|---|---|---|---|---|---|
| F-22-01 | PAT-024, PAT-019, PAT-020, PAT-023 | CMP-090 | FR-244 | BR-110 | PERM-186 [E,U] | AC-522, AC-523 | OQ-110, OQ-112 | PAGE-035 / TPL-002 · file flow |
| F-22-02 | PAT-024, PAT-019, PAT-020, PAT-023 | CMP-090 | FR-245 | BR-110 | PERM-186 [C,U] | AC-524, AC-525 | OQ-110, OQ-112 | PAGE-035 / TPL-002 · file flow |
| F-22-03 | PAT-024 | CMP-015 | FR-246 | BR-110 | PERM-186 [C,U] | AC-526, AC-527 | OQ-110 | PAGE-035 / TPL-002 · file flow |
| F-22-04 | PAT-004 | CMP-021 | FR-247 | BR-110 | PERM-186 [C,U] | AC-528, AC-529 | OQ-110 | PAGE-035 / TPL-002 · file flow |
| F-22-05 | PAT-024, PAT-019, PAT-020 | CMP-090 | FR-248 | BR-110 | PERM-186 [C,U] | AC-530, AC-531 | OQ-110 | PAGE-035 / TPL-002 · file flow |
| F-22-06 | PAT-004 | CMP-090 | FR-249 | BR-110 | PERM-186 [C,U] | AC-532, AC-533 | OQ-110 | PAGE-035 / TPL-002 · file flow |
| F-22-07 | PAT-024 | CMP-091 | FR-250 | BR-110 | PERM-187 [E,U] | AC-534, AC-535 | OQ-110 | PAGE-035 / TPL-002 · file flow |
| F-22-08 | PAT-024 | CMP-091 | FR-251 | BR-110 | PERM-188 [E,U] | AC-536, AC-537 | OQ-111 | PAGE-035 / TPL-002 · file flow |
| F-22-09 | PAT-024 | CMP-091 | FR-252 | BR-110 | PERM-188 [C,U] | AC-538, AC-539 | OQ-111 | PAGE-035 / TPL-002 · file flow |
| F-22-10 | PAT-024 | CMP-091 | FR-253 | BR-110 | PERM-188 [C,U] | AC-540, AC-541 | OQ-111 | PAGE-035 / TPL-002 · file flow |
| F-22-11 | PAT-017, PAT-024 | CMP-091 | FR-254 | BR-110 | PERM-188 [C,U] | AC-542, AC-543 | OQ-111 | PAGE-035 / TPL-002 · file flow |
| F-22-12 | PAT-006 | CMP-090 | FR-255 | BR-110 | PERM-186 [C,U] | AC-544, AC-545 | OQ-110 | PAGE-035 / TPL-002 · page context |

## Presentation mapping

The final column links each feature to the Phase 11 page or proposed host context. Feature compositions, local controls, background state and file flows can occur within that context. These references do not require a separate route. Server-only enforcement and calculation remain with the owning service. The [Page Inventory](../product/page-inventory.md) owns page identities. The [template catalog](../page-architecture/template-system.md) owns composition contracts. VIZ and WGT references identify applicable proposed visualizations and widgets.


## Phase 16.1 presentation scope

Shared shell, filter, table, feedback and chart patterns were refined without changing feature identifiers, permissions or business requirements. The dashboard examples use isolated synthetic fixtures. Future domain integrations must supply approved metrics and enforce server-side scope.
