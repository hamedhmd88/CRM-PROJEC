# Feedback coverage matrix

Status · Shared feedback policy is approved under PD-022 and STD-021. Customer policies follow PD-023 and PD-024. Sales policies follow PD-025. Feature scenarios remain proposed. This register covers all 253 catalog features. Approved policy boundaries follow PD-027; feature scenarios remain proposed. Scenarios describe observable feedback, not component designs.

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


## Phase 02.6 feedback

Proposed scenarios follow STD-021. Passive reads and refreshes do not produce success Toasts.

| Feature | Scenario | Channel | Trigger | Expected | Recovery | References |
| --- | --- | --- | --- | --- | --- | --- |
| F-11-01 | Permitted outcome | Inline result | a user filters eligible Tasks | show matching rows and scoped counts | Continue from confirmed state | FR-142, AC-315, AC-316 |
| F-11-01 | Guarded outcome | Inline or persistent error | a hidden Task matches | exclude it from rows and counts | Correct eligible input or request authorized review | FR-142, AC-315, AC-316 |
| F-11-01 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-142, AC-315, AC-316 |
| F-11-02 | Permitted outcome | Inline result | an assignee opens My Tasks | show currently accessible assigned work | Continue from confirmed state | FR-143, AC-317, AC-318 |
| F-11-02 | Guarded outcome | Inline or persistent error | an assignment is revoked | remove inaccessible work on refresh | Correct eligible input or request authorized review | FR-143, AC-317, AC-318 |
| F-11-02 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-143, AC-317, AC-318 |
| F-11-03 | Permitted outcome | Inline result | a manager selects an eligible team | show authorized team work | Continue from confirmed state | FR-144, AC-319, AC-320 |
| F-11-03 | Guarded outcome | Inline or persistent error | a team is outside scope | deny selection without disclosing members | Correct eligible input or request authorized review | FR-144, AC-319, AC-320 |
| F-11-03 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-144, AC-319, AC-320 |
| F-11-04 | Permitted outcome | Inline result | an eligible user moves a Task to In Progress | record the confirmed status once | Continue from confirmed state | FR-145, AC-321, AC-322 |
| F-11-04 | Guarded outcome | Inline or persistent error | the revision is stale | restore confirmed position and offer refresh | Correct eligible input or request authorized review | FR-145, AC-321, AC-322 |
| F-11-04 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-145, AC-321, AC-322 |
| F-11-05 | Permitted outcome | Inline result | an authorized editor changes priority | retain the prior value in history | Continue from confirmed state | FR-146, AC-323, AC-324 |
| F-11-05 | Guarded outcome | Inline or persistent error | an invalid priority is submitted | reject the value inline | Correct eligible input or request authorized review | FR-146, AC-323, AC-324 |
| F-11-05 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-146, AC-323, AC-324 |
| F-11-06 | Permitted outcome | Inline result | a Task passes its due date | show overdue in the applicable local date | Continue from confirmed state | FR-147, AC-325, AC-326 |
| F-11-06 | Guarded outcome | Inline or persistent error | an invalid date is entered | retain input and request correction | Correct eligible input or request authorized review | FR-147, AC-325, AC-326 |
| F-11-06 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-147, AC-325, AC-326 |
| F-11-07 | Permitted outcome | Inline result | a manager reassigns eligible work | record actor and destination | Continue from confirmed state | FR-148, AC-327, AC-328 |
| F-11-07 | Guarded outcome | Inline or persistent error | the destination is inactive | reject reassignment and flag remediation | Correct eligible input or request authorized review | FR-148, AC-327, AC-328 |
| F-11-07 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-148, AC-327, AC-328 |
| F-11-08 | Permitted outcome | Inline result | an authorized assignee completes work | record completion and timestamp | Continue from confirmed state | FR-149, AC-329, AC-330 |
| F-11-08 | Guarded outcome | Inline or persistent error | a cancelled Task is moved without authority | preserve state and deny safely | Correct eligible input or request authorized review | FR-149, AC-329, AC-330 |
| F-11-08 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-149, AC-329, AC-330 |
| F-11-09 | Permitted outcome | Inline result | one occurrence is completed | retain the series and other occurrences | Continue from confirmed state | FR-150, AC-331, AC-332 |
| F-11-09 | Guarded outcome | Inline or persistent error | a retry requests the same occurrence | return the existing outcome without duplication | Correct eligible input or request authorized review | FR-150, AC-331, AC-332 |
| F-11-09 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-150, AC-331, AC-332 |
| F-11-10 | Permitted outcome | Inline result | a Task due date changes | re-evaluate the pending reminder once | Continue from confirmed state | FR-151, AC-333, AC-334 |
| F-11-10 | Guarded outcome | Inline or persistent error | a completed Task has a pending reminder | suppress further delivery | Correct eligible input or request authorized review | FR-151, AC-333, AC-334 |
| F-11-10 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-151, AC-333, AC-334 |
| F-11-11 | Permitted outcome | Inline result | a call is completed | record one attributed activity | Continue from confirmed state | FR-152, AC-335, AC-336 |
| F-11-11 | Guarded outcome | Inline or persistent error | a related Contact is restricted | hide the link and deny unauthorized association | Correct eligible input or request authorized review | FR-152, AC-335, AC-336 |
| F-11-11 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-152, AC-335, AC-336 |
| F-11-12 | Permitted outcome | Inline result | a valid meeting is rescheduled | preserve attribution and update the Calendar view | Continue from confirmed state | FR-153, AC-337, AC-338 |
| F-11-12 | Guarded outcome | Inline or persistent error | end precedes start | reject the change inline | Correct eligible input or request authorized review | FR-153, AC-337, AC-338 |
| F-11-12 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-153, AC-337, AC-338 |
| F-11-13 | Permitted outcome | Inline result | a meeting is displayed on a Timeline | show one attributed entry | Continue from confirmed state | FR-154, AC-339, AC-340 |
| F-11-13 | Guarded outcome | Inline or persistent error | a security audit event is requested | exclude restricted audit details | Correct eligible input or request authorized review | FR-154, AC-339, AC-340 |
| F-11-13 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-154, AC-339, AC-340 |
| F-11-14 | Permitted outcome | Inline result | a user links a permitted Deal | retain the attributed relationship | Continue from confirmed state | FR-155, AC-341, AC-342 |
| F-11-14 | Guarded outcome | Inline or persistent error | the Deal is archived or restricted | refuse new association without exposing details | Correct eligible input or request authorized review | FR-155, AC-341, AC-342 |
| F-11-14 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-155, AC-341, AC-342 |
| F-12-01 | Permitted outcome | Inline result | a user switches to Gregorian | show the same event identities | Continue from confirmed state | FR-156, AC-343, AC-344 |
| F-12-01 | Guarded outcome | Inline or persistent error | a date is invalid | reject the date without shifting events | Correct eligible input or request authorized review | FR-156, AC-343, AC-344 |
| F-12-01 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-156, AC-343, AC-344 |
| F-12-02 | Permitted outcome | Inline result | a user switches to Jalali | show equivalent dates for the same events | Continue from confirmed state | FR-157, AC-345, AC-346 |
| F-12-02 | Guarded outcome | Inline or persistent error | a Jalali date is invalid | request a valid date without conversion guesswork | Correct eligible input or request authorized review | FR-157, AC-345, AC-346 |
| F-12-02 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-157, AC-345, AC-346 |
| F-12-03 | Permitted outcome | Inline result | a user opens the next month | show events intersecting that month | Continue from confirmed state | FR-158, AC-347, AC-348 |
| F-12-03 | Guarded outcome | Inline or persistent error | a restricted event overlaps the month | omit its details and count | Correct eligible input or request authorized review | FR-158, AC-347, AC-348 |
| F-12-03 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-158, AC-347, AC-348 |
| F-12-04 | Permitted outcome | Inline result | a user changes week start | recalculate the displayed interval | Continue from confirmed state | FR-159, AC-349, AC-350 |
| F-12-04 | Guarded outcome | Inline or persistent error | two events overlap | keep both accessible with distinct labels | Correct eligible input or request authorized review | FR-159, AC-349, AC-350 |
| F-12-04 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-159, AC-349, AC-350 |
| F-12-05 | Permitted outcome | Inline result | an event crosses midnight | show its intersecting portions on each day | Continue from confirmed state | FR-160, AC-351, AC-352 |
| F-12-05 | Guarded outcome | Inline or persistent error | an event is restricted | exclude it from the view | Correct eligible input or request authorized review | FR-160, AC-351, AC-352 |
| F-12-05 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-160, AC-351, AC-352 |
| F-12-06 | Permitted outcome | Inline result | a user loads the next interval | append eligible events without duplicates | Continue from confirmed state | FR-161, AC-353, AC-354 |
| F-12-06 | Guarded outcome | Inline or persistent error | a request fails | retain the current list and offer retry | Correct eligible input or request authorized review | FR-161, AC-353, AC-354 |
| F-12-06 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-161, AC-353, AC-354 |
| F-12-07 | Permitted outcome | Inline result | an editor saves a valid timed event | record the confirmed interval once | Continue from confirmed state | FR-162, AC-355, AC-356 |
| F-12-07 | Guarded outcome | Inline or persistent error | a participant is ineligible | reject the association and preserve valid input | Correct eligible input or request authorized review | FR-162, AC-355, AC-356 |
| F-12-07 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-162, AC-355, AC-356 |
| F-12-08 | Permitted outcome | Inline result | an event is moved to an eligible day | confirm the new interval once | Continue from confirmed state | FR-163, AC-357, AC-358 |
| F-12-08 | Guarded outcome | Inline or persistent error | the update conflicts with a newer revision | restore the confirmed interval and request refresh | Correct eligible input or request authorized review | FR-163, AC-357, AC-358 |
| F-12-08 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-163, AC-357, AC-358 |
| F-12-09 | Permitted outcome | Inline result | an editor extends an eligible event | validate the new end and record the change | Continue from confirmed state | FR-164, AC-359, AC-360 |
| F-12-09 | Guarded outcome | Inline or persistent error | the end is before the start | restore the confirmed interval | Correct eligible input or request authorized review | FR-164, AC-359, AC-360 |
| F-12-09 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-164, AC-359, AC-360 |
| F-12-10 | Permitted outcome | Inline result | a category is deactivated | preserve existing event labels and prevent new selection | Continue from confirmed state | FR-165, AC-361, AC-362 |
| F-12-10 | Guarded outcome | Inline or persistent error | an unauthorized user edits a category | deny without changing configuration | Correct eligible input or request authorized review | FR-165, AC-361, AC-362 |
| F-12-10 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-165, AC-361, AC-362 |
| F-12-11 | Permitted outcome | Inline result | a user changes display timezone | show the same timed instant in the new zone | Continue from confirmed state | FR-166, AC-363, AC-364 |
| F-12-11 | Guarded outcome | Inline or persistent error | a local time does not exist | request an explicit valid time | Correct eligible input or request authorized review | FR-166, AC-363, AC-364 |
| F-12-11 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-166, AC-363, AC-364 |
| F-12-12 | Permitted outcome | Inline result | a Meeting appears in Calendar | link to the original Meeting identity | Continue from confirmed state | FR-167, AC-365, AC-366 |
| F-12-12 | Guarded outcome | Inline or persistent error | a Task is inaccessible | omit its Calendar representation | Correct eligible input or request authorized review | FR-167, AC-365, AC-366 |
| F-12-12 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-167, AC-365, AC-366 |


## Phase 02.7 feedback

Proposed scenarios follow STD-021. Passive reads and refreshes do not produce success Toasts.

| Feature | Scenario | Channel | Trigger | Expected | Recovery | References |
| --- | --- | --- | --- | --- | --- | --- |
| F-02-01 | Permitted outcome | Inline result | a user selects a country with eligible Orders | show the chosen currency and scoped value | Continue from confirmed state | FR-168, AC-368, AC-369 |
| F-02-01 | Guarded outcome | Inline or persistent error | a country has no known records | show no data without invented coordinates | Correct eligible input or request authorized review | FR-168, AC-368, AC-369 |
| F-02-01 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-168, AC-368, AC-369 |
| F-02-02 | Permitted outcome | Inline result | an eligible team origin and customer country are known | show one attributed flow | Continue from confirmed state | FR-169, AC-370, AC-371 |
| F-02-02 | Guarded outcome | Inline or persistent error | the origin is unknown | omit the flow and report missing geography | Correct eligible input or request authorized review | FR-169, AC-370, AC-371 |
| F-02-02 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-169, AC-370, AC-371 |
| F-02-03 | Permitted outcome | Inline result | a user selects an eligible metric | show the scoped value and attribution | Continue from confirmed state | FR-170, AC-372, AC-373 |
| F-02-03 | Guarded outcome | Inline or persistent error | the denominator is zero | show unavailable rather than a percentage | Correct eligible input or request authorized review | FR-170, AC-372, AC-373 |
| F-02-03 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-170, AC-372, AC-373 |
| F-02-04 | Permitted outcome | Inline result | a period contains accepted Quotes and confirmed Orders | show separate measures | Continue from confirmed state | FR-171, AC-374, AC-375 |
| F-02-04 | Guarded outcome | Inline or persistent error | currencies differ | group values by currency | Correct eligible input or request authorized review | FR-171, AC-374, AC-375 |
| F-02-04 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-171, AC-374, AC-375 |
| F-02-05 | Permitted outcome | Inline result | two Open Deals have values and probabilities | show the weighted sum by currency | Continue from confirmed state | FR-172, AC-376, AC-377 |
| F-02-05 | Guarded outcome | Inline or persistent error | a Deal has no expected close date | place it in an undated group outside the period forecast | Correct eligible input or request authorized review | FR-172, AC-376, AC-377 |
| F-02-05 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-172, AC-376, AC-377 |
| F-02-06 | Permitted outcome | Inline result | a manager filters a Pipeline | show only eligible Deals by Stage | Continue from confirmed state | FR-173, AC-378, AC-379 |
| F-02-06 | Guarded outcome | Inline or persistent error | a Stage is archived | retain authorized historical attribution without active selection | Correct eligible input or request authorized review | FR-173, AC-378, AC-379 |
| F-02-06 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-173, AC-378, AC-379 |
| F-02-07 | Permitted outcome | Inline result | a Meeting appears in the feed | show one attributed event | Continue from confirmed state | FR-174, AC-380, AC-381 |
| F-02-07 | Guarded outcome | Inline or persistent error | an Audit event is restricted | exclude security audit details | Correct eligible input or request authorized review | FR-174, AC-380, AC-381 |
| F-02-07 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-174, AC-380, AC-381 |
| F-02-08 | Permitted outcome | Inline result | a user selects two permitted teams | show comparable scoped measures | Continue from confirmed state | FR-175, AC-382, AC-383 |
| F-02-08 | Guarded outcome | Inline or persistent error | a team is outside scope | omit its options and totals | Correct eligible input or request authorized review | FR-175, AC-382, AC-383 |
| F-02-08 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-175, AC-382, AC-383 |
| F-02-09 | Permitted outcome | Inline result | a user moves an eligible widget | save the new order once | Continue from confirmed state | FR-176, AC-384, AC-385 |
| F-02-09 | Guarded outcome | Inline or persistent error | a save conflicts | retain the confirmed layout and offer refresh | Correct eligible input or request authorized review | FR-176, AC-384, AC-385 |
| F-02-09 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-176, AC-384, AC-385 |
| F-02-10 | Permitted outcome | Inline result | a widget is resized within its limits | retain the confirmed size | Continue from confirmed state | FR-177, AC-386, AC-387 |
| F-02-10 | Guarded outcome | Inline or persistent error | a size exceeds constraints | reject it and preserve the last valid layout | Correct eligible input or request authorized review | FR-177, AC-386, AC-387 |
| F-02-10 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-177, AC-386, AC-387 |
| F-02-11 | Permitted outcome | Inline result | a user selects a supported metric | render the scoped result | Continue from confirmed state | FR-178, AC-388, AC-389 |
| F-02-11 | Guarded outcome | Inline or persistent error | a restricted metric is selected | refuse and preserve prior configuration | Correct eligible input or request authorized review | FR-178, AC-388, AC-389 |
| F-02-11 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-178, AC-388, AC-389 |
| F-02-12 | Permitted outcome | Inline result | a user opens a saved layout | restore eligible widgets only | Continue from confirmed state | FR-179, AC-390, AC-391 |
| F-02-12 | Guarded outcome | Inline or persistent error | a saved widget is no longer available | recover to a valid layout without granting access | Correct eligible input or request authorized review | FR-179, AC-390, AC-391 |
| F-02-12 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-179, AC-390, AC-391 |
| F-02-13 | Permitted outcome | Inline result | a user selects a custom range | refresh compatible widgets with the same boundaries | Continue from confirmed state | FR-180, AC-392, AC-393 |
| F-02-13 | Guarded outcome | Inline or persistent error | a range is invalid | retain prior range and show validation | Correct eligible input or request authorized review | FR-180, AC-392, AC-393 |
| F-02-13 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-180, AC-392, AC-393 |
| F-13-01 | Permitted outcome | Inline result | a user runs a permitted report | show scoped rows and totals | Continue from confirmed state | FR-181, AC-394, AC-395 |
| F-13-01 | Guarded outcome | Inline or persistent error | a field is restricted | refuse the field without leaking counts | Correct eligible input or request authorized review | FR-181, AC-394, AC-395 |
| F-13-01 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-181, AC-394, AC-395 |
| F-13-02 | Permitted outcome | Inline result | a report compares Quote and Order values | label separate lifecycle measures | Continue from confirmed state | FR-182, AC-396, AC-397 |
| F-13-02 | Guarded outcome | Inline or persistent error | a mixed currency total is requested | group by currency without silent conversion | Correct eligible input or request authorized review | FR-182, AC-396, AC-397 |
| F-13-02 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-182, AC-396, AC-397 |
| F-13-03 | Permitted outcome | Inline result | a cohort has 10 Leads and 3 converted | show 30 percent | Continue from confirmed state | FR-183, AC-398, AC-399 |
| F-13-03 | Guarded outcome | Inline or persistent error | the cohort is empty | show unavailable rate | Correct eligible input or request authorized review | FR-183, AC-398, AC-399 |
| F-13-03 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-183, AC-398, AC-399 |
| F-13-04 | Permitted outcome | Inline result | a period contains three new Companies | count three eligible identities | Continue from confirmed state | FR-184, AC-400, AC-401 |
| F-13-04 | Guarded outcome | Inline or persistent error | a Contact changes Company | do not double-count the Company | Correct eligible input or request authorized review | FR-184, AC-400, AC-401 |
| F-13-04 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-184, AC-400, AC-401 |
| F-13-05 | Permitted outcome | Inline result | a Deal revisits a Stage | apply the labeled distinct-Deal cohort rule | Continue from confirmed state | FR-185, AC-402, AC-403 |
| F-13-05 | Guarded outcome | Inline or persistent error | a transition is missing | mark duration unavailable | Correct eligible input or request authorized review | FR-185, AC-402, AC-403 |
| F-13-05 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-185, AC-402, AC-403 |
| F-13-06 | Permitted outcome | Inline result | a USD Deal of 100 at 60 percent is eligible | show USD 60 weighted value | Continue from confirmed state | FR-186, AC-404, AC-405 |
| F-13-06 | Guarded outcome | Inline or persistent error | a probability is unknown | exclude and disclose missing coverage | Correct eligible input or request authorized review | FR-186, AC-404, AC-405 |
| F-13-06 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-186, AC-404, AC-405 |
| F-13-07 | Permitted outcome | Inline result | a historical event has a team attribution | use that recorded team | Continue from confirmed state | FR-187, AC-406, AC-407 |
| F-13-07 | Guarded outcome | Inline or persistent error | the team is unknown | show an unknown group without guessing | Correct eligible input or request authorized review | FR-187, AC-406, AC-407 |
| F-13-07 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-187, AC-406, AC-407 |
| F-13-08 | Permitted outcome | Inline result | a customer has a known country | include it in the country group | Continue from confirmed state | FR-188, AC-408, AC-409 |
| F-13-08 | Guarded outcome | Inline or persistent error | location is incomplete | retain unknown geography | Correct eligible input or request authorized review | FR-188, AC-408, AC-409 |
| F-13-08 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-188, AC-408, AC-409 |
| F-13-09 | Permitted outcome | Inline result | a user filters by an eligible owner | apply the filter to authorized rows | Continue from confirmed state | FR-189, AC-410, AC-411 |
| F-13-09 | Guarded outcome | Inline or persistent error | a saved filter references a hidden owner | remove or reject it without disclosing identity | Correct eligible input or request authorized review | FR-189, AC-410, AC-411 |
| F-13-09 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-189, AC-410, AC-411 |
| F-13-10 | Permitted outcome | Inline result | a metric moves from 100 to 120 | show change 20 and 20 percent | Continue from confirmed state | FR-190, AC-412, AC-413 |
| F-13-10 | Guarded outcome | Inline or persistent error | the baseline is zero | show absolute change and unavailable percentage | Correct eligible input or request authorized review | FR-190, AC-412, AC-413 |
| F-13-10 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-190, AC-412, AC-413 |
| F-13-11 | Permitted outcome | Inline result | an owner opens a saved report | run under current grants | Continue from confirmed state | FR-191, AC-414, AC-415 |
| F-13-11 | Guarded outcome | Inline or persistent error | a permission was revoked | refuse restricted fields and offer safe editing | Correct eligible input or request authorized review | FR-191, AC-414, AC-415 |
| F-13-11 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-191, AC-414, AC-415 |
| F-13-12 | Permitted outcome | Inline result | an authorized user exports a scoped report | preserve selected period and currency | Continue from confirmed state | FR-192, AC-416, AC-417 |
| F-13-12 | Guarded outcome | Inline or persistent error | a grant is revoked before download | deny the download safely | Correct eligible input or request authorized review | FR-192, AC-416, AC-417 |
| F-13-12 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-192, AC-416, AC-417 |
| F-13-13 | Permitted outcome | Inline result | a user builds a compatible grouped report | preview permitted results with freshness | Continue from confirmed state | FR-193, AC-418, AC-419 |
| F-13-13 | Guarded outcome | Inline or persistent error | a request includes a sensitive field or arbitrary query | reject it without exposing data | Correct eligible input or request authorized review | FR-193, AC-418, AC-419 |
| F-13-13 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-193, AC-418, AC-419 |


## Phase 02.8 feedback

Proposed scenarios follow STD-021. Passive reads and refreshes do not produce success Toasts.

| Feature | Scenario | Channel | Trigger | Expected | Recovery | References |
| --- | --- | --- | --- | --- | --- | --- |
| F-17-01 | Permitted outcome | Inline result | a recipient opens the center | show only eligible notifications | Continue from confirmed state | FR-194, AC-421, AC-422 |
| F-17-01 | Guarded outcome | Inline or persistent error | another user requests the list | deny without revealing counts | Correct eligible input or request authorized review | FR-194, AC-421, AC-422 |
| F-17-01 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-194, AC-421, AC-422 |
| F-17-02 | Permitted outcome | Inline result | a recipient receives an eligible event | show one notification and update the count | Continue from confirmed state | FR-195, AC-423, AC-424 |
| F-17-02 | Guarded outcome | Inline or persistent error | the same event arrives twice | retain one notification without duplicate feedback | Correct eligible input or request authorized review | FR-195, AC-423, AC-424 |
| F-17-02 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-195, AC-423, AC-424 |
| F-17-03 | Permitted outcome | Inline result | a notification becomes read | refresh the authoritative unread count | Continue from confirmed state | FR-196, AC-425, AC-426 |
| F-17-03 | Guarded outcome | Inline or persistent error | a stale update arrives | reconcile rather than decrement twice | Correct eligible input or request authorized review | FR-196, AC-425, AC-426 |
| F-17-03 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-196, AC-425, AC-426 |
| F-17-04 | Permitted outcome | Inline result | a recipient marks an unread item | record read state and time | Continue from confirmed state | FR-197, AC-427, AC-428 |
| F-17-04 | Guarded outcome | Inline or persistent error | another user owns the item | deny without exposing the item | Correct eligible input or request authorized review | FR-197, AC-427, AC-428 |
| F-17-04 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-197, AC-427, AC-428 |
| F-17-05 | Permitted outcome | Inline result | a recipient confirms mark all | mark eligible items at the cutoff | Continue from confirmed state | FR-198, AC-429, AC-430 |
| F-17-05 | Guarded outcome | Inline or persistent error | a new notification arrives afterward | retain its unread state | Correct eligible input or request authorized review | FR-198, AC-429, AC-430 |
| F-17-05 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-198, AC-429, AC-430 |
| F-17-06 | Permitted outcome | Inline result | a recipient filters unread items | show matching eligible items | Continue from confirmed state | FR-199, AC-431, AC-432 |
| F-17-06 | Guarded outcome | Inline or persistent error | a category is restricted | do not reveal restricted options | Correct eligible input or request authorized review | FR-199, AC-431, AC-432 |
| F-17-06 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-199, AC-431, AC-432 |
| F-17-07 | Permitted outcome | Inline result | a user disables optional reminders | apply the preference to future eligible delivery | Continue from confirmed state | FR-200, AC-433, AC-434 |
| F-17-07 | Guarded outcome | Inline or persistent error | a user disables mandatory security notices | refuse the change | Correct eligible input or request authorized review | FR-200, AC-433, AC-434 |
| F-17-07 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-200, AC-433, AC-434 |
| F-17-08 | Permitted outcome | Inline result | a recipient opens an accessible target | navigate to the authorized record | Continue from confirmed state | FR-201, AC-435, AC-436 |
| F-17-08 | Guarded outcome | Inline or persistent error | access has been revoked | show a safe unavailable target | Correct eligible input or request authorized review | FR-201, AC-435, AC-436 |
| F-17-08 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-201, AC-435, AC-436 |
| F-17-09 | Permitted outcome | Inline result | a session reconnects after interruption | restore current eligible state without duplicates | Continue from confirmed state | FR-202, AC-437, AC-438 |
| F-17-09 | Guarded outcome | Inline or persistent error | the session expired | stop delivery and require authentication | Correct eligible input or request authorized review | FR-202, AC-437, AC-438 |
| F-17-09 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-202, AC-437, AC-438 |
| F-18-01 | Permitted outcome | Inline result | an auditor filters an eligible period | show only permitted events and counts | Continue from confirmed state | FR-203, AC-439, AC-440 |
| F-18-01 | Guarded outcome | Inline or persistent error | a user lacks audit authority | deny without revealing records | Correct eligible input or request authorized review | FR-203, AC-439, AC-440 |
| F-18-01 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-203, AC-439, AC-440 |
| F-18-02 | Permitted outcome | Inline result | an actor has been deactivated | preserve permitted historical attribution | Continue from confirmed state | FR-204, AC-441, AC-442 |
| F-18-02 | Guarded outcome | Inline or persistent error | actor identity was unavailable | show unknown without inventing a user | Correct eligible input or request authorized review | FR-204, AC-441, AC-442 |
| F-18-02 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-204, AC-441, AC-442 |
| F-18-03 | Permitted outcome | Inline result | an auditor filters a role change | show matching authorized events | Continue from confirmed state | FR-205, AC-443, AC-444 |
| F-18-03 | Guarded outcome | Inline or persistent error | an unknown action is submitted | reject the invalid filter safely | Correct eligible input or request authorized review | FR-205, AC-443, AC-444 |
| F-18-03 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-205, AC-443, AC-444 |
| F-18-04 | Permitted outcome | Inline result | a resource is archived | show permitted historical attribution | Continue from confirmed state | FR-206, AC-445, AC-446 |
| F-18-04 | Guarded outcome | Inline or persistent error | the live resource is restricted | omit its live details | Correct eligible input or request authorized review | FR-206, AC-445, AC-446 |
| F-18-04 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-206, AC-445, AC-446 |
| F-18-05 | Permitted outcome | Inline result | an authorized auditor reviews a sensitive change | show permitted change details | Continue from confirmed state | FR-207, AC-447, AC-448 |
| F-18-05 | Guarded outcome | Inline or persistent error | a secret was involved | omit secret values | Correct eligible input or request authorized review | FR-207, AC-447, AC-448 |
| F-18-05 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-207, AC-447, AC-448 |
| F-18-06 | Permitted outcome | Inline result | a permitted field changed | show attributed prior and resulting values | Continue from confirmed state | FR-208, AC-449, AC-450 |
| F-18-06 | Guarded outcome | Inline or persistent error | a credential changed | show the action without credential values | Correct eligible input or request authorized review | FR-208, AC-449, AC-450 |
| F-18-06 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-208, AC-449, AC-450 |
| F-18-07 | Permitted outcome | Inline result | an auditor changes display timezone | show the same instant in the new zone | Continue from confirmed state | FR-209, AC-451, AC-452 |
| F-18-07 | Guarded outcome | Inline or persistent error | a timestamp is unknown | show unavailable without fabricating a time | Correct eligible input or request authorized review | FR-209, AC-451, AC-452 |
| F-18-07 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-209, AC-451, AC-452 |
| F-18-08 | Permitted outcome | Inline result | an authorized auditor reviews failed authentication | show redacted event context | Continue from confirmed state | FR-210, AC-453, AC-454 |
| F-18-08 | Guarded outcome | Inline or persistent error | a general viewer requests security events | deny without revealing counts | Correct eligible input or request authorized review | FR-210, AC-453, AC-454 |
| F-18-08 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-210, AC-453, AC-454 |
| F-18-09 | Permitted outcome | Inline result | an auditor selects an action and date | show the intersected authorized events | Continue from confirmed state | FR-211, AC-455, AC-456 |
| F-18-09 | Guarded outcome | Inline or persistent error | a saved actor filter is no longer eligible | refuse or remove it without disclosure | Correct eligible input or request authorized review | FR-211, AC-455, AC-456 |
| F-18-09 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-211, AC-455, AC-456 |
| F-18-10 | Permitted outcome | Inline result | an authorized auditor exports selected events | include only permitted fields and record the export | Continue from confirmed state | FR-212, AC-457, AC-458 |
| F-18-10 | Guarded outcome | Inline or persistent error | export authority is revoked | deny the download safely | Correct eligible input or request authorized review | FR-212, AC-457, AC-458 |
| F-18-10 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-212, AC-457, AC-458 |
| F-18-11 | Permitted outcome | Inline result | an auditor opens an event | show read-only permitted data | Continue from confirmed state | FR-213, AC-459, AC-460 |
| F-18-11 | Guarded outcome | Inline or persistent error | an ordinary edit is requested | refuse without altering history | Correct eligible input or request authorized review | FR-213, AC-459, AC-460 |
| F-18-11 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-213, AC-459, AC-460 |


## Phase 02.9 feedback

Proposed scenarios follow STD-021. Passive reads and refreshes do not produce success Toasts.

| Feature | Scenario | Channel | Trigger | Expected | Recovery | References |
| --- | --- | --- | --- | --- | --- | --- |
| F-19-01 | Permitted outcome | Inline result | an authorized administrator updates the display identity | record attributed settings change | Continue from confirmed state | FR-214, AC-462, AC-463 |
| F-19-01 | Guarded outcome | Inline or persistent error | a user lacks configuration authority | deny without changing organization settings | Correct eligible input or request authorized review | FR-214, AC-462, AC-463 |
| F-19-01 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-214, AC-462, AC-463 |
| F-19-02 | Permitted outcome | Inline result | a user resets a preference | restore the current organization default | Continue from confirmed state | FR-215, AC-464, AC-465 |
| F-19-02 | Guarded outcome | Inline or persistent error | a user attempts to override mandatory policy | retain the enforced policy | Correct eligible input or request authorized review | FR-215, AC-464, AC-465 |
| F-19-02 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-215, AC-464, AC-465 |
| F-19-03 | Permitted outcome | Inline result | a user selects System | follow the current system preference | Continue from confirmed state | FR-216, AC-466, AC-467 |
| F-19-03 | Guarded outcome | Inline or persistent error | a saved theme is invalid | recover to the organization default | Correct eligible input or request authorized review | FR-216, AC-466, AC-467 |
| F-19-03 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-216, AC-466, AC-467 |
| F-19-04 | Permitted outcome | Inline result | a user selects Persian | show RTL localized labels | Continue from confirmed state | FR-217, AC-468, AC-469 |
| F-19-04 | Guarded outcome | Inline or persistent error | a label includes an SKU | preserve the original SKU | Correct eligible input or request authorized review | FR-217, AC-468, AC-469 |
| F-19-04 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-217, AC-468, AC-469 |
| F-19-05 | Permitted outcome | Inline result | a user selects Jalali display | format dates without changing business values | Continue from confirmed state | FR-218, AC-470, AC-471 |
| F-19-05 | Guarded outcome | Inline or persistent error | a preference is invalid | retain a valid default and explain the issue | Correct eligible input or request authorized review | FR-218, AC-470, AC-471 |
| F-19-05 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-218, AC-470, AC-471 |
| F-19-06 | Permitted outcome | Inline result | an administrator changes the default currency | apply it to eligible new work | Continue from confirmed state | FR-219, AC-472, AC-473 |
| F-19-06 | Guarded outcome | Inline or persistent error | an existing document uses a retired currency | preserve its historical currency | Correct eligible input or request authorized review | FR-219, AC-472, AC-473 |
| F-19-06 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-219, AC-472, AC-473 |
| F-19-07 | Permitted outcome | Inline result | a user changes display timezone | show the same instant in the new zone | Continue from confirmed state | FR-220, AC-474, AC-475 |
| F-19-07 | Guarded outcome | Inline or persistent error | an all-day date is displayed | keep the original date | Correct eligible input or request authorized review | FR-220, AC-474, AC-475 |
| F-19-07 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-220, AC-474, AC-475 |
| F-19-08 | Permitted outcome | Inline result | an administrator opens configuration | check the specific Pipeline grant | Continue from confirmed state | FR-221, AC-476, AC-477 |
| F-19-08 | Guarded outcome | Inline or persistent error | an active Stage has unresolved Deals | block archive until authorized resolution | Correct eligible input or request authorized review | FR-221, AC-476, AC-477 |
| F-19-08 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-221, AC-476, AC-477 |
| F-19-09 | Permitted outcome | Inline result | an authorized editor deactivates a field | retain historical values and exclude new entry | Continue from confirmed state | FR-222, AC-478, AC-479 |
| F-19-09 | Guarded outcome | Inline or persistent error | a field type changes incompatibly | require reviewed migration before applying | Correct eligible input or request authorized review | FR-222, AC-478, AC-479 |
| F-19-09 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-222, AC-478, AC-479 |
| F-19-10 | Permitted outcome | Inline result | an editor archives a tag | preserve historical associations | Continue from confirmed state | FR-223, AC-480, AC-481 |
| F-19-10 | Guarded outcome | Inline or persistent error | two labels collide within scope | request explicit resolution without automatic merge | Correct eligible input or request authorized review | FR-223, AC-480, AC-481 |
| F-19-10 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-223, AC-480, AC-481 |
| F-19-11 | Permitted outcome | Inline result | an administrator changes an optional default | apply the validated default to future delivery | Continue from confirmed state | FR-224, AC-482, AC-483 |
| F-19-11 | Guarded outcome | Inline or persistent error | a mandatory category is disabled | deny the change | Correct eligible input or request authorized review | FR-224, AC-482, AC-483 |
| F-19-11 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-224, AC-482, AC-483 |
| F-19-12 | Permitted outcome | Inline result | an authorized administrator reviews session policy | show only approved configurable values | Continue from confirmed state | FR-225, AC-484, AC-485 |
| F-19-12 | Guarded outcome | Inline or persistent error | a change would remove recovery authority | reject the change and preserve the safeguard | Correct eligible input or request authorized review | FR-225, AC-484, AC-485 |
| F-19-12 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-225, AC-484, AC-485 |
| F-20-01 | Permitted outcome | Inline result | a user edits their display name | save valid changes with attribution | Continue from confirmed state | FR-226, AC-486, AC-487 |
| F-20-01 | Guarded outcome | Inline or persistent error | a profile request includes role changes | reject protected fields | Correct eligible input or request authorized review | FR-226, AC-486, AC-487 |
| F-20-01 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-226, AC-486, AC-487 |
| F-20-02 | Permitted outcome | Inline result | a user removes their avatar | show the default fallback | Continue from confirmed state | FR-227, AC-488, AC-489 |
| F-20-02 | Guarded outcome | Inline or persistent error | an image is invalid | reject it without replacing the prior image | Correct eligible input or request authorized review | FR-227, AC-488, AC-489 |
| F-20-02 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-227, AC-488, AC-489 |
| F-20-03 | Permitted outcome | Inline result | a user changes a valid password | apply the approved credential and session policy | Continue from confirmed state | FR-228, AC-490, AC-491 |
| F-20-03 | Guarded outcome | Inline or persistent error | the current credential is invalid | show safe validation without exposing secrets | Correct eligible input or request authorized review | FR-228, AC-490, AC-491 |
| F-20-03 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-228, AC-490, AC-491 |
| F-20-04 | Permitted outcome | Inline result | a user chooses English | restore English across sessions | Continue from confirmed state | FR-229, AC-492, AC-493 |
| F-20-04 | Guarded outcome | Inline or persistent error | the preference is unsupported | retain the valid default | Correct eligible input or request authorized review | FR-229, AC-492, AC-493 |
| F-20-04 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-229, AC-492, AC-493 |
| F-20-05 | Permitted outcome | Inline result | a user selects Dark | apply the shared Dark theme | Continue from confirmed state | FR-230, AC-494, AC-495 |
| F-20-05 | Guarded outcome | Inline or persistent error | a stored preference is invalid | recover to the default | Correct eligible input or request authorized review | FR-230, AC-494, AC-495 |
| F-20-05 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-230, AC-494, AC-495 |
| F-20-06 | Permitted outcome | Inline result | a user chooses a valid zone | show timed events in that zone | Continue from confirmed state | FR-231, AC-496, AC-497 |
| F-20-06 | Guarded outcome | Inline or persistent error | a zone is invalid | reject the preference change | Correct eligible input or request authorized review | FR-231, AC-496, AC-497 |
| F-20-06 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-231, AC-496, AC-497 |
| F-20-07 | Permitted outcome | Inline result | a user resets their layout | restore eligible default widgets | Continue from confirmed state | FR-232, AC-498, AC-499 |
| F-20-07 | Guarded outcome | Inline or persistent error | a saved widget is restricted | omit its data and recover safely | Correct eligible input or request authorized review | FR-232, AC-498, AC-499 |
| F-20-07 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-232, AC-498, AC-499 |
| F-20-08 | Permitted outcome | Inline result | a user revokes another eligible session | require confirmation and show the confirmed result | Continue from confirmed state | FR-233, AC-500, AC-501 |
| F-20-08 | Guarded outcome | Inline or persistent error | a session is not owned by the user | deny without revealing details | Correct eligible input or request authorized review | FR-233, AC-500, AC-501 |
| F-20-08 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-233, AC-500, AC-501 |
| F-20-09 | Permitted outcome | Inline result | a user disables optional reminders | apply future eligible delivery rules | Continue from confirmed state | FR-234, AC-502, AC-503 |
| F-20-09 | Guarded outcome | Inline or persistent error | a user disables mandatory security events | refuse the change | Correct eligible input or request authorized review | FR-234, AC-502, AC-503 |
| F-20-09 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-234, AC-502, AC-503 |
| F-21-01 | Permitted outcome | Inline result | a user searches a Persian name | show only eligible matching records | Continue from confirmed state | FR-235, AC-504, AC-505 |
| F-21-01 | Guarded outcome | Inline or persistent error | a hidden record matches | exclude its name and count | Correct eligible input or request authorized review | FR-235, AC-504, AC-505 |
| F-21-01 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-235, AC-504, AC-505 |
| F-21-02 | Permitted outcome | Inline result | a user selects an eligible command | recheck access and open its workflow | Continue from confirmed state | FR-236, AC-506, AC-507 |
| F-21-02 | Guarded outcome | Inline or persistent error | permission is revoked before execution | deny safely and refresh commands | Correct eligible input or request authorized review | FR-236, AC-506, AC-507 |
| F-21-02 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-236, AC-506, AC-507 |
| F-21-03 | Permitted outcome | Inline result | a user activates a navigation shortcut | open the eligible destination | Continue from confirmed state | FR-237, AC-508, AC-509 |
| F-21-03 | Guarded outcome | Inline or persistent error | focus is in a text field | preserve ordinary text entry | Correct eligible input or request authorized review | FR-237, AC-508, AC-509 |
| F-21-03 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-237, AC-508, AC-509 |
| F-21-04 | Permitted outcome | Inline result | a user favorites a permitted Deal | show the reference for that user | Continue from confirmed state | FR-238, AC-510, AC-511 |
| F-21-04 | Guarded outcome | Inline or persistent error | access is revoked | hide restricted details | Correct eligible input or request authorized review | FR-238, AC-510, AC-511 |
| F-21-04 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-238, AC-510, AC-511 |
| F-21-05 | Permitted outcome | Inline result | a user revisits a record | move its reference to the latest position | Continue from confirmed state | FR-239, AC-512, AC-513 |
| F-21-05 | Guarded outcome | Inline or persistent error | a record is deleted | omit its details without restoring access | Correct eligible input or request authorized review | FR-239, AC-512, AC-513 |
| F-21-05 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-239, AC-512, AC-513 |
| F-21-06 | Permitted outcome | Inline result | a user opens a permitted detail | show eligible ancestors | Continue from confirmed state | FR-240, AC-514, AC-515 |
| F-21-06 | Guarded outcome | Inline or persistent error | an ancestor is restricted | show a safe nonidentifying label | Correct eligible input or request authorized review | FR-240, AC-514, AC-515 |
| F-21-06 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-240, AC-514, AC-515 |
| F-21-07 | Permitted outcome | Inline result | a user creates a permitted Contact | use the authoritative Contact validation | Continue from confirmed state | FR-241, AC-516, AC-517 |
| F-21-07 | Guarded outcome | Inline or persistent error | the parent is restricted | deny association without exposing it | Correct eligible input or request authorized review | FR-241, AC-516, AC-517 |
| F-21-07 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-241, AC-516, AC-517 |
| F-21-08 | Permitted outcome | Inline result | a user selects a team filter | apply it only to compatible views | Continue from confirmed state | FR-242, AC-518, AC-519 |
| F-21-08 | Guarded outcome | Inline or persistent error | a saved filter references a hidden team | remove or reject it without disclosing identity | Correct eligible input or request authorized review | FR-242, AC-518, AC-519 |
| F-21-08 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-242, AC-518, AC-519 |
| F-21-09 | Permitted outcome | Inline result | a user opens a Deal action menu | show eligible actions only | Continue from confirmed state | FR-243, AC-520, AC-521 |
| F-21-09 | Guarded outcome | Inline or persistent error | an action becomes unauthorized | deny execution and refresh available actions | Correct eligible input or request authorized review | FR-243, AC-520, AC-521 |
| F-21-09 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-243, AC-520, AC-521 |
| F-22-01 | Permitted outcome | Inline result | a valid Contact CSV is previewed | show eligible rows and conflicts before confirmation | Continue from confirmed state | FR-244, AC-522, AC-523 |
| F-22-01 | Guarded outcome | Inline or persistent error | a malformed file is submitted | reject the file with a safe error | Correct eligible input or request authorized review | FR-244, AC-522, AC-523 |
| F-22-01 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-244, AC-522, AC-523 |
| F-22-02 | Permitted outcome | Inline result | a supported worksheet is selected | preview permitted rows | Continue from confirmed state | FR-245, AC-524, AC-525 |
| F-22-02 | Guarded outcome | Inline or persistent error | a macro-containing file is submitted | reject it under the proposed file policy | Correct eligible input or request authorized review | FR-245, AC-524, AC-525 |
| F-22-02 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-245, AC-524, AC-525 |
| F-22-03 | Permitted outcome | Inline result | a user maps a required display name | validate the mapped value | Continue from confirmed state | FR-246, AC-526, AC-527 |
| F-22-03 | Guarded outcome | Inline or persistent error | two columns map to one protected field | reject the mapping | Correct eligible input or request authorized review | FR-246, AC-526, AC-527 |
| F-22-03 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-246, AC-526, AC-527 |
| F-22-04 | Permitted outcome | Inline result | a row has an eligible owner | mark it valid for preview | Continue from confirmed state | FR-247, AC-528, AC-529 |
| F-22-04 | Guarded outcome | Inline or persistent error | a row assigns a protected role | reject the row without changing roles | Correct eligible input or request authorized review | FR-247, AC-528, AC-529 |
| F-22-04 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-247, AC-528, AC-529 |
| F-22-05 | Permitted outcome | Inline result | a user confirms a current preview | process only authorized eligible rows | Continue from confirmed state | FR-248, AC-530, AC-531 |
| F-22-05 | Guarded outcome | Inline or persistent error | a source record changed | require refreshed validation | Correct eligible input or request authorized review | FR-248, AC-530, AC-531 |
| F-22-05 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-248, AC-530, AC-531 |
| F-22-06 | Permitted outcome | Inline result | an authorized user chooses skip | preserve the existing record | Continue from confirmed state | FR-249, AC-532, AC-533 |
| F-22-06 | Guarded outcome | Inline or persistent error | a hidden match is detected | show a safe warning without identity | Correct eligible input or request authorized review | FR-249, AC-532, AC-533 |
| F-22-06 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-249, AC-532, AC-533 |
| F-22-07 | Permitted outcome | Inline result | a job partly succeeds | report safe counts and failed rows | Continue from confirmed state | FR-250, AC-534, AC-535 |
| F-22-07 | Guarded outcome | Inline or persistent error | an error contains a secret | redact it from the report | Correct eligible input or request authorized review | FR-250, AC-534, AC-535 |
| F-22-07 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-250, AC-534, AC-535 |
| F-22-08 | Permitted outcome | Inline result | a user exports permitted rows | include only authorized fields | Continue from confirmed state | FR-251, AC-536, AC-537 |
| F-22-08 | Guarded outcome | Inline or persistent error | a value begins with a formula trigger | neutralize it safely | Correct eligible input or request authorized review | FR-251, AC-536, AC-537 |
| F-22-08 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-251, AC-536, AC-537 |
| F-22-09 | Permitted outcome | Inline result | a user exports a scoped dataset | preserve permitted typed values | Continue from confirmed state | FR-252, AC-538, AC-539 |
| F-22-09 | Guarded outcome | Inline or persistent error | download access is revoked | deny the download | Correct eligible input or request authorized review | FR-252, AC-538, AC-539 |
| F-22-09 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-252, AC-538, AC-539 |
| F-22-10 | Permitted outcome | Inline result | a user exports an issued Quote | use the selected historical version | Continue from confirmed state | FR-253, AC-540, AC-541 |
| F-22-10 | Guarded outcome | Inline or persistent error | the requested version is restricted | deny without disclosing details | Correct eligible input or request authorized review | FR-253, AC-540, AC-541 |
| F-22-10 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-253, AC-540, AC-541 |
| F-22-11 | Permitted outcome | Inline result | a user selects all matching permitted rows | export only the authorized population | Continue from confirmed state | FR-254, AC-542, AC-543 |
| F-22-11 | Guarded outcome | Inline or persistent error | a field is restricted | omit or reject it with safe feedback | Correct eligible input or request authorized review | FR-254, AC-542, AC-543 |
| F-22-11 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-254, AC-542, AC-543 |
| F-22-12 | Permitted outcome | Inline result | a user reviews their eligible job | show its attributed outcome | Continue from confirmed state | FR-255, AC-544, AC-545 |
| F-22-12 | Guarded outcome | Inline or persistent error | another user's job is restricted | deny without revealing details | Correct eligible input or request authorized review | FR-255, AC-544, AC-545 |
| F-22-12 | Interrupted request | Persistent status | A mutation response is unavailable | Do not claim success or confirmed failure | Reconcile before retry, passive reads may be refreshed | FR-255, AC-544, AC-545 |


## Cross-domain recovery and confirmation

| Feature | Scenario | Channel | Trigger | Expected | Recovery | References |
| --- | --- | --- | --- | --- | --- | --- |
| F-11-07 | Assignment confirmed | Toast | Eligible reassignment confirmed | Show confirmed assignment | Open permitted Task | FR-148, AC-327, AC-328 |
| F-11-09 | Occurrence conflict | Persistent status | Series revision changed | Keep confirmed occurrence and prevent duplication | Refresh series before retry | FR-150, AC-331, AC-332 |
| F-12-08 | Move rejected | Inline error | Calendar move fails validation | Restore confirmed interval | Choose a valid interval | FR-163, AC-357, AC-358 |
| F-02-02 | Reduced motion | Accessible static view | Reduced motion enabled | Show equivalent labeled geographic data | Select a permitted country | FR-169, AC-370, AC-371 |
| F-02-12 | Layout save conflict | Persistent banner | A newer layout exists | Retain confirmed layout | Refresh and review changes | FR-179, AC-390, AC-391 |
| F-13-10 | Zero baseline | Inline information | Comparison baseline is zero | Show absolute change and unavailable percentage | Choose a compatible period | FR-190, AC-412, AC-413 |
| F-17-02 | Connection lost | Persistent banner | Delivery is interrupted | Show disconnected status | Reconnect and reconcile current state | FR-195, AC-423, AC-424 |
| F-17-05 | Mark all cutoff | Inline result | New notification arrives after cutoff | Keep the new notification unread | Refresh the authoritative count | FR-198, AC-429, AC-430 |
| F-18-10 | Export denied | Form error | Audit export permission is revoked | Deny download and redact details | Request authorized review | FR-212, AC-457, AC-458 |
| F-19-09 | Migration required | Persistent banner | A field type changes incompatibly | Preserve historical values | Review migration | FR-222, AC-478, AC-479 |
| F-22-05 | Partial import | Persistent summary | Independent rows have mixed outcomes | Show authorized counts and failed rows | Retry only unresolved rows | FR-248, AC-530, AC-531 |
| F-22-11 | Download denied | Inline denial | Export authority is revoked | Do not expose the file | Request current authorization | FR-254, AC-542, AC-543 |

## Final policy boundaries

PD-027 governs valid missed reminder and notification recovery, audit redaction, settings precedence, partial import outcomes and export eligibility. Keep inline validation, persistent uncertain-outcome guidance, optional confirmed-success Toasts, Notification Center and Audit Log distinct. Individual scenarios remain Proposed.
