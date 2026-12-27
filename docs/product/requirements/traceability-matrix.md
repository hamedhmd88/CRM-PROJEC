# Requirements traceability matrix

This matrix owns coverage and references. Feature names and scope come from the [feature catalog](../feature-catalog.md). Each feature has one primary specification owner. Shared requirements may link across owners.

Coverage measures specification completeness independently of approval. Specified means behavior and observable acceptance criteria are defined. Partially Specified indicates material gaps. OQ references include resolved policy history and open questions. A dash means no reference exists. All rows are inventory entries. Coverage of the inventory does not indicate approved, implemented or verified behavior.

## Coverage by module

| Module | Primary subphase | Inventory features | Specified features | Partially specified |
|---|---|---:|---:|---:|
| MOD-01 | 02.2 | 9 | 3 | 6 |
| MOD-02 | 02.7 | 13 | 2 | 11 |
| MOD-03 | 02.3 | 14 | 3 | 11 |
| MOD-04 | 02.3 | 12 | 3 | 9 |
| MOD-05 | 02.4 | 12 | 6 | 6 |
| MOD-06 | 02.4 | 14 | 10 | 4 |
| MOD-07 | 02.4 | 13 | 9 | 4 |
| MOD-08 | 02.5 | 12 | 2 | 10 |
| MOD-09 | 02.5 | 12 | 2 | 10 |
| MOD-10 | 02.5 | 11 | 3 | 8 |
| MOD-11 | 02.6 | 14 | 8 | 6 |
| MOD-12 | 02.6 | 12 | 7 | 5 |
| MOD-13 | 02.7 | 13 | 0 | 13 |
| MOD-14 | 02.2 | 11 | 0 | 11 |
| MOD-15 | 02.2 | 11 | 1 | 10 |
| MOD-16 | 02.2 | 8 | 1 | 7 |
| MOD-17 | 02.8 | 9 | 4 | 5 |
| MOD-18 | 02.8 | 11 | 6 | 5 |
| MOD-19 | 02.9 | 12 | 2 | 10 |
| MOD-20 | 02.9 | 9 | 5 | 4 |
| MOD-21 | 02.9 | 9 | 1 | 8 |
| MOD-22 | 02.9 | 12 | 0 | 12 |

## Coverage by primary subphase

| Subphase | Inventory features | Specified features | Partially specified |
|---|---:|---:|---:|
| 02.2 | 39 | 5 | 34 |
| 02.3 | 26 | 6 | 20 |
| 02.4 | 39 | 25 | 14 |
| 02.5 | 35 | 7 | 28 |
| 02.6 | 26 | 15 | 11 |
| 02.7 | 26 | 2 | 24 |
| 02.8 | 20 | 10 | 10 |
| 02.9 | 42 | 8 | 34 |
| 02.1, 02.10, 02.11, 02.12 | 0 | 0 | 0 |

These subphases own the framework, shared rules, consolidation and review respectively. They reference primary owners without duplicating feature rows.

## Feature inventory

| Feature ID | Feature name | Parent module | Primary subphase | Requirements coverage | FR references | BR references | AC references | OQ references |
|---|---|---|---|---|---|---|---|---|
| F-01-01 | Login / Logout | MOD-01 | 02.2 | Partially Specified | FR-001 | BR-002, BR-008, BR-009, BR-010, BR-011, BR-021, BR-022 | AC-001, AC-002 | OQ-011, OQ-013, OQ-015, OQ-018, OQ-019 |
| F-01-02 | Invitation Acceptance | MOD-01 | 02.2 | Partially Specified | FR-002 | BR-006, BR-007, BR-008, BR-014, BR-020 | AC-003, AC-004 | OQ-012, OQ-017 |
| F-01-03 | Forgot / Reset Password | MOD-01 | 02.2 | Specified | FR-003 | BR-008, BR-009, BR-011, BR-021 | AC-005, AC-006 | OQ-013, OQ-014, OQ-021 |
| F-01-04 | Change Password | MOD-01 | 02.2 | Partially Specified | FR-004 | BR-010, BR-011, BR-020 | AC-007, AC-008 | OQ-013, OQ-015, OQ-021 |
| F-01-05 | Session Management | MOD-01 | 02.2 | Partially Specified | FR-005 | BR-002, BR-010, BR-020 | AC-009, AC-010 | OQ-015, OQ-018, OQ-021 |
| F-01-06 | Remember Me | MOD-01 | 02.2 | Partially Specified | FR-006 | BR-010, BR-011 | AC-011, AC-012 | OQ-015, OQ-021 |
| F-01-07 | Account Lockout | MOD-01 | 02.2 | Partially Specified | FR-007 | BR-009, BR-021 | AC-013, AC-014 | OQ-013, OQ-021 |
| F-01-08 | Protected Routes | MOD-01 | 02.2 | Specified | FR-008 | BR-002, BR-010, BR-020 | AC-015, AC-016 | OQ-018 |
| F-01-09 | Unauthorized / Forbidden States | MOD-01 | 02.2 | Specified | FR-009 | BR-002, BR-021, BR-022 | AC-017, AC-018 | OQ-020 |
| F-02-01 | Global Sales Map | MOD-02 | 02.7 | Partially Specified | FR-168 | BR-100, BR-099 | AC-368, AC-369 | OQ-101 |
| F-02-02 | Animated Geographic Flows | MOD-02 | 02.7 | Partially Specified | FR-169 | BR-100, BR-099 | AC-370, AC-371 | OQ-101 |
| F-02-03 | KPI Cards | MOD-02 | 02.7 | Specified | FR-170 | BR-099, BR-100 | AC-372, AC-373 | — |
| F-02-04 | Revenue Overview | MOD-02 | 02.7 | Partially Specified | FR-171 | BR-099, BR-100 | AC-374, AC-375 | OQ-099 |
| F-02-05 | Sales Forecast | MOD-02 | 02.7 | Partially Specified | FR-172 | BR-099, BR-100 | AC-376, AC-377 | OQ-099 |
| F-02-06 | Pipeline Overview | MOD-02 | 02.7 | Partially Specified | FR-173 | BR-099, BR-100 | AC-378, AC-379 | OQ-099 |
| F-02-07 | Recent Activities | MOD-02 | 02.7 | Specified | FR-174 | BR-099, BR-100 | AC-380, AC-381 | — |
| F-02-08 | Team Performance | MOD-02 | 02.7 | Partially Specified | FR-175 | BR-099, BR-100 | AC-382, AC-383 | OQ-099 |
| F-02-09 | Widget Drag & Drop | MOD-02 | 02.7 | Partially Specified | FR-176 | BR-101 | AC-384, AC-385 | OQ-100 |
| F-02-10 | Widget Resizing | MOD-02 | 02.7 | Partially Specified | FR-177 | BR-101 | AC-386, AC-387 | OQ-100 |
| F-02-11 | Widget Configuration | MOD-02 | 02.7 | Partially Specified | FR-178 | BR-101 | AC-388, AC-389 | OQ-100 |
| F-02-12 | Dashboard Layout Persistence | MOD-02 | 02.7 | Partially Specified | FR-179 | BR-101 | AC-390, AC-391 | OQ-100 |
| F-02-13 | Date Range Filters | MOD-02 | 02.7 | Partially Specified | FR-180 | BR-099 | AC-392, AC-393 | OQ-099 |
| F-03-01 | Contacts List | MOD-03 | 02.3 | Partially Specified | FR-042 | BR-026, BR-035, BR-039 | AC-087, AC-088 | — |
| F-03-02 | Contact Details | MOD-03 | 02.3 | Partially Specified | FR-043 | BR-026, BR-027, BR-036 | AC-089, AC-090 | — |
| F-03-03 | Create / Edit / Delete | MOD-03 | 02.3 | Partially Specified | FR-044 | BR-025, BR-029, BR-030, BR-031, BR-040 | AC-091, AC-092 | OQ-022, OQ-028, OQ-029 , OQ-042, OQ-046 |
| F-03-04 | Archive / Restore | MOD-03 | 02.3 | Partially Specified | FR-045 | BR-029, BR-030, BR-040 | AC-093, AC-094 | OQ-027 , OQ-042 |
| F-03-05 | Contact Avatar | MOD-03 | 02.3 | Partially Specified | FR-046 | BR-033, BR-040 | AC-095, AC-096 | OQ-032 , OQ-043, OQ-044 |
| F-03-06 | Company Association | MOD-03 | 02.3 | Specified | FR-047 | BR-027, BR-028, BR-040 | AC-097, AC-098 | OQ-024 |
| F-03-07 | Contact Owner | MOD-03 | 02.3 | Specified | FR-048 | BR-028, BR-040 | AC-099, AC-100 | OQ-025, OQ-026 |
| F-03-08 | Tags & Segments | MOD-03 | 02.3 | Specified | FR-049 | BR-032, BR-026 | AC-101, AC-102 | OQ-030 |
| F-03-09 | Notes & Attachments | MOD-03 | 02.3 | Partially Specified | FR-050 | BR-033, BR-040 | AC-103, AC-104 | OQ-031, OQ-032 , OQ-045 |
| F-03-10 | Activity Timeline | MOD-03 | 02.3 | Partially Specified | FR-051 | BR-039, BR-026 | AC-105, AC-106 | , OQ-043, OQ-044 |
| F-03-11 | Related Deals | MOD-03 | 02.3 | Partially Specified | FR-052 | BR-036, BR-026 | AC-107, AC-108 | — |
| F-03-12 | Duplicate Detection | MOD-03 | 02.3 | Partially Specified | FR-053 | BR-031, BR-040 | AC-109, AC-110 | OQ-029 |
| F-03-13 | Bulk Actions | MOD-03 | 02.3 | Partially Specified | FR-054 | BR-037, BR-040 | AC-111, AC-112 | OQ-037 |
| F-03-14 | Import / Export | MOD-03 | 02.3 | Partially Specified | FR-055 | BR-038, BR-031, BR-037, BR-040 | AC-113, AC-114 | OQ-038, OQ-039 |
| F-04-01 | Companies List | MOD-04 | 02.3 | Partially Specified | FR-056 | BR-026, BR-035, BR-034 | AC-115, AC-116 | — |
| F-04-02 | Company Details | MOD-04 | 02.3 | Partially Specified | FR-057 | BR-026, BR-027, BR-036 | AC-117, AC-118 | — |
| F-04-03 | Create / Edit / Delete | MOD-04 | 02.3 | Partially Specified | FR-058 | BR-025, BR-029, BR-030, BR-031, BR-040 | AC-119, AC-120 | OQ-023, OQ-027, OQ-028, OQ-029 , OQ-042, OQ-046 |
| F-04-04 | Industry Classification | MOD-04 | 02.3 | Specified | FR-059 | BR-034, BR-040 | AC-121, AC-122 | OQ-033 |
| F-04-05 | Company Size | MOD-04 | 02.3 | Partially Specified | FR-060 | BR-034, BR-040 | AC-123, AC-124 | OQ-034 , OQ-043, OQ-044 |
| F-04-06 | Geographic Location | MOD-04 | 02.3 | Partially Specified | FR-061 | BR-035, BR-040 | AC-125, AC-126 | OQ-035 , OQ-045 |
| F-04-07 | Related Contacts | MOD-04 | 02.3 | Specified | FR-062 | BR-027, BR-026, BR-040 | AC-127, AC-128 | OQ-024 |
| F-04-08 | Related Deals | MOD-04 | 02.3 | Partially Specified | FR-063 | BR-036, BR-029, BR-040 | AC-129, AC-130 | , OQ-046 |
| F-04-09 | Revenue Overview | MOD-04 | 02.3 | Partially Specified | FR-064 | BR-036, BR-026 | AC-131, AC-132 | OQ-036 |
| F-04-10 | Company Timeline | MOD-04 | 02.3 | Partially Specified | FR-065 | BR-039, BR-026 | AC-133, AC-134 | — |
| F-04-11 | Company Owner | MOD-04 | 02.3 | Specified | FR-066 | BR-028, BR-040 | AC-135, AC-136 | OQ-025, OQ-026 |
| F-04-12 | Bulk Actions | MOD-04 | 02.3 | Partially Specified | FR-067 | BR-037, BR-029, BR-040 | AC-137, AC-138 | OQ-037 |
| F-05-01 | Leads List | MOD-05 | 02.4 | Specified | FR-068 | BR-041, BR-044, BR-063 | AC-145, AC-146 | OQ-047 |
| F-05-02 | Lead Details | MOD-05 | 02.4 | Specified | FR-069 | BR-041, BR-042, BR-044, BR-048 | AC-147, AC-148 | OQ-047, OQ-051 |
| F-05-03 | Lead Source | MOD-05 | 02.4 | Specified | FR-070 | BR-043 | AC-149, AC-150 | OQ-048 |
| F-05-04 | Lead Status | MOD-05 | 02.4 | Specified | FR-071 | BR-044, BR-045, BR-048, BR-063 | AC-151, AC-152 | OQ-049 |
| F-05-05 | Rule-based Lead Scoring | MOD-05 | 02.4 | Partially Specified | FR-072 | BR-045, BR-041, BR-063 | AC-153, AC-154 | OQ-050 |
| F-05-06 | Lead Assignment | MOD-05 | 02.4 | Specified | FR-073 | BR-042, BR-041, BR-063 | AC-155, AC-156 | OQ-047, OQ-067 |
| F-05-07 | Lead Qualification | MOD-05 | 02.4 | Partially Specified | FR-074 | BR-045, BR-046, BR-044 | AC-157, AC-158 | OQ-049 |
| F-05-08 | Lead Conversion | MOD-05 | 02.4 | Partially Specified | FR-075 | BR-047, BR-048, BR-054, BR-063 | AC-159, AC-160 | OQ-051, OQ-052, OQ-068 |
| F-05-09 | Duplicate Detection | MOD-05 | 02.4 | Partially Specified | FR-076 | BR-048, BR-054, BR-041 | AC-161, AC-162 | OQ-052 |
| F-05-10 | Conversion History | MOD-05 | 02.4 | Specified | FR-077 | BR-048, BR-064, BR-041 | AC-163, AC-164 | OQ-051 |
| F-05-11 | Bulk Assignment | MOD-05 | 02.4 | Partially Specified | FR-078 | BR-042, BR-062, BR-063 | AC-165, AC-166 | OQ-047, OQ-068 |
| F-05-12 | Lead Analytics | MOD-05 | 02.4 | Partially Specified | FR-079 | BR-061, BR-064, BR-041 | AC-167, AC-168 | OQ-066 |
| F-06-01 | Deals List | MOD-06 | 02.4 | Specified | FR-080 | BR-041, BR-050, BR-061 | AC-169, AC-170 | OQ-053 |
| F-06-02 | Deal Details | MOD-06 | 02.4 | Specified | FR-081 | BR-041, BR-049, BR-054, BR-063 | AC-171, AC-172 | OQ-053 |
| F-06-03 | Create / Edit / Delete | MOD-06 | 02.4 | Partially Specified | FR-082 | BR-050, BR-056, BR-057, BR-063 | AC-173, AC-174 | OQ-053, OQ-058 |
| F-06-04 | Deal Value | MOD-06 | 02.4 | Specified | FR-083 | BR-051, BR-052, BR-061, BR-064 | AC-175, AC-176 | OQ-054 |
| F-06-05 | Probability | MOD-06 | 02.4 | Partially Specified | FR-084 | BR-052, BR-059, BR-064 | AC-177, AC-178 | OQ-055, OQ-063 |
| F-06-06 | Expected Closing Date | MOD-06 | 02.4 | Specified | FR-085 | BR-053, BR-056 | AC-179, AC-180 | OQ-056 |
| F-06-07 | Related Contacts & Companies | MOD-06 | 02.4 | Specified | FR-086 | BR-054, BR-041, BR-063 | AC-181, AC-182 | OQ-053 |
| F-06-08 | Related Products | MOD-06 | 02.4 | Partially Specified | FR-087 | BR-055, BR-051, BR-063 | AC-183, AC-184 | OQ-059 |
| F-06-09 | Deal Owner | MOD-06 | 02.4 | Specified | FR-088 | BR-042, BR-041, BR-057 | AC-185, AC-186 | OQ-047, OQ-067 |
| F-06-10 | Deal Activities | MOD-06 | 02.4 | Specified | FR-089 | BR-041, BR-056, BR-064 | AC-187, AC-188 | — |
| F-06-11 | Won / Lost Status | MOD-06 | 02.4 | Specified | FR-090 | BR-056, BR-052, BR-058, BR-063 | AC-189, AC-190 | OQ-057, OQ-062 |
| F-06-12 | Lost Reasons | MOD-06 | 02.4 | Specified | FR-091 | BR-056, BR-064 | AC-191, AC-192 | OQ-057 |
| F-06-13 | Deal History | MOD-06 | 02.4 | Specified | FR-092 | BR-064, BR-059, BR-041 | AC-193, AC-194 | — |
| F-06-14 | Bulk Actions | MOD-06 | 02.4 | Partially Specified | FR-093 | BR-062, BR-063, BR-056 | AC-195, AC-196 | OQ-057, OQ-058, OQ-068 |
| F-07-01 | Multiple Pipelines | MOD-07 | 02.4 | Specified | FR-094 | BR-057, BR-058, BR-041 | AC-197, AC-198 | OQ-060, OQ-061, OQ-064 |
| F-07-02 | Custom Stages | MOD-07 | 02.4 | Partially Specified | FR-095 | BR-058, BR-057, BR-059 | AC-199, AC-200 | OQ-061, OQ-064 |
| F-07-03 | Kanban Board | MOD-07 | 02.4 | Specified | FR-096 | BR-057, BR-061, BR-041 | AC-201, AC-202 | OQ-065, OQ-066 |
| F-07-04 | Drag & Drop Deals | MOD-07 | 02.4 | Specified | FR-097 | BR-059, BR-063, BR-064 | AC-203, AC-204 | OQ-062, OQ-065, OQ-068 |
| F-07-05 | Stage Reordering | MOD-07 | 02.4 | Specified | FR-098 | BR-058, BR-063, BR-064 | AC-205, AC-206 | OQ-064 |
| F-07-06 | Stage Probability | MOD-07 | 02.4 | Partially Specified | FR-099 | BR-052, BR-058, BR-064 | AC-207, AC-208 | OQ-055, OQ-063 |
| F-07-07 | Stage Validation | MOD-07 | 02.4 | Partially Specified | FR-100 | BR-059, BR-056, BR-063 | AC-209, AC-210 | OQ-062, OQ-068 |
| F-07-08 | Pipeline Settings | MOD-07 | 02.4 | Partially Specified | FR-101 | BR-057, BR-058, BR-060, BR-064 | AC-211, AC-212 | OQ-060, OQ-064 |
| F-07-09 | Stage Colors | MOD-07 | 02.4 | Specified | FR-102 | BR-058, BR-064 | AC-213, AC-214 | — |
| F-07-10 | Deal Cards | MOD-07 | 02.4 | Specified | FR-103 | BR-041, BR-053, BR-054, BR-064 | AC-215, AC-216 | — |
| F-07-11 | Pipeline Filters | MOD-07 | 02.4 | Specified | FR-104 | BR-041, BR-061, BR-064 | AC-217, AC-218 | OQ-065, OQ-066 |
| F-07-12 | Stage Transition History | MOD-07 | 02.4 | Specified | FR-105 | BR-064, BR-058, BR-059 | AC-219, AC-220 | OQ-066 |
| F-07-13 | Keyboard-accessible Movement | MOD-07 | 02.4 | Specified | FR-106 | BR-059, BR-063, BR-064 | AC-221, AC-222 | OQ-062, OQ-065, OQ-068 |
| F-08-01 | Product Catalog | MOD-08 | 02.5 | Specified | FR-107 | BR-065, BR-066 | AC-235, AC-236 | OQ-073 |
| F-08-02 | Service Catalog | MOD-08 | 02.5 | Partially Specified | FR-108 | BR-065, BR-066 | AC-237, AC-238 | OQ-073, OQ-080 |
| F-08-03 | Product Details | MOD-08 | 02.5 | Specified | FR-109 | BR-065, BR-089 | AC-239, AC-240 | — |
| F-08-04 | Product Categories | MOD-08 | 02.5 | Partially Specified | FR-110 | BR-067 | AC-241, AC-242 | OQ-074 |
| F-08-05 | SKU | MOD-08 | 02.5 | Partially Specified | FR-111 | BR-068 | AC-243, AC-244 | OQ-074, OQ-094 |
| F-08-06 | Pricing | MOD-08 | 02.5 | Partially Specified | FR-112 | BR-069, BR-070 | AC-245, AC-246 | OQ-075, OQ-076 |
| F-08-07 | Price Lists | MOD-08 | 02.5 | Partially Specified | FR-113 | BR-070, BR-071 | AC-247, AC-248 | OQ-075 |
| F-08-08 | Currency | MOD-08 | 02.5 | Partially Specified | FR-114 | BR-071 | AC-249, AC-250 | OQ-076, OQ-091 |
| F-08-09 | Discount Rules | MOD-08 | 02.5 | Partially Specified | FR-115 | BR-073, BR-074 | AC-251, AC-252 | OQ-077, OQ-093 |
| F-08-10 | Tax Configuration | MOD-08 | 02.5 | Partially Specified | FR-116 | BR-075, BR-076 | AC-253, AC-254 | OQ-078 |
| F-08-11 | Active / Inactive Products | MOD-08 | 02.5 | Partially Specified | FR-117 | BR-066 | AC-255, AC-256 | — |
| F-08-12 | Product Sales Analytics | MOD-08 | 02.5 | Partially Specified | FR-118 | BR-092 | AC-257, AC-258 | OQ-086 |
| F-09-01 | Quotes List | MOD-09 | 02.5 | Specified | FR-119 | BR-080, BR-089 | AC-259, AC-260 | — |
| F-09-02 | Quote Builder | MOD-09 | 02.5 | Partially Specified | FR-120 | BR-080, BR-078 | AC-261, AC-262 | OQ-081, OQ-080 |
| F-09-03 | Quote Details | MOD-09 | 02.5 | Specified | FR-121 | BR-079, BR-089 | AC-263, AC-264 | — |
| F-09-04 | Product Line Items | MOD-09 | 02.5 | Partially Specified | FR-122 | BR-072, BR-079 | AC-265, AC-266 | OQ-081 |
| F-09-05 | Quantity & Unit Price | MOD-09 | 02.5 | Partially Specified | FR-123 | BR-072, BR-069 | AC-267, AC-268 | OQ-080, OQ-075, OQ-091, OQ-092 |
| F-09-06 | Discounts & Taxes | MOD-09 | 02.5 | Partially Specified | FR-124 | BR-073, BR-074, BR-075, BR-076 | AC-269, AC-270 | OQ-077, OQ-078, OQ-091, OQ-093 |
| F-09-07 | Automatic Totals | MOD-09 | 02.5 | Partially Specified | FR-125 | BR-076, BR-077, BR-078 | AC-271, AC-272 | OQ-079, OQ-091, OQ-093 |
| F-09-08 | Quote Status | MOD-09 | 02.5 | Partially Specified | FR-126 | BR-082, BR-083 | AC-273, AC-274 | OQ-082 |
| F-09-09 | Expiration Date | MOD-09 | 02.5 | Partially Specified | FR-127 | BR-083 | AC-275, AC-276 | OQ-082 |
| F-09-10 | Quote Version History | MOD-09 | 02.5 | Partially Specified | FR-128 | BR-081 | AC-277, AC-278 | OQ-082 |
| F-09-11 | PDF Generation | MOD-09 | 02.5 | Partially Specified | FR-129 | BR-079, BR-094 | AC-279, AC-280 | OQ-088 |
| F-09-12 | Convert Quote to Order | MOD-09 | 02.5 | Partially Specified | FR-130 | BR-079, BR-083, BR-084, BR-088 | AC-281, AC-282 | OQ-083, OQ-089 |
| F-10-01 | Orders List | MOD-10 | 02.5 | Specified | FR-131 | BR-085, BR-089 | AC-283, AC-284 | — |
| F-10-02 | Order Details | MOD-10 | 02.5 | Specified | FR-132 | BR-079, BR-085, BR-089 | AC-285, AC-286 | — |
| F-10-03 | Create from Quote | MOD-10 | 02.5 | Partially Specified | FR-133 | BR-084, BR-085, BR-088, BR-090 | AC-287, AC-288 | OQ-083, OQ-089 |
| F-10-04 | Order Line Items | MOD-10 | 02.5 | Partially Specified | FR-134 | BR-079, BR-087 | AC-289, AC-290 | OQ-084 |
| F-10-05 | Order Status | MOD-10 | 02.5 | Partially Specified | FR-135 | BR-086, BR-087 | AC-291, AC-292 | OQ-084 |
| F-10-06 | Order Number | MOD-10 | 02.5 | Partially Specified | FR-136 | BR-085 | AC-293, AC-294 | OQ-084, OQ-089 |
| F-10-07 | Order History | MOD-10 | 02.5 | Specified | FR-137 | BR-089 | AC-295, AC-296 | — |
| F-10-08 | Customer Association | MOD-10 | 02.5 | Partially Specified | FR-138 | BR-088, BR-079 | AC-297, AC-298 | OQ-081 |
| F-10-09 | Revenue Association | MOD-10 | 02.5 | Partially Specified | FR-139 | BR-092 | AC-299, AC-300 | OQ-086 |
| F-10-10 | Cancel Order | MOD-10 | 02.5 | Partially Specified | FR-140 | BR-086, BR-087, BR-090 | AC-301, AC-302 | OQ-085, OQ-089 |
| F-10-11 | Export Order | MOD-10 | 02.5 | Partially Specified | FR-141 | BR-094 | AC-303, AC-304 | OQ-088 |
| F-11-01 | Tasks List | MOD-11 | 02.6 | Specified | FR-142 | BR-095 | AC-315, AC-316 | — |
| F-11-02 | My Tasks | MOD-11 | 02.6 | Specified | FR-143 | BR-095 | AC-317, AC-318 | — |
| F-11-03 | Team Tasks | MOD-11 | 02.6 | Specified | FR-144 | BR-095 | AC-319, AC-320 | OQ-097 |
| F-11-04 | Task Board | MOD-11 | 02.6 | Partially Specified | FR-145 | BR-095 | AC-321, AC-322 | — |
| F-11-05 | Task Priority | MOD-11 | 02.6 | Specified | FR-146 | BR-095 | AC-323, AC-324 | — |
| F-11-06 | Due Date | MOD-11 | 02.6 | Specified | FR-147 | BR-095 | AC-325, AC-326 | OQ-096 |
| F-11-07 | Assignment | MOD-11 | 02.6 | Partially Specified | FR-148 | BR-095 | AC-327, AC-328 | OQ-097 |
| F-11-08 | Task Status | MOD-11 | 02.6 | Partially Specified | FR-149 | BR-095 | AC-329, AC-330 | OQ-097 |
| F-11-09 | Recurring Tasks | MOD-11 | 02.6 | Partially Specified | FR-150 | BR-096 | AC-331, AC-332 | OQ-095 |
| F-11-10 | Task Reminders | MOD-11 | 02.6 | Partially Specified | FR-151 | BR-096 | AC-333, AC-334 | OQ-098 |
| F-11-11 | Calls | MOD-11 | 02.6 | Specified | FR-152 | BR-098 | AC-335, AC-336 | — |
| F-11-12 | Meetings | MOD-11 | 02.6 | Partially Specified | FR-153 | BR-098 | AC-337, AC-338 | OQ-096 |
| F-11-13 | Activity Timeline | MOD-11 | 02.6 | Specified | FR-154 | BR-098 | AC-339, AC-340 | — |
| F-11-14 | Related CRM Records | MOD-11 | 02.6 | Specified | FR-155 | BR-098 | AC-341, AC-342 | — |
| F-12-01 | Gregorian Calendar | MOD-12 | 02.6 | Specified | FR-156 | BR-097 | AC-343, AC-344 | — |
| F-12-02 | Jalali Calendar | MOD-12 | 02.6 | Specified | FR-157 | BR-097 | AC-345, AC-346 | OQ-096 |
| F-12-03 | Month View | MOD-12 | 02.6 | Specified | FR-158 | BR-097 | AC-347, AC-348 | — |
| F-12-04 | Week View | MOD-12 | 02.6 | Specified | FR-159 | BR-097 | AC-349, AC-350 | — |
| F-12-05 | Day View | MOD-12 | 02.6 | Specified | FR-160 | BR-097 | AC-351, AC-352 | — |
| F-12-06 | Agenda View | MOD-12 | 02.6 | Specified | FR-161 | BR-097 | AC-353, AC-354 | — |
| F-12-07 | Create / Edit Events | MOD-12 | 02.6 | Partially Specified | FR-162 | BR-097, BR-098 | AC-355, AC-356 | OQ-096 |
| F-12-08 | Drag & Drop Events | MOD-12 | 02.6 | Partially Specified | FR-163 | BR-097 | AC-357, AC-358 | OQ-096 |
| F-12-09 | Event Resizing | MOD-12 | 02.6 | Partially Specified | FR-164 | BR-097, BR-096 | AC-359, AC-360 | OQ-095, OQ-096 |
| F-12-10 | Event Categories | MOD-12 | 02.6 | Specified | FR-165 | BR-098 | AC-361, AC-362 | OQ-098 |
| F-12-11 | Timezone Handling | MOD-12 | 02.6 | Partially Specified | FR-166 | BR-097 | AC-363, AC-364 | OQ-096 |
| F-12-12 | Task & Meeting Integration | MOD-12 | 02.6 | Partially Specified | FR-167 | BR-098, BR-095 | AC-365, AC-366 | OQ-098 |
| F-13-01 | Sales Reports | MOD-13 | 02.7 | Partially Specified | FR-181 | BR-099, BR-102 | AC-394, AC-395 | OQ-102 |
| F-13-02 | Revenue Analytics | MOD-13 | 02.7 | Partially Specified | FR-182 | BR-099, BR-102 | AC-396, AC-397 | OQ-099 |
| F-13-03 | Lead Conversion | MOD-13 | 02.7 | Partially Specified | FR-183 | BR-099, BR-102 | AC-398, AC-399 | OQ-099 |
| F-13-04 | Customer Analytics | MOD-13 | 02.7 | Partially Specified | FR-184 | BR-099, BR-102 | AC-400, AC-401 | OQ-099 |
| F-13-05 | Pipeline Analytics | MOD-13 | 02.7 | Partially Specified | FR-185 | BR-099, BR-102 | AC-402, AC-403 | OQ-099 |
| F-13-06 | Sales Forecast | MOD-13 | 02.7 | Partially Specified | FR-186 | BR-099, BR-102 | AC-404, AC-405 | OQ-099 |
| F-13-07 | Team Performance | MOD-13 | 02.7 | Partially Specified | FR-187 | BR-099, BR-102 | AC-406, AC-407 | OQ-099 |
| F-13-08 | Geographic Analytics | MOD-13 | 02.7 | Partially Specified | FR-188 | BR-099, BR-102 | AC-408, AC-409 | OQ-101 |
| F-13-09 | Report Filters | MOD-13 | 02.7 | Partially Specified | FR-189 | BR-099, BR-102 | AC-410, AC-411 | OQ-102 |
| F-13-10 | Period Comparison | MOD-13 | 02.7 | Partially Specified | FR-190 | BR-099, BR-102 | AC-412, AC-413 | OQ-099 |
| F-13-11 | Saved Reports | MOD-13 | 02.7 | Partially Specified | FR-191 | BR-099, BR-102 | AC-414, AC-415 | OQ-100 |
| F-13-12 | Report Export | MOD-13 | 02.7 | Partially Specified | FR-192 | BR-099, BR-102 | AC-416, AC-417 | OQ-102 |
| F-13-13 | Custom Report Builder | MOD-13 | 02.7 | Partially Specified | FR-193 | BR-099, BR-102 | AC-418, AC-419 | OQ-102 |
| F-14-01 | Users List | MOD-14 | 02.2 | Partially Specified | FR-010 | BR-002, BR-012, BR-018 | AC-019, AC-020 | OQ-001, OQ-008 |
| F-14-02 | User Details | MOD-14 | 02.2 | Partially Specified | FR-011 | BR-002, BR-012, BR-018 | AC-021, AC-022 | OQ-001, OQ-008 |
| F-14-03 | Create User | MOD-14 | 02.2 | Partially Specified | FR-012 | BR-001, BR-005, BR-006, BR-012 | AC-023, AC-024 | OQ-009, OQ-010, OQ-011 |
| F-14-04 | Invite User | MOD-14 | 02.2 | Partially Specified | FR-013 | BR-006, BR-007, BR-008, BR-012 | AC-025, AC-026 | OQ-012, OQ-017 |
| F-14-05 | Edit User | MOD-14 | 02.2 | Partially Specified | FR-014 | BR-012, BR-024 | AC-027, AC-028 | OQ-019 |
| F-14-06 | Activate / Deactivate | MOD-14 | 02.2 | Partially Specified | FR-015 | BR-005, BR-010, BR-013, BR-020, BR-024 | AC-029, AC-030 | OQ-009, OQ-010, OQ-011, OQ-018 |
| F-14-07 | Assign Roles | MOD-14 | 02.2 | Partially Specified | FR-016 | BR-004, BR-005, BR-019, BR-020 | AC-031, AC-032 | OQ-002, OQ-008, OQ-009, OQ-018 |
| F-14-08 | Assign Teams | MOD-14 | 02.2 | Partially Specified | FR-017 | BR-004, BR-014, BR-019, BR-020 | AC-033, AC-034 | OQ-003, OQ-004, OQ-005, OQ-018 |
| F-14-09 | User Activity | MOD-14 | 02.2 | Partially Specified | FR-018 | BR-002, BR-020 | AC-035, AC-036 | OQ-010 |
| F-14-10 | Session Revocation | MOD-14 | 02.2 | Partially Specified | FR-019 | BR-010, BR-012, BR-020 | AC-037, AC-038 | OQ-015, OQ-018 |
| F-14-11 | Invitation Management | MOD-14 | 02.2 | Partially Specified | FR-020 | BR-007, BR-008, BR-012 | AC-039, AC-040 | OQ-012, OQ-017 |
| F-15-01 | System Roles | MOD-15 | 02.2 | Partially Specified | FR-021 | BR-005, BR-017 | AC-041, AC-042 | OQ-001, OQ-009 |
| F-15-02 | Custom Roles | MOD-15 | 02.2 | Partially Specified | FR-022 | BR-004, BR-017, BR-019 | AC-043, AC-044 | OQ-001, OQ-002 |
| F-15-03 | Role Creation | MOD-15 | 02.2 | Partially Specified | FR-023 | BR-004, BR-017, BR-019 | AC-045, AC-046 | OQ-001, OQ-008 |
| F-15-04 | Role Editing | MOD-15 | 02.2 | Partially Specified | FR-024 | BR-004, BR-005, BR-017, BR-019, BR-024 | AC-047, AC-048 | OQ-001, OQ-008, OQ-009 |
| F-15-05 | Permission Matrix | MOD-15 | 02.2 | Partially Specified | FR-025 | BR-003, BR-019 | AC-049, AC-050 | OQ-001, OQ-007 |
| F-15-06 | Permission Groups | MOD-15 | 02.2 | Partially Specified | FR-026 | BR-003, BR-019 | AC-051, AC-052 | OQ-001, OQ-007 |
| F-15-07 | Data Scope | MOD-15 | 02.2 | Partially Specified | FR-027 | BR-003, BR-018, BR-019 | AC-053, AC-054 | OQ-006, OQ-007 |
| F-15-08 | Role Assignment | MOD-15 | 02.2 | Partially Specified | FR-028 | BR-004, BR-005, BR-019, BR-020, BR-024 | AC-055, AC-056 | OQ-002, OQ-008, OQ-009 |
| F-15-09 | Effective Permissions | MOD-15 | 02.2 | Partially Specified | FR-029 | BR-003, BR-018, BR-019 | AC-057, AC-058 | OQ-002, OQ-007, OQ-018 |
| F-15-10 | Protected System Roles | MOD-15 | 02.2 | Specified | FR-030 | BR-005, BR-017 | AC-059, AC-060 | OQ-001, OQ-009 |
| F-15-11 | Permission Change Audit | MOD-15 | 02.2 | Partially Specified | FR-031 | BR-020 | AC-061, AC-062 | OQ-019 |
| F-16-01 | Teams List | MOD-16 | 02.2 | Partially Specified | FR-032 | BR-002, BR-018 | AC-063, AC-064 | OQ-003, OQ-005 |
| F-16-02 | Team Details | MOD-16 | 02.2 | Partially Specified | FR-033 | BR-002, BR-018 | AC-065, AC-066 | OQ-005 |
| F-16-03 | Create / Edit Team | MOD-16 | 02.2 | Partially Specified | FR-034 | BR-012, BR-024 | AC-067, AC-068 | OQ-003, OQ-019 |
| F-16-04 | Team Manager | MOD-16 | 02.2 | Specified | FR-035 | BR-015, BR-024 | AC-069, AC-070 | OQ-005 |
| F-16-05 | Team Members | MOD-16 | 02.2 | Partially Specified | FR-036 | BR-014, BR-015, BR-019, BR-020, BR-024 | AC-071, AC-072 | OQ-003, OQ-004, OQ-005, OQ-018 |
| F-16-06 | Team Assignment | MOD-16 | 02.2 | Partially Specified | FR-037 | BR-014, BR-016, BR-013, BR-020 | AC-073, AC-074 | OQ-003, OQ-006, OQ-010 |
| F-16-07 | Team Performance | MOD-16 | 02.2 | Partially Specified | FR-038 | BR-002, BR-003, BR-018 | AC-075, AC-076 | OQ-005, OQ-006 |
| F-16-08 | Team Data Scope | MOD-16 | 02.2 | Partially Specified | FR-039 | BR-003, BR-014, BR-016, BR-018, BR-019 | AC-077, AC-078 | OQ-003, OQ-006, OQ-007, OQ-018 |
| F-17-01 | Notification Center | MOD-17 | 02.8 | Partially Specified | FR-194 | BR-103, BR-104 | AC-421, AC-422 | OQ-105 |
| F-17-02 | Real-time Notifications | MOD-17 | 02.8 | Partially Specified | FR-195 | BR-103, BR-104 | AC-423, AC-424 | OQ-105 |
| F-17-03 | Unread Counter | MOD-17 | 02.8 | Specified | FR-196 | BR-104, BR-103 | AC-425, AC-426 | OQ-105 |
| F-17-04 | Mark as Read | MOD-17 | 02.8 | Specified | FR-197 | BR-104, BR-103 | AC-427, AC-428 | — |
| F-17-05 | Mark All as Read | MOD-17 | 02.8 | Partially Specified | FR-198 | BR-104, BR-103 | AC-429, AC-430 | OQ-105 |
| F-17-06 | Notification Filters | MOD-17 | 02.8 | Specified | FR-199 | BR-104, BR-103 | AC-431, AC-432 | — |
| F-17-07 | Notification Preferences | MOD-17 | 02.8 | Partially Specified | FR-200 | BR-103, BR-104 | AC-433, AC-434 | OQ-103 |
| F-17-08 | Related Record Navigation | MOD-17 | 02.8 | Specified | FR-201 | BR-103, BR-104 | AC-435, AC-436 | OQ-103 |
| F-17-09 | Connection Recovery | MOD-17 | 02.8 | Partially Specified | FR-202 | BR-103, BR-104 | AC-437, AC-438 | OQ-105 |
| F-18-01 | Audit Log Table | MOD-18 | 02.8 | Partially Specified | FR-203 | BR-105, BR-106 | AC-439, AC-440 | OQ-106 |
| F-18-02 | Actor Information | MOD-18 | 02.8 | Specified | FR-204 | BR-105, BR-106 | AC-441, AC-442 | — |
| F-18-03 | Action Type | MOD-18 | 02.8 | Specified | FR-205 | BR-105, BR-106 | AC-443, AC-444 | — |
| F-18-04 | Entity Information | MOD-18 | 02.8 | Specified | FR-206 | BR-105, BR-106 | AC-445, AC-446 | — |
| F-18-05 | Change Details | MOD-18 | 02.8 | Partially Specified | FR-207 | BR-105, BR-106 | AC-447, AC-448 | OQ-106 |
| F-18-06 | Before / After Values | MOD-18 | 02.8 | Specified | FR-208 | BR-105, BR-106 | AC-449, AC-450 | — |
| F-18-07 | Timestamp | MOD-18 | 02.8 | Specified | FR-209 | BR-105, BR-106 | AC-451, AC-452 | OQ-106 |
| F-18-08 | Security Events | MOD-18 | 02.8 | Partially Specified | FR-210 | BR-105, BR-106 | AC-453, AC-454 | OQ-106 |
| F-18-09 | Advanced Filters | MOD-18 | 02.8 | Partially Specified | FR-211 | BR-105, BR-106 | AC-455, AC-456 | OQ-106 |
| F-18-10 | Audit Export | MOD-18 | 02.8 | Partially Specified | FR-212 | BR-105, BR-106 | AC-457, AC-458 | OQ-104, OQ-106 |
| F-18-11 | Read-only Audit Records | MOD-18 | 02.8 | Specified | FR-213 | BR-105, BR-106 | AC-459, AC-460 | — |
| F-19-01 | Organization Settings | MOD-19 | 02.9 | Partially Specified | FR-214 | BR-107, BR-108 | AC-462, AC-463 | OQ-107 |
| F-19-02 | General Settings | MOD-19 | 02.9 | Partially Specified | FR-215 | BR-107, BR-108 | AC-464, AC-465 | OQ-107 |
| F-19-03 | Appearance | MOD-19 | 02.9 | Specified | FR-216 | BR-107, BR-108 | AC-466, AC-467 | — |
| F-19-04 | Language | MOD-19 | 02.9 | Specified | FR-217 | BR-107, BR-108 | AC-468, AC-469 | — |
| F-19-05 | Regional Settings | MOD-19 | 02.9 | Partially Specified | FR-218 | BR-107, BR-108 | AC-470, AC-471 | OQ-107 |
| F-19-06 | Currency Settings | MOD-19 | 02.9 | Partially Specified | FR-219 | BR-107, BR-108 | AC-472, AC-473 | OQ-107 |
| F-19-07 | Timezone | MOD-19 | 02.9 | Partially Specified | FR-220 | BR-107, BR-108 | AC-474, AC-475 | OQ-107 |
| F-19-08 | Pipeline Configuration | MOD-19 | 02.9 | Partially Specified | FR-221 | BR-107, BR-108 | AC-476, AC-477 | OQ-107 |
| F-19-09 | Custom Fields | MOD-19 | 02.9 | Partially Specified | FR-222 | BR-108 | AC-478, AC-479 | OQ-108 |
| F-19-10 | Tags Management | MOD-19 | 02.9 | Partially Specified | FR-223 | BR-108 | AC-480, AC-481 | OQ-108 |
| F-19-11 | Notification Settings | MOD-19 | 02.9 | Partially Specified | FR-224 | BR-107 | AC-482, AC-483 | OQ-107 |
| F-19-12 | Security Settings | MOD-19 | 02.9 | Partially Specified | FR-225 | BR-107 | AC-484, AC-485 | OQ-107 |
| F-20-01 | Personal Information | MOD-20 | 02.9 | Specified | FR-226 | BR-107 | AC-486, AC-487 | — |
| F-20-02 | Avatar | MOD-20 | 02.9 | Partially Specified | FR-227 | BR-107 | AC-488, AC-489 | OQ-112 |
| F-20-03 | Change Password | MOD-20 | 02.9 | Specified | FR-228 | BR-107 | AC-490, AC-491 | — |
| F-20-04 | Language Preference | MOD-20 | 02.9 | Specified | FR-229 | BR-107 | AC-492, AC-493 | — |
| F-20-05 | Theme Preference | MOD-20 | 02.9 | Specified | FR-230 | BR-107 | AC-494, AC-495 | — |
| F-20-06 | Timezone Preference | MOD-20 | 02.9 | Specified | FR-231 | BR-107 | AC-496, AC-497 | — |
| F-20-07 | Dashboard Preferences | MOD-20 | 02.9 | Partially Specified | FR-232 | BR-107 | AC-498, AC-499 | OQ-107 |
| F-20-08 | Active Sessions | MOD-20 | 02.9 | Partially Specified | FR-233 | BR-107 | AC-500, AC-501 | — |
| F-20-09 | Notification Preferences | MOD-20 | 02.9 | Partially Specified | FR-234 | BR-107 | AC-502, AC-503 | OQ-107 |
| F-21-01 | Global Search | MOD-21 | 02.9 | Partially Specified | FR-235 | BR-109, BR-107 | AC-504, AC-505 | OQ-109 |
| F-21-02 | Command Palette | MOD-21 | 02.9 | Partially Specified | FR-236 | BR-109, BR-107 | AC-506, AC-507 | OQ-109 |
| F-21-03 | Keyboard Shortcuts | MOD-21 | 02.9 | Partially Specified | FR-237 | BR-109, BR-107 | AC-508, AC-509 | OQ-109 |
| F-21-04 | Favorites | MOD-21 | 02.9 | Partially Specified | FR-238 | BR-109, BR-107 | AC-510, AC-511 | OQ-109 |
| F-21-05 | Recently Viewed | MOD-21 | 02.9 | Partially Specified | FR-239 | BR-109, BR-107 | AC-512, AC-513 | OQ-109 |
| F-21-06 | Breadcrumbs | MOD-21 | 02.9 | Specified | FR-240 | BR-109, BR-107 | AC-514, AC-515 | — |
| F-21-07 | Quick Create | MOD-21 | 02.9 | Partially Specified | FR-241 | BR-109, BR-107 | AC-516, AC-517 | OQ-109 |
| F-21-08 | Global Filters | MOD-21 | 02.9 | Partially Specified | FR-242 | BR-109, BR-107 | AC-518, AC-519 | OQ-107 |
| F-21-09 | Contextual Actions | MOD-21 | 02.9 | Partially Specified | FR-243 | BR-109, BR-107 | AC-520, AC-521 | OQ-109 |
| F-22-01 | CSV Import | MOD-22 | 02.9 | Partially Specified | FR-244 | BR-110 | AC-522, AC-523 | OQ-110, OQ-112 |
| F-22-02 | Excel Import | MOD-22 | 02.9 | Partially Specified | FR-245 | BR-110 | AC-524, AC-525 | OQ-110, OQ-112 |
| F-22-03 | Column Mapping | MOD-22 | 02.9 | Partially Specified | FR-246 | BR-110 | AC-526, AC-527 | OQ-110 |
| F-22-04 | Data Validation | MOD-22 | 02.9 | Partially Specified | FR-247 | BR-110 | AC-528, AC-529 | OQ-110 |
| F-22-05 | Import Preview | MOD-22 | 02.9 | Partially Specified | FR-248 | BR-110 | AC-530, AC-531 | OQ-110 |
| F-22-06 | Duplicate Handling | MOD-22 | 02.9 | Partially Specified | FR-249 | BR-110 | AC-532, AC-533 | OQ-110 |
| F-22-07 | Import Error Report | MOD-22 | 02.9 | Partially Specified | FR-250 | BR-110 | AC-534, AC-535 | OQ-110 |
| F-22-08 | CSV Export | MOD-22 | 02.9 | Partially Specified | FR-251 | BR-110 | AC-536, AC-537 | OQ-111 |
| F-22-09 | Excel Export | MOD-22 | 02.9 | Partially Specified | FR-252 | BR-110 | AC-538, AC-539 | OQ-111 |
| F-22-10 | PDF Export | MOD-22 | 02.9 | Partially Specified | FR-253 | BR-110 | AC-540, AC-541 | OQ-111 |
| F-22-11 | Permission-aware Export | MOD-22 | 02.9 | Partially Specified | FR-254 | BR-110 | AC-542, AC-543 | OQ-111 |
| F-22-12 | Import History | MOD-22 | 02.9 | Partially Specified | FR-255 | BR-110 | AC-544, AC-545 | OQ-110 |
