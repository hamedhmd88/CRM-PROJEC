# Feedback coverage matrix

Status · Shared feedback policy is approved under PD-022 and STD-021. Customer policies follow PD-023 and PD-024. Sales policies follow PD-025. Feature scenarios remain proposed. This register covers Phase 02.2 through Phase 02.4. Add rows for future features in their owning subphases. Scenarios describe observable feedback, not component designs.

## Shared requirements

Use localized English and Persian messages with RTL/LTR support. Preserve canonical identifiers and email addresses, isolate bidirectional values and support locale-aware dates and time zones. Never reveal passwords, credentials, tokens, hidden records or account existence through public feedback.

Use inline validation for field errors. Persistent feedback is required for blocking failures or uncertain outcomes. A toast MAY acknowledge a confirmed user-initiated change when the Design System permits it. Ordinary list retrieval, filtering, sorting and background refresh MUST NOT generate success toasts. Toasts must use shared semantic severity, placement, timing, dismissal and announcement rules. Critical recovery instructions must remain available after a toast disappears. Final components and tokens remain with the Design System.

Provide accessible names, keyboard operation, predictable focus and screen reader announcements. Avoid color-only meaning and disruptive repeated announcements. Respect reduced motion and light, dark and system themes. Preserve safe input after recoverable errors and prevent duplicate submissions. WCAG 2.2 AA is a target, with conformance unverified.

Audit events and persistent in-app notifications are separate from transient feedback. Apply authorized recipients and redaction. Detailed audit and notification behavior remains owned by Phase 02.8. Shared rules are in [organization and access](organization-and-access.md). See approved OQ-020 for uncertain outcomes.

## Scenarios

Each row inherits the localization and accessibility requirements above. References identify the owning feature requirement and its acceptance criteria. Status is Proposed throughout.

| Feature | Scenario | Channel | Trigger | Expected feedback | Recovery | References |
| --- | --- | --- | --- | --- | --- | --- |
| F-01-01 | Sign in | Inline + status | Credentials submitted | Safe failure or establish session | Correct input or retry safely | FR-001, AC-001, AC-002 |
| F-01-02 | Accept invitation | Persistent + inline | Credential submitted | Activate eligible account or explain safe invalid state | Request a fresh invitation | FR-002, AC-003, AC-004 |
| F-01-03 | Request or complete reset | Inline + status | Recovery submitted | Generic request response or safe completion | Request fresh recovery if invalid | FR-003, AC-005, AC-006 |
| F-01-04 | Change password | Inline + status | Change submitted | Confirm change or show safe validation | Correct input and retry | FR-004, AC-007, AC-008 |
| F-01-05 | Manage sessions | Status + inline | Session selected for revocation | Show current validity and revocation outcome | Refresh session list before retry | FR-005, AC-009, AC-010 |
| F-01-06 | Remember sign-in | Inline | Persistence selected | Explain bounded persistence | Change selection | FR-006, AC-011, AC-012 |
| F-01-07 | Attempt restriction | Persistent | Attempt restriction applies | Show safe temporary restriction | Wait or use approved recovery | FR-007, AC-013, AC-014 |
| F-01-08 | Protected access | Persistent | Session unavailable | Require authentication safely | Sign in and return only to safe destination | FR-008, AC-015, AC-016 |
| F-01-09 | Access denied | Persistent | Protected action denied | Explain insufficient access without data disclosure | Return to permitted area | FR-009, AC-017, AC-018 |
| F-14-01 | Browse users | Inline | List query changes | Show permitted results or empty state | Adjust filters or retry | FR-010, AC-019, AC-020 |
| F-14-02 | Inspect user | Inline | Details requested | Show permitted details or unavailable state | Return to list or retry | FR-011, AC-021, AC-022 |
| F-14-03 | Create user | Inline + toast | Creation submitted | Confirm creation or show safe field errors | Correct fields or recheck outcome | FR-012, AC-023, AC-024 |
| F-14-04 | Invite user | Inline + toast | Invitation submitted | Confirm eligible invitation or safe conflict | Review recipient and invitation status | FR-013, AC-025, AC-026 |
| F-14-05 | Edit user | Inline + toast | Changes submitted | Confirm update or identify conflicts | Reload latest values before retry | FR-014, AC-027, AC-028 |
| F-14-06 | Change account status | Confirmation + status | Status change requested | Confirm outcome and session effects | Refresh status before retry | FR-015, AC-029, AC-030 |
| F-14-07 | Assign roles | Confirmation + status | Assignment submitted | Show resulting eligible roles or guard failure | Review effective access | FR-016, AC-031, AC-032 |
| F-14-08 | Assign teams | Inline + status | Membership submitted | Show eligible memberships or conflict | Refresh memberships | FR-017, AC-033, AC-034 |
| F-14-09 | Inspect activity | Inline | History requested | Show authorized history or empty state | Adjust filters or retry | FR-018, AC-035, AC-036 |
| F-14-10 | Revoke sessions | Confirmation + status | Revocation requested | Confirm revocation or uncertain outcome | Refresh session state | FR-019, AC-037, AC-038 |
| F-14-11 | Manage invitations | Inline + status | Resend or revoke requested | Show current invitation state | Refresh before retry | FR-020, AC-039, AC-040 |
| F-15-01 | Inspect system roles | Inline | Role list requested | Show protected role indicators | Retry retrieval | FR-021, AC-041, AC-042 |
| F-15-02 | Inspect custom roles | Inline | Custom role list requested | Show eligible roles or empty state | Retry retrieval | FR-022, AC-043, AC-044 |
| F-15-03 | Create role | Inline + toast | Role submitted | Confirm creation or show validation | Correct name or recheck outcome | FR-023, AC-045, AC-046 |
| F-15-04 | Edit role | Confirmation + status | Role changes submitted | Show impact or protected-role rejection | Refresh grants before retry | FR-024, AC-047, AC-048 |
| F-15-05 | Inspect permission matrix | Inline | Matrix requested | Show eligible permissions and scope | Retry retrieval | FR-025, AC-049, AC-050 |
| F-15-06 | Inspect permission groups | Inline | Group expanded | Show grouped permissions | Retry retrieval | FR-026, AC-051, AC-052 |
| F-15-07 | Configure data scope | Confirmation + status | Scope change submitted | Show resulting scope or rejection | Review current grants | FR-027, AC-053, AC-054 |
| F-15-08 | Assign role | Confirmation + status | Role assignment submitted | Show authorized assignment outcome | Refresh effective access | FR-028, AC-055, AC-056 |
| F-15-09 | Inspect effective permissions | Inline | Effective access requested | Show eligible grants and scopes | Refresh current access | FR-029, AC-057, AC-058 |
| F-15-10 | Protect system role | Persistent | Protected change attempted | Explain restriction safely | Choose eligible custom role | FR-030, AC-059, AC-060 |
| F-15-11 | Inspect permission audit | Inline | Audit query submitted | Show authorized history or empty state | Adjust query or retry | FR-031, AC-061, AC-062 |
| F-16-01 | Browse teams | Inline | Team query changes | Show eligible results or empty state | Adjust filters or retry | FR-032, AC-063, AC-064 |
| F-16-02 | Inspect team | Inline | Team details requested | Show permitted details | Return to list or retry | FR-033, AC-065, AC-066 |
| F-16-03 | Create or edit team | Inline + toast | Team changes submitted | Confirm update or show validation | Correct fields or refresh | FR-034, AC-067, AC-068 |
| F-16-04 | Assign manager | Confirmation + status | Manager change submitted | Show eligible manager or rejection | Review membership and retry | FR-035, AC-069, AC-070 |
| F-16-05 | Manage members | Inline + status | Membership change submitted | Show current membership or conflict | Refresh membership | FR-036, AC-071, AC-072 |
| F-16-06 | Assign team work | Confirmation + status | Assignment requested | Show permitted assignment outcome | Recheck source and destination | FR-037, AC-073, AC-074 |
| F-16-07 | Inspect team performance | Inline | Performance requested | Show authorized aggregate or empty state | Adjust filters or retry | FR-038, AC-075, AC-076 |
| F-16-08 | Inspect team scope | Inline + status | Scope queried or changed | Show eligible scope or rejection | Refresh current grants | FR-039, AC-077, AC-078 |
| F-01-01 | Invalid credentials | Inline | Credentials rejected | Generic failure without account disclosure | Correct credentials or request recovery | FR-001, AC-001, AC-002 |
| F-01-01 | Login throttled | Persistent | Attempt limit applies | Safe temporary restriction | Wait for permitted recovery | FR-001, AC-001, AC-002 |
| F-01-01 | Logout interrupted | Persistent | Network fails during logout | Mark server outcome uncertain | Recheck session and retry safely | FR-001, AC-001, AC-002 |
| F-01-02 | Invitation expired | Persistent | Expired credential submitted | Reject without revealing recipient details | Request a new invitation | FR-002, AC-003, AC-004 |
| F-01-02 | Invitation revoked | Persistent | Revoked credential submitted | Reject safely | Contact administrator | FR-002, AC-003, AC-004 |
| F-01-02 | Invitation already used | Persistent | Used credential submitted | Reject replay | Sign in or request help | FR-002, AC-003, AC-004 |
| F-01-02 | Invitation acceptance conflict | Persistent | Concurrent acceptance or invalid assignment | Prevent duplicate activation | Refresh status or contact administrator | FR-002, AC-003, AC-004 |
| F-01-03 | Unknown recovery address | Inline | Recovery requested | Same public response for all addresses | Use approved recovery channel | FR-003, AC-005, AC-006 |
| F-01-03 | Invalid reset credential | Persistent | Expired or used credential submitted | Reject without exposing token | Request a fresh reset | FR-003, AC-005, AC-006 |
| F-01-03 | Reset interrupted | Persistent | Connection lost after submission | Show uncertain completion | Try sign-in or request fresh recovery | FR-003, AC-005, AC-006 |
| F-01-04 | Password change rejected | Inline | Current password or confirmation invalid | Show safe validation | Correct inputs | FR-004, AC-007, AC-008 |
| F-01-04 | Password changed | Status | Change completed | Confirm and explain session effects | Sign in again if required | FR-004, AC-007, AC-008 |
| F-01-05 | Session expired | Persistent | Protected action attempted | Require sign-in | Preserve safe input where possible | FR-005, AC-009, AC-010 |
| F-01-05 | Session revoked | Persistent | Revoked session used | Deny access safely | Sign in if eligible | FR-005, AC-009, AC-010 |
| F-01-07 | Attempt restriction cleared | Status | Restriction no longer applies | Allow eligible attempt | Retry sign-in | FR-007, AC-013, AC-014 |
| F-01-08 | Unsafe return destination | Persistent | Return destination rejected | Use safe permitted destination | Continue to permitted area | FR-008, AC-015, AC-016 |
| F-01-09 | Permission changed | Persistent | Grant removed during action | Deny mutation and refresh access | Review available actions | FR-009, AC-017, AC-018 |
| F-14-03 | Duplicate account | Inline | Existing account conflict | Reject duplicate creation safely | Review existing authorized records | FR-012, AC-023, AC-024 |
| F-14-04 | Duplicate invitation | Inline | Pending invitation exists | Show eligible conflict to administrator | Review or manage invitation | FR-013, AC-025, AC-026 |
| F-14-06 | Last administrator safeguard | Persistent | Change would remove recovery authority | Reject change | Review eligible recovery administrators | FR-015, AC-029, AC-030 |
| F-14-06 | Concurrent status change | Persistent | Account changed before submission | Reject stale change | Reload current status | FR-015, AC-029, AC-030 |
| F-14-07 | Privilege escalation attempt | Persistent | Grant exceeds delegation | Reject without granting access | Review delegable roles | FR-016, AC-031, AC-032 |
| F-14-10 | Revocation uncertain | Persistent | Connectivity lost | Show unknown outcome | Refresh session list before retry | FR-019, AC-037, AC-038 |
| F-14-11 | Invitation resend | Status | Eligible invitation resent | Show replacement state | Check current invitation | FR-020, AC-039, AC-040 |
| F-14-11 | Invitation revoked | Status | Revocation completed | Show revoked state | Create new invitation if needed | FR-020, AC-039, AC-040 |
| F-15-04 | Concurrent role edit | Persistent | Role grants changed elsewhere | Reject stale update | Review latest grants | FR-024, AC-047, AC-048 |
| F-15-04 | Protected role edit | Persistent | Protected role changed | Reject modification | Create eligible custom role | FR-024, AC-047, AC-048 |
| F-15-07 | Scope conflict | Persistent | Requested scope exceeds delegation | Reject scope change | Review eligible scope | FR-027, AC-053, AC-054 |
| F-15-08 | Role removal | Confirmation + status | Assignment removed | Show updated effective access | Refresh grants | FR-028, AC-055, AC-056 |
| F-16-05 | Inactive member | Inline | Inactive user selected | Reject membership | Select eligible user | FR-036, AC-071, AC-072 |
| F-16-05 | Duplicate member | Inline | Existing membership selected | Avoid duplicate membership | Refresh members | FR-036, AC-071, AC-072 |
| F-16-04 | Manager ineligible | Inline | Manager lacks required eligibility | Reject assignment | Select eligible manager | FR-035, AC-069, AC-070 |
| F-16-03 | Archive blocked | Persistent | Outstanding dependencies detected | Show authorized dependency summary | Resolve dependencies before retry | FR-034, AC-067, AC-068 |
| F-16-03 | Restore conflict | Persistent | Restoration conflicts with current state | Reject unsafe restoration | Review current team state | FR-034, AC-067, AC-068 |
| F-16-06 | Destination archived | Persistent | Transfer destination archived | Reject transfer | Select eligible destination | FR-037, AC-073, AC-074 |
| F-16-08 | Scope changed during operation | Persistent | Membership revoked before completion | Prevent unauthorized outcome | Refresh scope | FR-039, AC-077, AC-078 |

## Inapplicable channels

| Features | Classification | Rationale |
| --- | --- | --- |
| F-01-06, F-14-01, F-14-02, F-14-09, F-15-01, F-15-02, F-15-05, F-15-06, F-15-09, F-15-11, F-16-01, F-16-02, F-16-07 | Success toast · Not Applicable for passive inspection and inline-only feedback | These scenarios do not establish a completed mutation requiring a transient acknowledgement. |
| F-01-01, F-01-03, F-01-07, F-01-08, F-01-09 | Public account-specific error · Not Applicable | Disclosure would enable account enumeration or expose protected state. |
| All covered features | Persistent notification for every toast · Not Applicable | Notification eligibility is governed separately by the future notification specification. |

Shared feedback requirements are FR-040 and FR-041 with AC-085 and AC-086.

## Customer Management scenarios

All rows inherit English/Persian, RTL/LTR, accessibility and STD-021 requirements. Pending work uses progress or a loading state. Validation remains inline. Denial and critical recovery use persistent guidance. Confirm high-impact changes under OQ-019. Uncertain results require reconciliation under OQ-020. No notification is implied by a toast. Sensitive information and hidden counts remain redacted.

| Feature | Scenario | Channel | Trigger | Expected feedback | Recovery | References |
| --- | --- | --- | --- | --- | --- | --- |
| F-03-01 | Contacts List interaction | Inline + loading | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-042, AC-087, AC-088 |
| F-03-02 | Contact Details interaction | Inline + loading | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-043, AC-089, AC-090 |
| F-03-03 | Create / Edit / Delete interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-044, AC-091, AC-092 |
| F-03-04 | Archive / Restore interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-045, AC-093, AC-094 |
| F-03-05 | Contact Avatar interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-046, AC-095, AC-096 |
| F-03-06 | Company Association interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-047, AC-097, AC-098 |
| F-03-07 | Contact Owner interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-048, AC-099, AC-100 |
| F-03-08 | Tags & Segments interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-049, AC-101, AC-102 |
| F-03-09 | Notes & Attachments interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-050, AC-103, AC-104 |
| F-03-10 | Activity Timeline interaction | Inline + loading | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-051, AC-105, AC-106 |
| F-03-11 | Related Deals interaction | Inline + loading | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-052, AC-107, AC-108 |
| F-03-12 | Duplicate Detection interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-053, AC-109, AC-110 |
| F-03-13 | Bulk Actions interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-054, AC-111, AC-112 |
| F-03-14 | Import / Export interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-055, AC-113, AC-114 |
| F-04-01 | Companies List interaction | Inline + loading | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-056, AC-115, AC-116 |
| F-04-02 | Company Details interaction | Inline + loading | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-057, AC-117, AC-118 |
| F-04-03 | Create / Edit / Delete interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-058, AC-119, AC-120 |
| F-04-04 | Industry Classification interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-059, AC-121, AC-122 |
| F-04-05 | Company Size interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-060, AC-123, AC-124 |
| F-04-06 | Geographic Location interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-061, AC-125, AC-126 |
| F-04-07 | Related Contacts interaction | Inline + loading | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-062, AC-127, AC-128 |
| F-04-08 | Related Deals interaction | Inline + loading | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-063, AC-129, AC-130 |
| F-04-09 | Revenue Overview interaction | Inline + loading | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-064, AC-131, AC-132 |
| F-04-10 | Company Timeline interaction | Inline + loading | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-065, AC-133, AC-134 |
| F-04-11 | Company Owner interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-066, AC-135, AC-136 |
| F-04-12 | Bulk Actions interaction | Inline + status | Action requested | Show permitted result or safe guarded outcome | Use current eligible state before retry | FR-067, AC-137, AC-138 |
| F-03-01 | list loading | Loading indicator | list loading requested | Scoped results pending | Wait or cancel where supported; show safe empty or error after response | FR-042, AC-087, AC-088 |
| F-03-02 | detail unavailable | Persistent state | detail unavailable requested | No permitted details | Return to list | FR-043, AC-089, AC-090 |
| F-03-03 | created | Toast | created requested | Contact created after confirmation | Open permitted record | FR-044, AC-091, AC-092 |
| F-03-03 | creation failed | Form error | creation failed requested | No creation confirmed | Correct fields or check uncertain outcome | FR-044, AC-091, AC-092 |
| F-03-03 | updated | Toast | updated requested | Contact updated | Review current values | FR-044, AC-091, AC-092 |
| F-03-03 | update failed | Inline validation | update failed requested | Preserve valid input | Correct fields or reload conflicting version | FR-044, AC-091, AC-092 |
| F-03-04 | archived | Toast | archived requested | Contact archived | Restore if authorized | FR-045, AC-093, AC-094 |
| F-03-04 | restored | Toast | restored requested | Contact active | Review current relationships | FR-045, AC-093, AC-094 |
| F-03-03 | delete blocked | Alert | delete blocked requested | Deletion remains disabled until retention and dependency policies permit it | Use archive when eligible | FR-044, AC-091, AC-092 |
| F-03-03 | Deletion unavailable | Persistent status | Deletion requested | Permanent deletion remains disabled pending retention and dependency policy | Use archive where eligible | FR-044, AC-091, AC-092 |
| F-03-05 | avatar uploaded | Progress + status | avatar uploaded requested | Validated avatar replaced | Review new image | FR-046, AC-095, AC-096 |
| F-03-05 | avatar upload failed | Inline error | avatar upload failed requested | Prior avatar retained | Retry validated image | FR-046, AC-095, AC-096 |
| F-03-05 | avatar removed | Toast | avatar removed requested | Default fallback displayed | Upload if desired | FR-046, AC-095, AC-096 |
| F-03-06 | association changed | Toast | association changed requested | One current primary link is confirmed and prior links remain historical | Review history | FR-047, AC-097, AC-098 |
| F-03-06 | association rejected | Inline error | association rejected requested | Destination unavailable | Choose eligible company | FR-047, AC-097, AC-098 |
| F-03-07 | owner transferred | Confirmation + status | owner transferred requested | Owner updated with history | Refresh effective access | FR-048, AC-099, AC-100 |
| F-03-07 | assignment changed | Inline + status | assignment changed requested | Eligible assignee updated | Review current assignments | FR-048, AC-099, AC-100 |
| F-03-08 | tag added | Inline status | tag added requested | Tag association recorded | Refresh tags | FR-049, AC-101, AC-102 |
| F-03-08 | tag removed | Inline status | tag removed requested | Association removed | Review current tags | FR-049, AC-101, AC-102 |
| F-03-08 | segment membership changed | Inline status | segment membership changed requested | Authorized manual static membership updated | Refresh eligible membership | FR-049, AC-101, AC-102 |
| F-03-09 | note created | Toast | note created requested | Attributed note saved | View permitted note | FR-050, AC-103, AC-104 |
| F-03-09 | note updated | Inline status | note updated requested | Authorized edit saved | Reload if conflict | FR-050, AC-103, AC-104 |
| F-03-09 | note removed | Confirmation + status | note removed requested | Authorized removal recorded | Review remaining notes | FR-050, AC-103, AC-104 |
| F-03-09 | attachment uploaded | Progress + status | attachment uploaded requested | Validated file associated | Open if authorized | FR-050, AC-103, AC-104 |
| F-03-09 | attachment upload failed | Inline error | attachment upload failed requested | No unvalidated file exposed | Retry safely | FR-050, AC-103, AC-104 |
| F-03-09 | attachment removed | Confirmation + status | attachment removed requested | Eligible attachment removed | Review remaining files | FR-050, AC-103, AC-104 |
| F-03-09 | download failed | Alert | download failed requested | File unavailable without metadata leakage | Recheck access | FR-050, AC-103, AC-104 |
| F-03-12 | duplicate detected | Alert | duplicate detected requested | Show only authorized candidates and require explicit override authority | Review eligible candidates | FR-053, AC-109, AC-110 |
| F-03-12 | possible duplicate | Inline warning | possible duplicate requested | Possible match without hidden details | Review or use permitted override | FR-053, AC-109, AC-110 |
| F-03-12 | override denied | Persistent alert | override denied requested | No duplicate override applied | Seek authorized review | FR-053, AC-109, AC-110 |
| F-03-13 | bulk completed | Status | bulk completed requested | All eligible selected actions confirmed | Review summary | FR-054, AC-111, AC-112 |
| F-03-13 | bulk partial | Persistent summary | bulk partial requested | Confirmed and rejected counts within scope | Retry only reconciled outstanding records | FR-054, AC-111, AC-112 |
| F-03-13 | bulk failed | Persistent alert | bulk failed requested | Confirmed failure and safe next steps | Recheck eligibility | FR-054, AC-111, AC-112 |
| F-03-14 | import validation failed | Inline + summary | import validation failed requested | Row errors and mapping issues shown safely | Correct preview | FR-055, AC-113, AC-114 |
| F-03-14 | import completed | Progress + status | import completed requested | Confirmed rows reported | Review authorized history | FR-055, AC-113, AC-114 |
| F-03-14 | import partial | Persistent summary | import partial requested | Completed and rejected rows distinguished; no silent overwrite | Correct outstanding rows only | FR-055, AC-113, AC-114 |
| F-03-14 | export prepared | Status | export prepared requested | Authorized export ready | Download while authorized | FR-055, AC-113, AC-114 |
| F-03-14 | export failed | Persistent alert | export failed requested | No unauthorized data or fields are exported | Recheck scope and retry | FR-055, AC-113, AC-114 |
| F-04-03 | company created | Toast | company created requested | Company created | Open permitted record | FR-058, AC-119, AC-120 |
| F-04-03 | company updated | Toast | company updated requested | Company updated | Review current values | FR-058, AC-119, AC-120 |
| F-04-03 | company archived | Toast | company archived requested | Company archived | Review dependencies | FR-058, AC-119, AC-120 |
| F-04-03 | company restored | Toast | company restored requested | Company active | Review current links | FR-058, AC-119, AC-120 |
| F-04-03 | Deletion unavailable | Persistent status | Deletion requested | Permanent deletion remains disabled pending retention and dependency policy | Use archive where eligible | FR-058, AC-119, AC-120 |
| F-04-03 | company deletion blocked | Alert | company deletion blocked requested | Historical dependency prevents deletion | Archive where eligible | FR-058, AC-119, AC-120 |
| F-04-03 | company duplicate | Inline warning | company duplicate requested | Authorized candidate warning | Review eligible matches | FR-058, AC-119, AC-120 |
| F-04-11 | company owner transferred | Confirmation + status | company owner transferred requested | Ownership updated | Review scope | FR-066, AC-135, AC-136 |
| F-04-11 | company assignment changed | Inline status | company assignment changed requested | Eligible assignment recorded | Refresh assignment | FR-066, AC-135, AC-136 |
| F-04-04 | industry updated | Inline status | industry updated requested | Classification saved | Review label | FR-059, AC-121, AC-122 |
| F-04-05 | size updated | Inline status | size updated requested | Size classification saved | Review classification | FR-060, AC-123, AC-124 |
| F-04-06 | geography updated | Inline status | geography updated requested | Location saved | Review canonical values | FR-061, AC-125, AC-126 |
| F-04-07 | contact link changed | Inline status | contact link changed requested | Association updated with history | Refresh links | FR-062, AC-127, AC-128 |
| F-04-12 | company bulk completed | Status | company bulk completed requested | Confirmed changes summarized | Review summary | FR-067, AC-137, AC-138 |
| F-04-12 | company bulk partial | Persistent summary | company bulk partial requested | Partial outcomes separated | Retry reconciled outstanding work | FR-067, AC-137, AC-138 |
| F-04-12 | company bulk failed | Persistent alert | company bulk failed requested | Confirmed failure shown | Review eligibility | FR-067, AC-137, AC-138 |
| F-03-01 | network interrupted | Persistent alert | network interrupted requested | Outcome unknown when response is lost | Recheck actual result before retry | FR-042, AC-087, AC-088 |
| F-03-01 | permission revoked | Permission denied | permission revoked requested | Protected data withheld | Refresh current access | FR-042, AC-087, AC-088 |
| F-03-01 | session expired | Persistent state | session expired requested | Require sign-in | Preserve safe input where possible | FR-042, AC-087, AC-088 |
| F-03-03 | concurrent edit | Persistent alert | concurrent edit requested | Stale change rejected | Review current values | FR-044, AC-091, AC-092 |
| F-03-03 | duplicate submission | Progress + status | duplicate submission requested | No duplicate mutation | Check original result | FR-044, AC-091, AC-092 |
| F-03-03 | retry result | Status | retry result requested | Show reconciled outcome | Retry only outstanding eligible work | FR-044, AC-091, AC-092 |
| F-03-03 | unsaved changes | Confirmation | unsaved changes requested | Ask before discarding valid input | Continue editing or discard | FR-044, AC-091, AC-092 |
| F-03-01 | missing record | Error state | missing record requested | Safe unavailable message | Return to list | FR-042, AC-087, AC-088 |
| F-03-02 | restricted related record | Inline state | restricted related record requested | No restricted details or counts | Continue with permitted sections | FR-043, AC-089, AC-090 |
| F-03-04 | invalid state | Inline error | invalid state requested | Current action refused | Refresh record | FR-045, AC-093, AC-094 |

## Channel exclusions

Success toast is Not Applicable for passive reads, filtering, sorting and background refresh because no user mutation was confirmed. Hidden duplicate details and unauthorized related counts are Not Applicable for disclosure. Persistent notifications require separate recipient eligibility under Phase 02.8.

## Phase 02.4 sales feedback

All scenarios below are proposed. Use STD-021 channels and independent current authorization. A confirmed user mutation may use a shared success toast. Reads and filtering use inline results. Blocking or uncertain outcomes require persistent recovery.

| Feature | Scenario | Channel | Trigger | Expected feedback | Recovery | References |
| --- | --- | --- | --- | --- | --- | --- |
| F-05-01 | Authorized operation | Inline result | The viewer filters by owner | Only permitted rows and counts appear | Continue using confirmed state | FR-068, AC-145, AC-146 |
| F-05-01 | Guarded operation | Persistent or inline error | The list is requested | Return a safe denied state without hidden counts | Review eligible state and correct inputs | FR-068, AC-145, AC-146 |
| F-05-01 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-068, AC-145, AC-146 |
| F-05-02 | Authorized operation | Inline result | The user creates a Lead | Create one New Lead with attribution | Continue using confirmed state | FR-069, AC-147, AC-148 |
| F-05-02 | Guarded operation | Persistent or inline error | The user opens Lead details | Withhold the Contact and its identifying metadata | Review eligible state and correct inputs | FR-069, AC-147, AC-148 |
| F-05-02 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-069, AC-147, AC-148 |
| F-05-03 | Authorized operation | Inline result | An editor selects it | Save its identifier and display the localized label | Continue using confirmed state | FR-070, AC-149, AC-150 |
| F-05-03 | Guarded operation | Persistent or inline error | A new Lead selects it | Reject the selection | Review eligible state and correct inputs | FR-070, AC-149, AC-150 |
| F-05-03 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-070, AC-149, AC-150 |
| F-05-04 | Authorized operation | Inline result | An authorized actor marks it Contacted | Record the transition and actor | Continue using confirmed state | FR-071, AC-151, AC-152 |
| F-05-04 | Guarded operation | Persistent or inline error | An ordinary edit requests New | Reject the transition and preserve history | Review eligible state and correct inputs | FR-071, AC-151, AC-152 |
| F-05-04 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-071, AC-151, AC-152 |
| F-05-05 | Authorized operation | Inline result | Both signals are present | The illustrative score is 30 and the explanation lists both contributions | Continue using confirmed state | FR-072, AC-153, AC-154 |
| F-05-05 | Guarded operation | Persistent or inline error | The score is recalculated | Treat missing data as neutral, not a negative fact | Review eligible state and correct inputs | FR-072, AC-153, AC-154 |
| F-05-05 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-072, AC-153, AC-154 |
| F-05-06 | Authorized operation | Inline result | The actor confirms reassignment | Record new responsibility and preserve prior attribution | Continue using confirmed state | FR-073, AC-155, AC-156 |
| F-05-06 | Guarded operation | Persistent or inline error | Assignment is requested | Reject the change and keep the prior owner | Review eligible state and correct inputs | FR-073, AC-155, AC-156 |
| F-05-06 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-073, AC-155, AC-156 |
| F-05-07 | Authorized operation | Inline result | An authorized actor qualifies it | Record the decision, actor and time | Continue using confirmed state | FR-074, AC-157, AC-158 |
| F-05-07 | Guarded operation | Persistent or inline error | Its score rises to the maximum | Do not change qualification automatically | Review eligible state and correct inputs | FR-074, AC-157, AC-158 |
| F-05-07 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-074, AC-157, AC-158 |
| F-05-08 | Authorized operation | Inline result | The actor confirms conversion without Company or Deal | Record one conversion linking the authorized Contact without modifying ownership or customer data | Continue using confirmed state | FR-075, AC-159, AC-160 |
| F-05-08 | Guarded operation | Persistent or inline error | Conversion is submitted | Reject or return the prior authorized result without duplicate or partial creation | Review eligible state and correct inputs | FR-075, AC-159, AC-160 |
| F-05-08 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-075, AC-159, AC-160 |
| F-05-09 | Authorized operation | Inline result | A user reviews candidates | Show eligible candidates without treating email as unique | Continue using confirmed state | FR-076, AC-161, AC-162 |
| F-05-09 | Guarded operation | Persistent or inline error | A user checks duplicates | Do not disclose identity, counts or details | Review eligible state and correct inputs | FR-076, AC-161, AC-162 |
| F-05-09 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-076, AC-161, AC-162 |
| F-05-10 | Authorized operation | Inline result | An authorized viewer opens history | Show linked versus created status and permitted attribution | Continue using confirmed state | FR-077, AC-163, AC-164 |
| F-05-10 | Guarded operation | Persistent or inline error | History is viewed | Withhold its identity and details | Review eligible state and correct inputs | FR-077, AC-163, AC-164 |
| F-05-10 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-077, AC-163, AC-164 |
| F-05-11 | Authorized operation | Inline result | An authorized actor assigns an eligible user | Report selected, eligible, successful and failed counts without hidden details | Continue using confirmed state | FR-078, AC-165, AC-166 |
| F-05-11 | Guarded operation | Persistent or inline error | The actor retries | Reconcile completed assignments before retrying outstanding records | Review eligible state and correct inputs | FR-078, AC-165, AC-166 |
| F-05-11 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-078, AC-165, AC-166 |
| F-05-12 | Authorized operation | Inline result | A viewer requests the cohort conversion rate | Show 2/10 for the stated cohort and window | Continue using confirmed state | FR-079, AC-167, AC-168 |
| F-05-12 | Guarded operation | Persistent or inline error | A rate is requested | Show unavailable rather than zero or an invalid rate | Review eligible state and correct inputs | FR-079, AC-167, AC-168 |
| F-05-12 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-079, AC-167, AC-168 |
| F-06-01 | Authorized operation | Inline result | The viewer filters by pipeline and currency | Return only matching authorized Deals and totals | Continue using confirmed state | FR-080, AC-169, AC-170 |
| F-06-01 | Guarded operation | Persistent or inline error | The list is requested | Return no protected data or counts | Review eligible state and correct inputs | FR-080, AC-169, AC-170 |
| F-06-01 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-080, AC-169, AC-170 |
| F-06-02 | Authorized operation | Inline result | The viewer opens details | Show permitted Deal data without restricted related details | Continue using confirmed state | FR-081, AC-171, AC-172 |
| F-06-02 | Guarded operation | Persistent or inline error | The user submits stale values | Reject conflicting changes and preserve current data | Review eligible state and correct inputs | FR-081, AC-171, AC-172 |
| F-06-02 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-081, AC-171, AC-172 |
| F-06-03 | Authorized operation | Inline result | The actor creates a direct Deal | Create one Open Deal without requiring a source Lead | Continue using confirmed state | FR-082, AC-173, AC-174 |
| F-06-03 | Guarded operation | Persistent or inline error | The actor submits | Reject creation without an explicit closure workflow | Review eligible state and correct inputs | FR-082, AC-173, AC-174 |
| F-06-03 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-082, AC-173, AC-174 |
| F-06-04 | Authorized operation | Inline result | Effective probability is 20 percent | Weighted value is 2000 in that currency | Continue using confirmed state | FR-083, AC-175, AC-176 |
| F-06-04 | Guarded operation | Persistent or inline error | The actor saves | Reject the value without replacing the prior amount | Review eligible state and correct inputs | FR-083, AC-175, AC-176 |
| F-06-04 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-083, AC-175, AC-176 |
| F-06-05 | Authorized operation | Inline result | An authorized actor overrides to 60 with a reason | Use 60 and record the override | Continue using confirmed state | FR-084, AC-177, AC-178 |
| F-06-05 | Guarded operation | Persistent or inline error | An override is requested | Reject the override and preserve the prior probability | Review eligible state and correct inputs | FR-084, AC-177, AC-178 |
| F-06-05 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-084, AC-177, AC-178 |
| F-06-06 | Authorized operation | Inline result | The viewer opens the Deal | Show overdue without changing outcome | Continue using confirmed state | FR-085, AC-179, AC-180 |
| F-06-06 | Guarded operation | Persistent or inline error | The movement completes | Preserve the expected date | Review eligible state and correct inputs | FR-085, AC-179, AC-180 |
| F-06-06 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-085, AC-179, AC-180 |
| F-06-07 | Authorized operation | Inline result | A Deal referencing that Contact is reviewed | Retain the Deal's historical customer links | Continue using confirmed state | FR-086, AC-181, AC-182 |
| F-06-07 | Guarded operation | Persistent or inline error | A new link is requested | Reject the new link without exposing details | Review eligible state and correct inputs | FR-086, AC-181, AC-182 |
| F-06-07 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-086, AC-181, AC-182 |
| F-06-08 | Authorized operation | Inline result | An authorized actor associates quantity two | Record the reference and quantity without changing historical prices | Continue using confirmed state | FR-087, AC-183, AC-184 |
| F-06-08 | Guarded operation | Persistent or inline error | The actor saves | Reject the new association and retain existing data | Review eligible state and correct inputs | FR-087, AC-183, AC-184 |
| F-06-08 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-087, AC-183, AC-184 |
| F-06-09 | Authorized operation | Inline result | The transfer is confirmed | Record the new owner and preserve prior attribution | Continue using confirmed state | FR-088, AC-185, AC-186 |
| F-06-09 | Guarded operation | Persistent or inline error | Transfer is attempted | Reject it without changing ownership | Review eligible state and correct inputs | FR-088, AC-185, AC-186 |
| F-06-09 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-088, AC-185, AC-186 |
| F-06-10 | Authorized operation | Inline result | The viewer reviews activities | The task remains open unless its owner separately changes it | Continue using confirmed state | FR-089, AC-187, AC-188 |
| F-06-10 | Guarded operation | Persistent or inline error | The viewer requests summaries | Exclude its details and counts | Review eligible state and correct inputs | FR-089, AC-187, AC-188 |
| F-06-10 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-089, AC-187, AC-188 |
| F-06-11 | Authorized operation | Inline result | An authorized actor confirms Won | Record Won and the matching terminal Stage with probability 100 | Continue using confirmed state | FR-090, AC-189, AC-190 |
| F-06-11 | Guarded operation | Persistent or inline error | Closure is submitted | Reject closure and preserve the Open state | Review eligible state and correct inputs | FR-090, AC-189, AC-190 |
| F-06-11 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-090, AC-189, AC-190 |
| F-06-12 | Authorized operation | Inline result | Closure is confirmed | Record the reason and Lost outcome | Continue using confirmed state | FR-091, AC-191, AC-192 |
| F-06-12 | Guarded operation | Persistent or inline error | Lost closure is requested | Require a reason and leave the Deal Open | Review eligible state and correct inputs | FR-091, AC-191, AC-192 |
| F-06-12 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-091, AC-191, AC-192 |
| F-06-13 | Authorized operation | Inline result | An authorized viewer opens history | Show one attributed transition and permitted changes | Continue using confirmed state | FR-092, AC-193, AC-194 |
| F-06-13 | Guarded operation | Persistent or inline error | The viewer opens business history | Do not show a successful transition | Review eligible state and correct inputs | FR-092, AC-193, AC-194 |
| F-06-13 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-092, AC-193, AC-194 |
| F-06-14 | Authorized operation | Inline result | One loses permission before execution | Report two successes and one safe failure if the other guards pass | Continue using confirmed state | FR-093, AC-195, AC-196 |
| F-06-14 | Guarded operation | Persistent or inline error | It is requested | Reject closure without silently changing outcomes | Review eligible state and correct inputs | FR-093, AC-195, AC-196 |
| F-06-14 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-093, AC-195, AC-196 |
| F-07-01 | Authorized operation | Inline result | The configuration is confirmed | Create an active Pipeline with valid stages under the proposed policy | Continue using confirmed state | FR-094, AC-197, AC-198 |
| F-07-01 | Guarded operation | Persistent or inline error | The board is opened | Return no restricted Deal data | Review eligible state and correct inputs | FR-094, AC-197, AC-198 |
| F-07-01 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-094, AC-197, AC-198 |
| F-07-02 | Authorized operation | Inline result | An authorized editor adds an Open Stage | Record a stable Stage identity | Continue using confirmed state | FR-095, AC-199, AC-200 |
| F-07-02 | Guarded operation | Persistent or inline error | The editor saves | Reject the invalid configuration | Review eligible state and correct inputs | FR-095, AC-199, AC-200 |
| F-07-02 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-095, AC-199, AC-200 |
| F-07-03 | Authorized operation | Inline result | The viewer filters by owner | Show only authorized matching cards and clearly scoped totals | Continue using confirmed state | FR-096, AC-201, AC-202 |
| F-07-03 | Guarded operation | Persistent or inline error | The viewer opens the board | Show an error and retry guidance without claiming an empty Pipeline | Review eligible state and correct inputs | FR-096, AC-201, AC-202 |
| F-07-03 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-096, AC-201, AC-202 |
| F-07-04 | Authorized operation | Inline result | The server confirms movement | Record one transition and update the board | Continue using confirmed state | FR-097, AC-203, AC-204 |
| F-07-04 | Guarded operation | Persistent or inline error | The card is dropped | Reject movement and reconcile the displayed position without a successful history event | Review eligible state and correct inputs | FR-097, AC-203, AC-204 |
| F-07-04 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-097, AC-203, AC-204 |
| F-07-05 | Authorized operation | Inline result | The order is confirmed | Display the new order with unchanged Stage identities | Continue using confirmed state | FR-098, AC-205, AC-206 |
| F-07-05 | Guarded operation | Persistent or inline error | A stale order is submitted | Reject the conflict and show current ordering | Review eligible state and correct inputs | FR-098, AC-205, AC-206 |
| F-07-05 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-098, AC-205, AC-206 |
| F-07-06 | Authorized operation | Inline result | An authorized editor changes the default | Apply the new default to subsequent entries; preserve existing values and overrides | Continue using confirmed state | FR-099, AC-207, AC-208 |
| F-07-06 | Guarded operation | Persistent or inline error | The change is submitted | Reject the invalid configuration | Review eligible state and correct inputs | FR-099, AC-207, AC-208 |
| F-07-06 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-099, AC-207, AC-208 |
| F-07-07 | Authorized operation | Inline result | An authorized actor requests a move | Record one valid transition | Continue using confirmed state | FR-100, AC-209, AC-210 |
| F-07-07 | Guarded operation | Persistent or inline error | The actor requests closure | Reject the move and request the missing information | Review eligible state and correct inputs | FR-100, AC-209, AC-210 |
| F-07-07 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-100, AC-209, AC-210 |
| F-07-08 | Authorized operation | Inline result | The guards pass | Archive it without deleting historical references | Continue using confirmed state | FR-101, AC-211, AC-212 |
| F-07-08 | Guarded operation | Persistent or inline error | Archive is requested without a migration | Block archival and require explicit resolution | Review eligible state and correct inputs | FR-101, AC-211, AC-212 |
| F-07-08 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-101, AC-211, AC-212 |
| F-07-09 | Authorized operation | Inline result | The board is displayed in Dark theme | Show a readable label and distinguish the Stage without color alone | Continue using confirmed state | FR-102, AC-213, AC-214 |
| F-07-09 | Guarded operation | Persistent or inline error | The editor saves | Reject the conflicting reference | Review eligible state and correct inputs | FR-102, AC-213, AC-214 |
| F-07-09 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-102, AC-213, AC-214 |
| F-07-10 | Authorized operation | Inline result | A viewer opens the board | Show permitted Deal fields without Company details | Continue using confirmed state | FR-103, AC-215, AC-216 |
| F-07-10 | Guarded operation | Persistent or inline error | It is displayed | Show a textual overdue indicator without changing outcome | Review eligible state and correct inputs | FR-103, AC-215, AC-216 |
| F-07-10 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-103, AC-215, AC-216 |
| F-07-11 | Authorized operation | Inline result | The viewer applies both filters | Show their intersection and label filtered totals | Continue using confirmed state | FR-104, AC-217, AC-218 |
| F-07-11 | Guarded operation | Persistent or inline error | The viewer applies a filter | Show a safe empty state without hidden counts | Review eligible state and correct inputs | FR-104, AC-217, AC-218 |
| F-07-11 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-104, AC-217, AC-218 |
| F-07-12 | Authorized operation | Inline result | An authorized viewer opens history | Show both confirmed visits with timestamps | Continue using confirmed state | FR-105, AC-219, AC-220 |
| F-07-12 | Guarded operation | Persistent or inline error | History is requested | No successful transition is recorded | Review eligible state and correct inputs | FR-105, AC-219, AC-220 |
| F-07-12 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-105, AC-219, AC-220 |
| F-07-13 | Authorized operation | Inline result | The user confirms Move to Stage | Apply the same guarded transition and announce confirmation | Continue using confirmed state | FR-106, AC-221, AC-222 |
| F-07-13 | Guarded operation | Persistent or inline error | The user selects it | Announce the reason safely and retain focus without movement | Review eligible state and correct inputs | FR-106, AC-221, AC-222 |
| F-07-13 | Uncertain change | Persistent status | A mutation response is unavailable | Show outcome as unconfirmed without claiming success | Reconcile current authorized state before retry | FR-106, AC-221, AC-222 |

## Interaction and recovery scenarios

| Feature | Scenario | Channel | Trigger | Expected feedback | Recovery | References |
| --- | --- | --- | --- | --- | --- | --- |
| F-05-08 | Conversion confirmed | Toast and persistent history | Conversion confirmed | Show authorized target links | Review conversion history | FR-075, AC-159, AC-160 |
| F-05-09 | Hidden duplicate | Persistent status | Restricted match found | Safe review message without identity or count | Request authorized review | FR-076, AC-161, AC-162 |
| F-05-11 | Partial assignment | Persistent summary | Some assignments refused | Show only authorized per-record results | Retry unresolved eligible records | FR-078, AC-165, AC-166 |
| F-06-11 | Lost reason missing | Inline error | Lost closure requested | Identify required reason | Select eligible reason | FR-090, AC-189, AC-190 |
| F-06-13 | History restricted | Inline denial | History requested without grant | No hidden history disclosed | Request access | FR-092, AC-193, AC-194 |
| F-06-14 | Bulk conflict | Persistent summary | Revision changed | Preserve confirmed records and identify eligible unresolved work | Refresh before retry | FR-093, AC-195, AC-196 |
| F-07-04 | Stale drag | Persistent status | Destination rejected | Restore confirmed card position | Refresh and choose valid stage | FR-097, AC-203, AC-204 |
| F-07-05 | Reorder confirmed | Toast | Stage order saved | Announce updated order | Continue with stable focus | FR-098, AC-205, AC-206 |
| F-07-07 | Validation refused | Inline error | Required field missing | Identify permitted field requirements | Complete field and retry | FR-100, AC-209, AC-210 |
| F-07-13 | Keyboard cancellation | Accessible status | Move cancelled | Preserve original position and focus | Select another card | FR-106, AC-221, AC-222 |


## Phase 02.5 commercial feedback

All scenarios remain proposed under PD-022 and STD-021. Announce confirmed changes through shared channels. Passive reads, filtering and preview calculations never trigger success Toasts. Preserve valid input and use persistent recovery for uncertain outcomes.

| Feature | Scenario | Channel | Trigger | Expected feedback | Recovery | References |
| --- | --- | --- | --- | --- | --- | --- |
| F-08-01 | Permitted outcome | Inline result | A catalog viewer filters by active category | Only eligible Products and scoped counts appear | Continue from confirmed state | FR-107, AC-235, AC-236 |
| F-08-01 | Guarded outcome | Inline or persistent error | A restricted item matches a search | No hidden identity or count is disclosed | Correct eligible input or request authorized review | FR-107, AC-235, AC-236 |
| F-08-01 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-107, AC-235, AC-236 |
| F-08-02 | Permitted outcome | Inline result | An authorized editor creates an hourly Service | The Service appears with its unit and active status | Continue from confirmed state | FR-108, AC-237, AC-238 |
| F-08-02 | Guarded outcome | Inline or persistent error | A Service has no valid unit | Reject creation and retain valid input | Correct eligible input or request authorized review | FR-108, AC-237, AC-238 |
| F-08-02 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-108, AC-237, AC-238 |
| F-08-03 | Permitted outcome | Inline result | A viewer opens an active item | Show permitted current details and independently authorized summaries | Continue from confirmed state | FR-109, AC-239, AC-240 |
| F-08-03 | Guarded outcome | Inline or persistent error | A related Order is restricted | Omit its identity and totals | Correct eligible input or request authorized review | FR-109, AC-239, AC-240 |
| F-08-03 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-109, AC-239, AC-240 |
| F-08-04 | Permitted outcome | Inline result | An editor deactivates a category with referenced items | Preserve historical references and require an eligible reassignment plan | Continue from confirmed state | FR-110, AC-241, AC-242 |
| F-08-04 | Guarded outcome | Inline or persistent error | An editor creates a cyclic hierarchy | Reject the cycle if hierarchy is later approved | Correct eligible input or request authorized review | FR-110, AC-241, AC-242 |
| F-08-04 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-110, AC-241, AC-242 |
| F-08-05 | Permitted outcome | Inline result | An editor saves a unique normalized SKU | Retain the identifier and its history | Continue from confirmed state | FR-111, AC-243, AC-244 |
| F-08-05 | Guarded outcome | Inline or persistent error | Two editors submit the same SKU | Only one succeeds and the other receives a safe duplicate error | Correct eligible input or request authorized review | FR-111, AC-243, AC-244 |
| F-08-05 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-111, AC-243, AC-244 |
| F-08-06 | Permitted outcome | Inline result | A pricing steward saves a valid future price | Preserve the current price until its effective date | Continue from confirmed state | FR-112, AC-245, AC-246 |
| F-08-06 | Guarded outcome | Inline or persistent error | An editor enters a negative amount | Reject the price without changing the prior value | Correct eligible input or request authorized review | FR-112, AC-245, AC-246 |
| F-08-06 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-112, AC-245, AC-246 |
| F-08-07 | Permitted outcome | Inline result | An eligible selected list contains a current entry | Use its compatible price and record the source | Continue from confirmed state | FR-113, AC-247, AC-248 |
| F-08-07 | Guarded outcome | Inline or persistent error | Two applicable entries conflict | Refuse automatic selection and request resolution | Correct eligible input or request authorized review | FR-113, AC-247, AC-248 |
| F-08-07 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-113, AC-247, AC-248 |
| F-08-08 | Permitted outcome | Inline result | A Quote uses a supported currency | Display canonical value with localized formatting | Continue from confirmed state | FR-114, AC-249, AC-250 |
| F-08-08 | Guarded outcome | Inline or persistent error | A line uses another currency | Reject the mismatch without silent conversion | Correct eligible input or request authorized review | FR-114, AC-249, AC-250 |
| F-08-08 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-114, AC-249, AC-250 |
| F-08-09 | Permitted outcome | Inline result | A valid line discount applies | Record its source and eligible calculation base | Continue from confirmed state | FR-115, AC-251, AC-252 |
| F-08-09 | Guarded outcome | Inline or persistent error | A fixed discount exceeds the eligible amount | Reject it without producing a negative total | Correct eligible input or request authorized review | FR-115, AC-251, AC-252 |
| F-08-09 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-115, AC-251, AC-252 |
| F-08-10 | Permitted outcome | Inline result | Two lines have distinct valid tax rates | Preserve each treatment and calculate separately | Continue from confirmed state | FR-116, AC-253, AC-254 |
| F-08-10 | Guarded outcome | Inline or persistent error | A required tax configuration is missing | Block authoritative issuance and identify the missing configuration | Correct eligible input or request authorized review | FR-116, AC-253, AC-254 |
| F-08-10 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-116, AC-253, AC-254 |
| F-08-11 | Permitted outcome | Inline result | An item is deactivated | Exclude it from new selection and retain issued snapshots | Continue from confirmed state | FR-117, AC-255, AC-256 |
| F-08-11 | Guarded outcome | Inline or persistent error | An editor lacks reactivation authority | Preserve the current state and deny safely | Correct eligible input or request authorized review | FR-117, AC-255, AC-256 |
| F-08-11 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-117, AC-255, AC-256 |
| F-08-12 | Permitted outcome | Inline result | An analyst selects a period and currency | Count eligible current versions and eligible Orders separately | Continue from confirmed state | FR-118, AC-257, AC-258 |
| F-08-12 | Guarded outcome | Inline or persistent error | A restricted Order exists | Exclude it from both counts and values | Correct eligible input or request authorized review | FR-118, AC-257, AC-258 |
| F-08-12 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-118, AC-257, AC-258 |
| F-09-01 | Permitted outcome | Inline result | A user filters by expiration date | Show only eligible current Quotes | Continue from confirmed state | FR-119, AC-259, AC-260 |
| F-09-01 | Guarded outcome | Inline or persistent error | A user requests an inaccessible Quote | Return a safe denied state without totals | Correct eligible input or request authorized review | FR-119, AC-259, AC-260 |
| F-09-01 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-119, AC-259, AC-260 |
| F-09-02 | Permitted outcome | Inline result | An editor adds two eligible lines and saves a Draft | Confirm the Draft with provisional totals independently recalculated | Continue from confirmed state | FR-120, AC-261, AC-262 |
| F-09-02 | Guarded outcome | Inline or persistent error | A line has invalid quantity | Keep other valid inputs and identify the failing field | Correct eligible input or request authorized review | FR-120, AC-261, AC-262 |
| F-09-02 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-120, AC-261, AC-262 |
| F-09-03 | Permitted outcome | Inline result | A viewer opens an issued version | Show its historical commercial snapshot | Continue from confirmed state | FR-121, AC-263, AC-264 |
| F-09-03 | Guarded outcome | Inline or persistent error | The related Deal is restricted | Do not expose its details or navigation | Correct eligible input or request authorized review | FR-121, AC-263, AC-264 |
| F-09-03 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-121, AC-263, AC-264 |
| F-09-04 | Permitted outcome | Inline result | An editor adds the same Product with different discounts | Retain two distinct lines | Continue from confirmed state | FR-122, AC-265, AC-266 |
| F-09-04 | Guarded outcome | Inline or persistent error | An item becomes inactive during editing | Flag remediation before issuance and retain the Draft input | Correct eligible input or request authorized review | FR-122, AC-265, AC-266 |
| F-09-04 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-122, AC-265, AC-266 |
| F-09-05 | Permitted outcome | Inline result | A permitted hourly Service has quantity 1.5 | Calculate its line with the approved unit precision | Continue from confirmed state | FR-123, AC-267, AC-268 |
| F-09-05 | Guarded outcome | Inline or persistent error | An editor submits an unknown price | Block issuance and retain valid input | Correct eligible input or request authorized review | FR-123, AC-267, AC-268 |
| F-09-05 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-123, AC-267, AC-268 |
| F-09-06 | Permitted outcome | Inline result | A Quote contains two tax categories | Show each taxable base and tax amount | Continue from confirmed state | FR-124, AC-269, AC-270 |
| F-09-06 | Guarded outcome | Inline or persistent error | An override exceeds authority | Reject it and preserve the last confirmed amounts | Correct eligible input or request authorized review | FR-124, AC-269, AC-270 |
| F-09-06 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-124, AC-269, AC-270 |
| F-09-07 | Permitted outcome | Inline result | A Draft calculation is confirmed | Display matching currency totals and breakdown | Continue from confirmed state | FR-125, AC-271, AC-272 |
| F-09-07 | Guarded outcome | Inline or persistent error | Submitted client totals differ | Reject stale totals and offer a refreshed calculation | Correct eligible input or request authorized review | FR-125, AC-271, AC-272 |
| F-09-07 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-125, AC-271, AC-272 |
| F-09-08 | Permitted outcome | Inline result | An authorized actor records acceptance of a valid issued version | Record actor, time and selected version | Continue from confirmed state | FR-126, AC-273, AC-274 |
| F-09-08 | Guarded outcome | Inline or persistent error | An expired version is accepted | Reject acceptance without changing history | Correct eligible input or request authorized review | FR-126, AC-273, AC-274 |
| F-09-08 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-126, AC-273, AC-274 |
| F-09-09 | Permitted outcome | Inline result | An issued Quote expires at the end of its valid date | Mark it ineligible for acceptance and conversion thereafter | Continue from confirmed state | FR-127, AC-275, AC-276 |
| F-09-09 | Guarded outcome | Inline or persistent error | A user silently extends an issued version | Refuse the edit and offer revision | Correct eligible input or request authorized review | FR-127, AC-275, AC-276 |
| F-09-09 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-127, AC-275, AC-276 |
| F-09-10 | Permitted outcome | Inline result | An editor revises an issued Quote | Create a new Draft version without changing the issued snapshot | Continue from confirmed state | FR-128, AC-277, AC-278 |
| F-09-10 | Guarded outcome | Inline or persistent error | Two editors revise the same version | Reject stale revision and preserve the confirmed version | Correct eligible input or request authorized review | FR-128, AC-277, AC-278 |
| F-09-10 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-128, AC-277, AC-278 |
| F-09-11 | Permitted outcome | Inline result | A viewer selects an issued Persian version | Generate content from that version with readable RTL and page numbering | Continue from confirmed state | FR-129, AC-279, AC-280 |
| F-09-11 | Guarded outcome | Inline or persistent error | The actor lacks version access | Deny generation without exposing document data | Correct eligible input or request authorized review | FR-129, AC-279, AC-280 |
| F-09-11 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-129, AC-279, AC-280 |
| F-09-12 | Permitted outcome | Inline result | An authorized actor converts an accepted version | Create one attributed Order with a unique number and unchanged commercial terms | Continue from confirmed state | FR-130, AC-281, AC-282 |
| F-09-12 | Guarded outcome | Inline or persistent error | Two requests convert the same Quote | Return the authorized existing outcome or safe conflict without duplicate Orders | Correct eligible input or request authorized review | FR-130, AC-281, AC-282 |
| F-09-12 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-130, AC-281, AC-282 |
| F-10-01 | Permitted outcome | Inline result | A user filters by currency and status | Show only authorized Orders and totals | Continue from confirmed state | FR-131, AC-283, AC-284 |
| F-10-01 | Guarded outcome | Inline or persistent error | A user lacks Order access | Return a safe denied state | Correct eligible input or request authorized review | FR-131, AC-283, AC-284 |
| F-10-01 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-131, AC-283, AC-284 |
| F-10-02 | Permitted outcome | Inline result | A viewer opens a cancelled Order | Show its preserved commercial snapshot and reason | Continue from confirmed state | FR-132, AC-285, AC-286 |
| F-10-02 | Guarded outcome | Inline or persistent error | A linked customer is restricted | Hide restricted navigation and details | Correct eligible input or request authorized review | FR-132, AC-285, AC-286 |
| F-10-02 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-132, AC-285, AC-286 |
| F-10-03 | Permitted outcome | Inline result | A valid accepted Quote is converted | Create one Draft Order with attributed source and preserved totals | Continue from confirmed state | FR-133, AC-287, AC-288 |
| F-10-03 | Guarded outcome | Inline or persistent error | The customer is archived during conversion | Reject the conversion without a partial Order | Correct eligible input or request authorized review | FR-133, AC-287, AC-288 |
| F-10-03 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-133, AC-287, AC-288 |
| F-10-04 | Permitted outcome | Inline result | An Order is inspected after a catalog price change | Show the original line price and totals | Continue from confirmed state | FR-134, AC-289, AC-290 |
| F-10-04 | Guarded outcome | Inline or persistent error | An editor tries to replace accepted terms | Reject the change and retain the snapshot | Correct eligible input or request authorized review | FR-134, AC-289, AC-290 |
| F-10-04 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-134, AC-289, AC-290 |
| F-10-05 | Permitted outcome | Inline result | An authorized actor confirms a valid Draft | Record confirmation and preserve commercial values | Continue from confirmed state | FR-135, AC-291, AC-292 |
| F-10-05 | Guarded outcome | Inline or persistent error | An actor completes a Cancelled Order | Reject the invalid transition | Correct eligible input or request authorized review | FR-135, AC-291, AC-292 |
| F-10-05 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-135, AC-291, AC-292 |
| F-10-06 | Permitted outcome | Inline result | Concurrent creations allocate numbers | Each successful Order has a distinct stable number | Continue from confirmed state | FR-136, AC-293, AC-294 |
| F-10-06 | Guarded outcome | Inline or persistent error | Allocation fails | Do not confirm an Order with a duplicate or missing number | Correct eligible input or request authorized review | FR-136, AC-293, AC-294 |
| F-10-06 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-136, AC-293, AC-294 |
| F-10-07 | Permitted outcome | Inline result | An authorized viewer reviews history | Show permitted events with actor and time | Continue from confirmed state | FR-137, AC-295, AC-296 |
| F-10-07 | Guarded outcome | Inline or persistent error | A repeated cancellation is submitted | Do not create a duplicate event | Correct eligible input or request authorized review | FR-137, AC-295, AC-296 |
| F-10-07 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-137, AC-295, AC-296 |
| F-10-08 | Permitted outcome | Inline result | A customer changes its display name | Existing Order identity remains unchanged | Continue from confirmed state | FR-138, AC-297, AC-298 |
| F-10-08 | Guarded outcome | Inline or persistent error | A linked customer becomes inaccessible | Restrict live details while respecting historical access rules | Correct eligible input or request authorized review | FR-138, AC-297, AC-298 |
| F-10-08 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-138, AC-297, AC-298 |
| F-10-09 | Permitted outcome | Inline result | An analyst reviews a converted Quote | Count each lifecycle measure separately without adding them as revenue | Continue from confirmed state | FR-139, AC-299, AC-300 |
| F-10-09 | Guarded outcome | Inline or persistent error | A report contains mixed currencies | Group by currency and disclose unavailable conversion | Correct eligible input or request authorized review | FR-139, AC-299, AC-300 |
| F-10-09 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-139, AC-299, AC-300 |
| F-10-10 | Permitted outcome | Inline result | An authorized actor cancels a Confirmed Order | Record one cancellation and preserve the original snapshot | Continue from confirmed state | FR-140, AC-301, AC-302 |
| F-10-10 | Guarded outcome | Inline or persistent error | A cancellation response is lost | Reconcile current state before retry without a duplicate event | Correct eligible input or request authorized review | FR-140, AC-301, AC-302 |
| F-10-10 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-140, AC-301, AC-302 |
| F-10-11 | Permitted outcome | Inline result | An authorized actor exports selected Orders | Include only eligible records and allowed fields | Continue from confirmed state | FR-141, AC-303, AC-304 |
| F-10-11 | Guarded outcome | Inline or persistent error | An export includes a restricted field | Omit or refuse the field and provide safe feedback | Correct eligible input or request authorized review | FR-141, AC-303, AC-304 |
| F-10-11 | Uncertain mutation | Persistent status | The response is unavailable | Do not claim success or confirmed failure | Reconcile before retry | FR-141, AC-303, AC-304 |

## Specific interaction scenarios

| Feature | Scenario | Channel | Trigger | Expected feedback | Recovery | References |
| --- | --- | --- | --- | --- | --- | --- |
| F-08-01 | Product creation failed | Form error | Product creation failed | Show the permitted product creation failed state without sensitive details | Retain valid input | FR-107, AC-235, AC-236 |
| F-08-02 | Service updated | Toast | Service updated | Show the permitted service updated state without sensitive details | Review confirmed Service | FR-108, AC-237, AC-238 |
| F-08-05 | Duplicate SKU | Inline error | Duplicate SKU | Show the permitted duplicate sku state without sensitive details | Choose a unique SKU | FR-111, AC-243, AC-244 |
| F-08-04 | Category removal blocked | Alert | Category removal blocked | Show the permitted category removal blocked state without sensitive details | Reassign eligible items | FR-110, AC-241, AC-242 |
| F-08-06 | Invalid price | Inline error | Invalid price | Show the permitted invalid price state without sensitive details | Correct the monetary amount | FR-112, AC-245, AC-246 |
| F-08-07 | Price List deactivated | Toast | Price List deactivated | Show the permitted price list deactivated state without sensitive details | Review affected Drafts | FR-113, AC-247, AC-248 |
| F-08-08 | Currency mismatch | Inline error | Currency mismatch | Show the permitted currency mismatch state without sensitive details | Select a compatible currency | FR-114, AC-249, AC-250 |
| F-08-09 | Discount override denied | Inline error | Discount override denied | Show the permitted discount override denied state without sensitive details | Remove override or request authority | FR-115, AC-251, AC-252 |
| F-08-10 | Invalid tax configuration | Form error | Invalid tax configuration | Show the permitted invalid tax configuration state without sensitive details | Correct treatment and effective dates | FR-116, AC-253, AC-254 |
| F-08-11 | Product reactivated | Toast | Product reactivated | Show the permitted product reactivated state without sensitive details | Review eligible selection | FR-117, AC-255, AC-256 |
| F-09-02 | Calculation preview pending | Progress | Calculation preview pending | Show the permitted calculation preview pending state without sensitive details | Keep the last confirmed totals visible | FR-120, AC-261, AC-262 |
| F-09-02 | Draft save failed | Form error | Draft save failed | Show the permitted draft save failed state without sensitive details | Preserve valid lines | FR-120, AC-261, AC-262 |
| F-09-04 | Product unavailable | Inline warning | Product unavailable | Show the permitted product unavailable state without sensitive details | Replace the inactive item | FR-122, AC-265, AC-266 |
| F-09-05 | Invalid quantity | Inline error | Invalid quantity | Show the permitted invalid quantity state without sensitive details | Correct the unit quantity | FR-123, AC-267, AC-268 |
| F-09-06 | Tax configuration unavailable | Alert | Tax configuration unavailable | Show the permitted tax configuration unavailable state without sensitive details | Resolve the required treatment | FR-124, AC-269, AC-270 |
| F-09-07 | Authoritative total mismatch | Persistent banner | Authoritative total mismatch | Show the permitted authoritative total mismatch state without sensitive details | Refresh and review totals | FR-125, AC-271, AC-272 |
| F-09-08 | Quote issued | Toast | Quote issued | Show the permitted quote issued state without sensitive details | Review the issued version | FR-126, AC-273, AC-274 |
| F-09-09 | Expiry reached | Persistent status | Expiry reached | Show the permitted expiry reached state without sensitive details | Create a revision if eligible | FR-127, AC-275, AC-276 |
| F-09-10 | Revision created | Toast | Revision created | Show the permitted revision created state without sensitive details | Review the new Draft | FR-128, AC-277, AC-278 |
| F-09-11 | PDF generation failed | Form error | PDF generation failed | Show the permitted pdf generation failed state without sensitive details | Retry the selected version | FR-129, AC-279, AC-280 |
| F-09-12 | Already converted | Persistent status | Already converted | Show the permitted already converted state without sensitive details | Review the authorized existing Order | FR-130, AC-281, AC-282 |
| F-09-12 | Conversion blocked | Alert | Conversion blocked | Show the permitted conversion blocked state without sensitive details | Resolve eligibility before retry | FR-130, AC-281, AC-282 |
| F-10-03 | Number allocation failed | Persistent banner | Number allocation failed | Show the permitted number allocation failed state without sensitive details | Reconcile before retry | FR-133, AC-287, AC-288 |
| F-10-05 | Order confirmed | Toast | Order confirmed | Show the permitted order confirmed state without sensitive details | Review confirmed state | FR-135, AC-291, AC-292 |
| F-10-10 | Cancellation confirmation | Confirmation dialog | Cancellation confirmation | Show the permitted cancellation confirmation state without sensitive details | Require a reason | FR-140, AC-301, AC-302 |
| F-10-10 | Cancellation uncertain | Persistent banner | Cancellation uncertain | Show the permitted cancellation uncertain state without sensitive details | Reconcile before retry | FR-140, AC-301, AC-302 |
| F-10-11 | Export started | Progress | Export started | Show the permitted export started state without sensitive details | Wait for authorized result | FR-141, AC-303, AC-304 |
| F-10-11 | Export failed | Form error | Export failed | Show the permitted export failed state without sensitive details | Retry eligible selection | FR-141, AC-303, AC-304 |
| F-09-03 | Related access denied | Inline denial | Related access denied | Show the permitted related access denied state without sensitive details | Hide restricted details | FR-121, AC-263, AC-264 |
| F-09-02 | Concurrent edit | Persistent banner | Concurrent edit | Show the permitted concurrent edit state without sensitive details | Refresh and preserve valid input | FR-120, AC-261, AC-262 |
