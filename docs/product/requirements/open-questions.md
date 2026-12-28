# Open requirements questions

Status · OQ-001 through OQ-020 were approved by the Product Owner in the Phase 02.3 instructions. Original questions and options are retained as decision history. OQ-021 through OQ-040 were approved in Phase 02.4. OQ-044–046 and OQ-070–072 were approved under PD-028. OQ-091 through OQ-112 were approved in the final requirements instructions. Other unresolved questions remain open. No approval date was supplied.

Blocking applies to the dependent policy or implementation. Resolved policy does not settle technical implementation details.

## OQ-001 · System roles and protection

**Context** — Which candidate roles should be fixed and which may be customized?

**Related features** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09, F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11.

**Historical options** — 1. Core administrative and sales roles fixed; evaluate Account Manager separately · 2. All non-recovery roles custom.

**Historical recommendation** — Option 1. A smaller fixed set reduces privilege complexity.

**Security** — Protected recovery authority needs strict controls.

**Business** — Avoid unsupported support workflows.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Seven fixed system roles: Super Admin, Administrator, Sales Manager, Sales Representative, Account Manager, Analyst and Viewer. Custom roles remain supported. Support Agent was evaluated and rejected for current scope. Protect system roles from unauthorized modification and deletion. Exact grants remain separately reviewable.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 5 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-002 · Multiple roles

**Context** — Should users hold multiple roles and how are grants combined?

**Related features** — F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08.

**Historical options** — 1. Union eligible records per action and resource · 2. Single role per user.

**Historical recommendation** — Option 1. Per-action union supports combined duties.

**Security** — Never promote a narrow action using another grant.

**Business** — More flexible assignments require clear previews.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Users may hold multiple roles. Combine positive grants independently per resource and action. Removing a role removes only its grants unless another valid grant independently provides access.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 6 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-003 · Team membership

**Context** — May a user belong to multiple teams?

**Related features** — F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08.

**Historical options** — 1. Allow multiple active memberships · 2. Limit to one team.

**Historical recommendation** — Option 1. Multiple memberships support cross-team work.

**Security** — Only explicitly granted team scopes count.

**Business** — Managers need clear membership history.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Multiple team memberships are permitted. Prevent duplicates and validate user and team eligibility. Membership alone grants no team permissions.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 7 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-004 · Primary team

**Context** — Does a primary team confer access?

**Related features** — F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08.

**Historical options** — 1. Optional preference without access grants · 2. Use primary team for scope.

**Historical recommendation** — Option 1. A preference avoids hidden grants.

**Security** — Implicit access would enlarge scope.

**Business** — A primary team may simplify assignment.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — An optional primary team may provide preferences and defaults. It must reference an eligible membership and must not independently expand authorization.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 8 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-005 · Manager authority

**Context** — What authority does a team manager receive?

**Related features** — F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08.

**Historical options** — 1. Explicit permission and team grant · 2. Automatic management of team.

**Historical recommendation** — Option 1. Explicit grants keep authority reviewable.

**Security** — Membership alone should not grant administrative power.

**Business** — Managers may need delegated membership management.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Team manager designation requires explicit permission for each action, subject to Data Scope, delegation and administrative safeguards.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 9 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-006 · Ownership and assigned scope

**Context** — Is Assigned a separate scope from Own?

**Related features** — F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08.

**Historical options** — 1. Keep distinct relationship rules · 2. Treat assignments as ownership.

**Historical recommendation** — Option 1. Separate relationships preserve meaning.

**Security** — Conflation can expose unrelated records.

**Business** — Future domain owners must define assignment semantics.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — None means no effective grant, not an explicit deny. Own uses ownership, Assigned uses assignment, Team uses authorized teams for the action, and Organization uses eligible records in the single organization. Apply only meaningful scopes per resource.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 10 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-007 · Scope combination and denies

**Context** — How should conflicting scoped grants be resolved?

**Related features** — F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08.

**Historical options** — 1. Union per action without explicit denies · 2. Introduce deny precedence.

**Historical recommendation** — Option 1. Union is easier to explain.

**Security** — Never combine maximum scope across actions.

**Business** — Deny precedence would complicate review.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Union eligible record sets for the same resource and action. Default deny when no grant applies. No explicit deny precedence or global maximum scope is introduced.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 11 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-008 · Delegation

**Context** — Which administrators may delegate which grants?

**Related features** — F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11.

**Historical options** — 1. Explicit delegable grant boundaries · 2. Allow only central administrators.

**Historical recommendation** — Option 1. Explicit boundaries support limited administration.

**Security** — Role management alone must not grant arbitrary power.

**Business** — Central-only administration increases workload.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Explicit delegation boundaries govern role, permission, scope and membership changes. Prevent self-escalation and bypass through bulk operations or imports.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 12 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-009 · Recovery authority

**Context** — How is the last effective recovery administrator protected and recovered?

**Related features** — F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11.

**Historical options** — 1. Reject changes removing last authority; document controlled recovery · 2. Provide separate emergency recovery authority.

**Historical recommendation** — Option 1. Avoid accidental lockout.

**Security** — Recovery must not create an unprotected bypass.

**Business** — Operational ownership needs approval.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Protect the last active account with effective administrative recovery authority across suspension, deactivation, role removal, permission and scope changes, including concurrent operations. Role name alone is insufficient.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 13 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-010 · Removal and privacy

**Context** — How should referenced users be removed?

**Related features** — F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11.

**Historical options** — 1. Deactivate by default; review separate anonymization · 2. Allow deletion under defined restrictions.

**Historical recommendation** — Option 1. Preserve attribution.

**Security** — Privacy requirements may require controlled redaction.

**Business** — Active ownership needs reassignment decisions.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Deactivation is the default operational removal. Preserve historical ownership and audit attribution. Hard deletion and privacy anonymization require separate explicit rules and authorization. No silent cascading deletion.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 14 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-011 · Account states

**Context** — Are suspension and deactivation distinct?

**Related features** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09, F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11.

**Historical options** — 1. Distinguish reversible suspension from deactivation · 2. Use one inactive state.

**Historical recommendation** — Option 1. Distinct states clarify intent.

**Security** — Both must prevent access.

**Business** — Reactivation authority and history need definition.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Use Pending Activation, Active, Suspended and Deactivated. Keep invitation, session, lockout, rate-limit and UI states separate. Suspended and deactivated accounts lose protected access. Reactivation requires authorization and eligibility checks.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 15 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-012 · Invitation policy

**Context** — How long do invitations last and what does resend do?

**Related features** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09, F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11.

**Historical options** — 1. Expire and replace previous credential on resend · 2. Keep existing unexpired invitation.

**Historical recommendation** — Option 1. Replacement reduces credential ambiguity.

**Security** — All superseded credentials must be invalidated under replacement.

**Business** — Recipients may need a fresh invitation.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Initial invitation validity is 72 hours, single-use. Resend invalidates the previous credential. Revoked, expired and consumed credentials cannot be reused. Concurrent acceptance cannot duplicate accounts or activation. Duration remains subject to later security review.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 16 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-013 · Password policy

**Context** — What password acceptance and failed-attempt policies apply?

**Related features** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09.

**Historical options** — 1. Set reviewed length and rate limits after security review · 2. Use alternate reviewed policies.

**Historical recommendation** — Option 1. Avoid arbitrary thresholds.

**Security** — Protect against guessing and account enumeration.

**Business** — Recovery must remain usable.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Minimum 15 characters for single-factor passwords, maximum supported length at least 64. No arbitrary character-class rules or silent truncation. Reject common, compromised or blocklisted passwords. No periodic changes without security reason. Confirm where appropriate, support secure changes and appropriate session revocation. Technical parameters await security design.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 17 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-014 · Recovery credentials

**Context** — What expiry and delivery apply to reset credentials?

**Related features** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09.

**Historical options** — 1. Short-lived single-use recovery through an approved local delivery process · 2. Alternative verified delivery process.

**Historical recommendation** — Option 1. Single-use recovery limits replay.

**Security** — No secret exposure or mandatory paid email.

**Business** — Delivery availability affects recovery.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Reset credentials expire after 30 minutes and are single-use. Reject expired, invalid, revoked and consumed credentials. Prevent enumeration and secret logging. Handle sessions securely. Mandatory revocation after recovery remains a technical security decision.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 18 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-015 · Session policy

**Context** — What lifetime, idle timeout, persistence and concurrent session limits apply?

**Related features** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09, F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11.

**Historical options** — 1. Bound idle and absolute lifetimes with explicit persistence · 2. Stricter single-session policy.

**Historical recommendation** — Option 1. Balance security and usability.

**Security** — Revocation must override persistence.

**Business** — Limits affect shared devices and convenience.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Idle timeout 30 minutes, ordinary absolute lifetime 12 hours. Remember Me permits at most 30 days of remembered authentication with controls, never an uninterrupted privileged session. Multiple sessions, listing, individual revocation, all-device logout and appropriate expiry warnings are supported. Suspension and deactivation revoke access. Current permissions apply to subsequent decisions. Security architecture must reconcile renewal, reauthentication and sensitive actions.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 19 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-016 · MFA scope

**Context** — Is MFA required in a future scope change?

**Related features** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09.

**Historical options** — 1. Defer pending explicit scope approval · 2. Propose MFA for privileged users.

**Historical recommendation** — Option 1. Current catalog does not establish MFA.

**Security** — Privileged access warrants evaluation.

**Business** — Adds enrollment and recovery work.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Non-blocking for current scope. A scope expansion requires explicit approval.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — MFA and 2FA are deferred from initial implementation. Keep architecture extensible. Review privileged-account production readiness separately.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 20 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-017 · Invitation delivery

**Context** — How will invitations be delivered locally and in production?

**Related features** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09, F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11.

**Historical options** — 1. Approve a controlled local delivery flow and separately review production · 2. Evaluate another authorized delivery channel.

**Historical recommendation** — Option 1. Delivery is undecided.

**Security** — Credentials must reach only intended recipients.

**Business** — No paid service is mandatory.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Support secure local invitation and password recovery delivery in development. Local sandbox or controlled delivery and approved production SMTP/provider remain implementation candidates. No paid external service is mandatory. Never expose secrets through public endpoints, ordinary logs or unauthorized interfaces.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 21 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-018 · Authorization refresh

**Context** — When must active sessions reflect permission or membership changes?

**Related features** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09, F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08.

**Historical options** — 1. Enforce current grants on every protected decision · 2. Use bounded refresh with explicit revocation checks.

**Historical recommendation** — Option 1. Current grants reduce stale access.

**Security** — Revocation cannot leave sensitive writes authorized.

**Business** — Fresh checks may increase work.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Server decisions must use current effective access. Changes apply to subsequent decisions without requiring login. Caches and snapshots must support revocation and sensitive data isolation. Preserve RISK-005.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 22 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-019 · Sensitive confirmation

**Context** — Which sensitive operations require additional confirmation?

**Related features** — F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08.

**Historical options** — 1. Confirm high-impact changes with current authority checks · 2. Confirm all administrative changes.

**Historical recommendation** — Option 1. Focus friction on consequential actions.

**Security** — Confirmation never substitutes for authorization.

**Business** — Extra prompts can slow administration.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Blocking for final policy and dependent implementation.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Confirm high-impact operations including privileged role and scope changes, deactivation, role deletion, team archiving, all-session revocation, destructive bulk actions and high-impact security changes. Ordinary edits need no universal confirmation. Authorization remains mandatory. Reauthentication awaits security design.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 23 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-020 · Feedback and recovery

**Context** — How should ambiguous outcomes and administrative recovery be presented?

**Related features** — F-01-01, F-01-02, F-01-03, F-01-04, F-01-05, F-01-06, F-01-07, F-01-08, F-01-09, F-14-01, F-14-02, F-14-03, F-14-04, F-14-05, F-14-06, F-14-07, F-14-08, F-14-09, F-14-10, F-14-11, F-15-01, F-15-02, F-15-03, F-15-04, F-15-05, F-15-06, F-15-07, F-15-08, F-15-09, F-15-10, F-15-11, F-16-01, F-16-02, F-16-03, F-16-04, F-16-05, F-16-06, F-16-07, F-16-08.

**Historical options** — 1. Persistent safe status with explicit recheck before retry · 2. Require manual review for all uncertain outcomes.

**Historical recommendation** — Option 1. Avoid duplicate mutations.

**Security** — Do not expose tokens or account existence.

**Business** — Recovery needs clear next steps.

**Authority** — Product Owner, with Technical Lead review.
**Classification** — Non-blocking for current scope. Detailed presentation is reviewed with the Design System.
**Target** — Approved policy integrated in Phase 02.3.
**Approved answer** — Communicate uncertain outcomes without claiming success or failure. Reconcile where possible, allow safe retry after checks and prevent duplicates. Apply across CRM.

**Approval provenance** — Product Owner, Phase 02.3 instructions, sections 24 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-021 · Session security details

**Context** — Determine mandatory session revocation after password recovery, remembered-session renewal, sensitive-action reauthentication and failed-attempt thresholds. Approved product lifetimes remain fixed.

**Related features** — F-01-01, F-01-04, F-01-05, F-01-06.

**Historical options** — 1. Require revocation of other sessions after recovery and review renewal controls · 2. Define an alternative risk-reviewed revocation policy.

**Historical recommendation** — Require revocation of other sessions after recovery and review renewal controls. Limits compromised session reuse.

**Security** — Security architecture must reconcile ordinary and remembered lifetimes.

**Business** — Recovery usability and privileged actions need review.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Security architecture.
**Approved answer** — Successful password recovery MUST revoke all previously active sessions and Remember Me credentials, require fresh authentication and consume the recovery credential. Preserve secure audit attribution without secrets. Renewal and failed-attempt thresholds remain technical security decisions.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 5 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-022 · Contact required fields

**Context** — Which fields are required to identify a contact?

**Related features** — F-03-03.

**Historical options** — 1. Require a displayable name, allow optional business contact details · 2. Require name and a reachable business channel.

**Historical recommendation** — Require a displayable name, allow optional business contact details. Avoid collecting unnecessary personal data.

**Security** — Avoid collecting unnecessary personal data.

**Business** — Some contacts may lack a business email.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — Contacts require a non-empty valid display name and one eligible active owner at creation. Email, phone, last name, company and other profile fields are optional unless a specific workflow requires them. Preserve original multilingual names and distinguish identity from display-name equality.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 6 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-023 · Company required fields

**Context** — Which company fields are mandatory?

**Related features** — F-04-03.

**Historical options** — 1. Require a display name and owner, allow optional business details · 2. Require a legal name and country.

**Historical recommendation** — Require a display name and owner, allow optional business details. Minimize unnecessary data collection.

**Security** — Minimize unnecessary data collection.

**Business** — International company information varies.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — Companies require a non-empty valid display name and one eligible active owner at creation. Legal name, website, country, industry, employee count and other fields are optional. Display names are not globally unique.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 7 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-024 · Company association cardinality

**Context** — How many current companies may a contact have?

**Related features** — F-03-06, F-04-07.

**Historical options** — 1. Allow zero or one primary company and retain association history · 2. Allow multiple current company relationships.

**Historical recommendation** — Allow zero or one primary company and retain association history. Keep access independent of association.

**Security** — Keep access independent of association.

**Business** — Multiple affiliations need additional interaction rules.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — A Contact has zero or one current primary Company and a Company may have many Contacts. Preserve historical links and independent Contacts. Changing a link MUST NOT rewrite historical Deals, Quotes or Orders.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 8 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-025 · Ownership and assignment

**Context** — Are ownerless records and multiple assignees permitted?

**Related features** — F-03-07, F-04-11.

**Historical options** — 1. Require one active owner and allow one optional assignee · 2. Allow ownerless records and multiple assignees.

**Historical recommendation** — Require one active owner and allow one optional assignee. Explicit responsibility limits orphaned records.

**Security** — Explicit responsibility limits orphaned records.

**Business** — Shared work may require reassignment.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — Each Contact and Company has one active eligible owner at assignment and one optional independent assigned user. Preserve inactive-owner history, identify records for authorized remediation and never silently transfer or delete them. Keep creator, owner, assignee, team and historical actor distinct.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 9 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-026 · Transfer policy

**Context** — How should ownership and team transfers be authorized?

**Related features** — F-03-07, F-04-11.

**Historical options** — 1. Require source and destination eligibility and preserve history · 2. Allow centralized transfer by designated administrators.

**Historical recommendation** — Require source and destination eligibility and preserve history. Prevent scope escalation.

**Security** — Prevent scope escalation.

**Business** — Cross-team transfer may need delegated approval.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — Transfer requires current source access, explicit transfer authority, eligible destination owner and team, delegation checks and audit attribution. Related ownership MUST NOT cascade.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 10 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-027 · Archive dependencies

**Context** — How should active relationships affect archiving?

**Related features** — F-03-04, F-04-03.

**Historical options** — 1. Archive without cascading and block new work until eligible · 2. Block archive while active dependencies exist.

**Historical recommendation** — Archive without cascading and block new work until eligible. Preserve commercial history and access checks.

**Security** — Preserve commercial history and access checks.

**Business** — Open work needs owner review.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — Archive and restore are non-destructive. Preserve relationships, commercial history, audit attribution and authorized reporting. Distinguish archived records and restrict new relationships by default. Company archive does not archive Contacts. Exceptions require explicit policy.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 11 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-028 · Deletion and retention

**Context** — When may customer records be permanently deleted?

**Related features** — F-03-03, F-04-03.

**Historical options** — 1. Restrict to explicitly authorized unreferenced records under retention policy · 2. Defer permanent deletion until privacy rules are approved.

**Historical recommendation** — Restrict to explicitly authorized unreferenced records under retention policy. Prevent accidental loss of historical records.

**Security** — Prevent accidental loss of historical records.

**Business** — Privacy requests need a separate process.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — Permanent deletion requires explicit permission, confirmation, dependency eligibility, retention policy, audit attribution and historical safeguards. Disable it until retention and dependency policies exist. Never cascade commercial deletion. Retention durations and anonymization remain open.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 12 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-029 · Duplicate matching and override

**Context** — How should probable matches and overrides be handled?

**Related features** — F-03-12, F-04-03.

**Historical options** — 1. Warn on combined signals and allow authorized reasoned override · 2. Block strong matches pending review.

**Historical recommendation** — Warn on combined signals and allow authorized reasoned override. Avoid revealing inaccessible matches.

**Security** — Avoid revealing inaccessible matches.

**Business** — Shared email and domains can produce false positives.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — Use exact and potential matching signals, permission-safe warnings and explicitly authorized overrides with audit attribution. Preserve shared channels and archived matches. Do not reveal hidden identities, counts or details, automatically merge, or treat matching email, phone, name or domain as definitive identity.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 13 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-030 · Segments

**Context** — Which segment semantics are required?

**Related features** — F-03-08.

**Historical options** — 1. Start with static membership and defer dynamic rules · 2. Support saved dynamic rules with reviewed access.

**Historical recommendation** — Start with static membership and defer dynamic rules. Counts must respect record access.

**Security** — Counts must respect record access.

**Business** — Dynamic rules increase maintenance and freshness work.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Non-blocking for initial scope; resolve before the dependent capability is finalized.
**Target** — Phase 02.3 review.
**Approved answer** — Static Segments with authorized manual membership are the initial direction. Dynamic Segments require separate evaluation. Tags and Segments remain distinct.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 14 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-031 · Note visibility and editing

**Context** — What note visibility and edit rules apply?

**Related features** — F-03-09.

**Historical options** — 1. Inherit contact access and restrict edits to authorized authors or moderators · 2. Support independent note audiences.

**Historical recommendation** — Inherit contact access and restrict edits to authorized authors or moderators. Prevent sensitive note disclosure.

**Security** — Prevent sensitive note disclosure.

**Business** — Independent audiences add review complexity.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — Note access requires current parent authorization, applicable Note permissions, Data Scope and record eligibility. Independent private audiences and sharing are outside initial scope.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 15 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-032 · Attachment policy

**Context** — What file categories, limits and retention apply?

**Related features** — F-03-05, F-03-09.

**Historical options** — 1. Approve a restricted category and size policy after security review · 2. Defer attachments until a separate security review.

**Historical recommendation** — Approve a restricted category and size policy after security review. Validate files and restrict access throughout retention.

**Security** — Validate files and restrict access throughout retention.

**Business** — Limits affect usability and storage costs.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — Attachment capability remains in scope. Architecture and security design determine categories, size and count limits, content validation, secure storage and download, unsafe content, interruptions, orphan cleanup, retention and sensitive data protection. No provider is selected.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 16 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-033 · Industry taxonomy

**Context** — Which classification taxonomy should be used?

**Related features** — F-04-04.

**Historical options** — 1. Use stable locally managed identifiers with unknown and other · 2. Adopt a reviewed external taxonomy.

**Historical recommendation** — Use stable locally managed identifiers with unknown and other. Avoid untrusted label injection.

**Security** — Avoid untrusted label injection.

**Business** — Taxonomy mapping affects reporting continuity.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Non-blocking for initial scope; resolve before the dependent capability is finalized.
**Target** — Phase 02.3 review.
**Approved answer** — Use an internal industry taxonomy with stable identifiers and localized English and Persian labels. Label changes preserve reporting. Custom values and taxonomy lifecycle require separate evaluation. Do not adopt an external taxonomy without review.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 17 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-034 · Company size

**Context** — What is the size source and classification?

**Related features** — F-04-05.

**Historical options** — 1. Store optional employee count and derive reviewed ranges · 2. Record a manually selected size band.

**Historical recommendation** — Store optional employee count and derive reviewed ranges. Avoid unnecessary personal information.

**Security** — Avoid unnecessary personal information.

**Business** — Ranges require approval for consistent reports.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Non-blocking for initial scope; resolve before the dependent capability is finalized.
**Target** — Phase 02.3 review.
**Approved answer** — Support exact employee count, derived range, approximate range when count is unknown, and Unknown. Prevent contradictory count and range. Candidate boundaries are Micro 1–9, Small 10–49, Medium 50–249, Large 250–999 and Enterprise 1000 or more. Boundaries remain candidates pending review.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 18 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-035 · Geography

**Context** — Which geographic values are required?

**Related features** — F-04-06.

**Historical options** — 1. Use optional country and region identifiers with city and address as needed · 2. Require country for all companies.

**Historical recommendation** — Use optional country and region identifiers with city and address as needed. Avoid precise location without purpose.

**Security** — Avoid precise location without purpose.

**Business** — Missing geography limits map coverage.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Non-blocking for initial scope; resolve before the dependent capability is finalized.
**Target** — Phase 02.3 review.
**Approved answer** — Geography is optional. Use stable standardized identifiers where applicable and preserve canonical values separately from localized labels. Support unknown geography. Do not fabricate coordinates or infer precision without a valid source. Preserve Global Sales Map dependencies.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 19 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-036 · Revenue metrics

**Context** — Which commercial values appear in the overview?

**Related features** — F-04-09.

**Historical options** — 1. Show distinct authorized won, pipeline, quote and order values by currency · 2. Defer financial summaries until commercial definitions are approved.

**Historical recommendation** — Show distinct authorized won, pipeline, quote and order values by currency. Filter underlying records and prevent double counting.

**Security** — Filter underlying records and prevent double counting.

**Business** — Accounting and conversion remain outside this phase.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Non-blocking for initial scope; resolve before the dependent capability is finalized.
**Target** — Phase 02.3 review.
**Approved answer** — Keep Open Pipeline Value, Won Deal Value, Quote Value and Order Value distinct. Avoid summing overlapping lifecycle measures or equating won value with collected payments. Exact commercial and analytics definitions remain future work.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 20 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-037 · Bulk outcomes

**Context** — Should bulk actions be atomic or per-record?

**Related features** — F-03-13, F-04-12.

**Historical options** — 1. Authorize each record and report partial outcomes · 2. Require all eligible records to succeed together.

**Historical recommendation** — Authorize each record and report partial outcomes. Never bypass individual authorization.

**Security** — Never bypass individual authorization.

**Business** — Partial outcomes need reconciliation and safe retry.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — Authorize and validate every record independently. Support partial success for independent operations and all-or-nothing behavior where business invariants require it. Report selected, eligible, successful and failed counts with safe details. Confirm as appropriate, audit, reconcile uncertainty and retry only outstanding work.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 21 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-038 · Import duplicates

**Context** — How should contact import handle duplicates?

**Related features** — F-03-14.

**Historical options** — 1. Preview and reject or explicitly resolve flagged rows before import · 2. Allow authorized overrides with recorded reasons.

**Historical recommendation** — Preview and reject or explicitly resolve flagged rows before import. Prevent hidden-record disclosure and unintended updates.

**Security** — Prevent hidden-record disclosure and unintended updates.

**Business** — Review adds effort for large files.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — Require preview, column mapping, validation, duplicate detection and explicit resolution. Authorize creation and updates separately. Existing records MUST NOT be silently overwritten. Updates require explicit selection and permission. Report errors safely. Shared import/export remains Phase 02.9.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 22 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-039 · Export fields

**Context** — Which fields may be exported?

**Related features** — F-03-14.

**Historical options** — 1. Use an explicit authorized field allowlist and current record grants · 2. Restrict export to a smaller fixed business field set.

**Historical recommendation** — Use an explicit authorized field allowlist and current record grants. Prevent sensitive field leakage and formula injection.

**Security** — Prevent sensitive field leakage and formula injection.

**Business** — A narrower export may limit reporting.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — All export formats MUST respect current effective permissions, Data Scope, authorized selection, field allowlists and sensitive information restrictions. Export cannot bypass access controls.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 23 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-040 · Customer grants

**Context** — Which roles receive customer operations?

**Related features** — F-03-01, F-03-03, F-04-01, F-04-03.

**Historical options** — 1. Review least-privilege action-specific grants in the matrix · 2. Limit initial write grants to designated administrators.

**Historical recommendation** — Review least-privilege action-specific grants in the matrix. Keep scope and delegation independent.

**Security** — Keep scope and delegation independent.

**Business** — Sales teams need appropriate operational access.

**Authority** — Product Owner, with Technical Lead and security review.
**Classification** — Blocking for final dependent policy and implementation.
**Target** — Phase 02.3 review.
**Approved answer** — Extend role grants incrementally with least privilege and default deny. Preserve seven approved system roles, custom roles and multiple-role support. Comprehensive review occurs in Phase 02.11. Individual grants remain proposed.

**Approval provenance** — Product Owner instructions, Phase 02.4, sections 24 and 25. Approval date not supplied.

**Status** — Approved.

## OQ-041 · Session security design

**Context** — How should remembered authentication renew, failed-attempt limits operate and sensitive actions reauthenticate?

**Related features** — F-01-01, F-01-04, F-01-05, F-01-06.

**Options** — 1. Security design should evaluate controls within approved lifetimes · 2. Evaluate stricter reauthentication for privileged actions.

**Recommended** — Option 1. Protect privileged sessions while respecting mandatory revocation.

**Security** — Protect privileged sessions while respecting mandatory revocation.

**Business** — Additional prompts affect usability.

**Authority** — Security architecture.
**Classification** — Blocking for dependent design or policy.
**Target** — Security architecture.
**Status** — Open.

## OQ-042 · Customer retention and anonymization

**Context** — What dependency and retention rules permit permanent deletion or privacy anonymization?

**Related features** — F-03-03, F-04-03.

**Options** — 1. Keep deletion disabled until retention and dependency policies are approved · 2. Define a separately authorized privacy remediation process.

**Recommended** — Option 1. Prevent irreversible loss of commercial history.

**Security** — Prevent irreversible loss of commercial history.

**Business** — Privacy requests need an accountable process.

**Authority** — Product Owner and privacy review.
**Classification** — Blocking for dependent design or policy.
**Target** — Dependent requirements review.
**Status** — Open.

## OQ-043 · Attachment security design

**Context** — Which file categories, size and count limits, validation, storage, unsafe content and retention controls are appropriate?

**Related features** — F-03-05, F-03-09.

**Options** — 1. Evaluate controls in security and architecture design · 2. Restrict initial supported categories after risk review.

**Recommended** — Option 1. Protect sensitive content and interrupted uploads.

**Security** — Protect sensitive content and interrupted uploads.

**Business** — Limits affect usability and storage.

**Authority** — Security architecture.
**Classification** — Blocking for dependent design or policy.
**Target** — Security architecture.
**Status** — Open.

## OQ-044 · Company size thresholds

**Context** — Which boundaries should map employee counts to size bands?

**Related features** — F-04-05.

**Historical options** — 1. Review candidate bands 1–9, 10–49, 50–249, 250–999 and 1000+ · 2. Use alternative reviewed ranges.

**Historical recommendation** — Option 1. Keep Unknown distinct and prevent contradictions.

**Security** — Keep Unknown distinct and prevent contradictions.

**Business** — Consistent reporting requires stable boundaries.

**Authority** — Product Owner.
**Classification** — Non-blocking for initial specification.
**Target** — Dependent requirements review.
**Approved answer** — Product Owner policy follows.

Approved internal CRM classification:

| Category | Employee Count |
|---|---:|
| Non-employer | 0 |
| Micro | 1–9 |
| Small | 10–49 |
| Medium | 50–249 |
| Large | 250–999 |
| Enterprise | 1,000 or more |
| Unknown | Unknown |

Requirements:

- Support an exact employee count when available.
- Support an approximate category when an exact count is unavailable.
- Derive the category from the exact count when available.
- Prevent contradictory exact-count and category values.
- Preserve the distinction between exact, approximate, and unknown information.
- Use stable classification identities with localized labels.
- Do not represent this classification as a statutory or jurisdiction-specific legal definition.

OQ-113 resolves known zero as Non-employer. Zero remains distinct from Unknown and Micro.

**Approval provenance** — Product Owner, final closure instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-045 · Note editing policy

**Context** — Who may edit or remove a note and how should edits be retained?

**Related features** — F-03-09.

**Historical options** — 1. Authorize authors or explicitly privileged moderators with history · 2. Restrict edits to authors with separate removal authority.

**Historical recommendation** — Option 1. Protect attribution and parent access.

**Security** — Protect attribution and parent access.

**Business** — Moderation needs review.

**Authority** — Product Owner.
**Classification** — Non-blocking for initial specification.
**Target** — Dependent requirements review.
**Approved answer** — Product Owner policy follows.

Approved policy:

- The original author may edit a Note when current authorization and parent-record access permit.
- Editing another user's Note requires an independent permission.
- Current parent-record access must always be checked.
- Preserve original author and creation time.
- Preserve editor, edit time, and previous versions.
- Do not silently overwrite historical content.
- Note removal must follow the established authorization, archive, retention, and audit policies.
- Historical Note versions remain permission-aware.
- Retention and anonymization remain subject to the responsible legal and privacy review.

Distinguish business Note history from general Audit Logs.

**Approval provenance** — Product Owner, final closure instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-046 · Duplicate matching detail

**Context** — How should strong and possible matches be ranked and overrides reviewed?

**Related features** — F-03-12, F-04-03.

**Historical options** — 1. Review combined signals with authorized reasoned override · 2. Require review of strong candidates before creation.

**Historical recommendation** — Option 1. Avoid hidden identity disclosure.

**Security** — Avoid hidden identity disclosure.

**Business** — Shared channels can produce false positives.

**Authority** — Product Owner with security review.
**Classification** — Non-blocking for initial specification.
**Target** — Dependent requirements review.
**Approved answer** — Product Owner policy follows.

Approved policy:

Use Exact Matching and Similarity Matching.

Initial matching signals:

Contacts:

- Email.
- Phone.
- Name combined with Company.

Companies:

- Domain.
- Registration identifier.
- Name combined with Country.

Leads:

- Email.
- Phone.
- Name combined with Company.

Requirements:

- Duplicate detection produces a warning.
- Authorized users may override the warning with an explicit reason.
- No automatic merge.
- No automatic overwrite.
- No automatic ownership transfer.
- No disclosure of inaccessible records.
- No unauthorized existence, count, or identity disclosure.
- Shared contact details are not automatically proof of duplicate identity.
- Preserve the distinction between a matching candidate and a confirmed duplicate.
- Support the established import and Lead Conversion workflows.
- Record authorized override outcomes where required.

Normalization, similarity algorithms, thresholds, matching infrastructure, and concurrency mechanisms must be addressed in the appropriate technical phases.

Do not claim that heuristic matching guarantees uniqueness.

**Approval provenance** — Product Owner, final closure instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-047 · Lead identity and responsibility

**Context** — Some leads lack a contact channel.

**Related features** — F-05-01, F-05-02, F-05-06.

**Historical options** — 1. Require a display name and eligible owner, with optional channels and independent assignee · 2. Require a business channel as well.

**Historical recommendation** — Option 1.

**Security** — Minimize personal information and prevent orphaned work.

**Business** — Some leads lack a contact channel.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Require a valid non-empty display name and eligible owner. Email, phone and Company remain optional unless a specific workflow requires them. Display names do not establish identity.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-048 · Lead source taxonomy

**Context** — Source configuration affects acquisition reporting.

**Related features** — F-05-03, F-05-12.

**Historical options** — 1. Start with internal stable source identifiers and Other and Unknown · 2. Adopt a reviewed external taxonomy.

**Historical recommendation** — Option 1.

**Security** — Preserve historical attribution and localized labels.

**Business** — Source configuration affects acquisition reporting.

**Authority** — Product Owner.

**Classification** — Non-blocking for initial specification.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Use an internally managed taxonomy with stable identifiers, Persian and English labels, authorized configuration, historical attribution and inactive-source handling. Initial values remain configurable. No external marketing integration is required.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-049 · Lead lifecycle and qualification

**Context** — A lightweight qualification review supports sales readiness.

**Related features** — F-05-04, F-05-07, F-05-08.

**Historical options** — 1. Use New, Contacted, In Qualification, Qualified, Disqualified and Converted with explicit qualification and reasoned requalification · 2. Use a smaller lifecycle with separate qualification results.

**Historical recommendation** — Option 1.

**Security** — Keep scoring independent of approval.

**Business** — A lightweight qualification review supports sales readiness.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Use New, Contacted, In Qualification, Qualified, Disqualified and Converted. Permit controlled requalification. Converted Leads cannot return to ordinary editing without a separately approved correction policy. Status, Score and Qualification are distinct.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-050 · Rule-based scoring

**Context** — Weights, bands and recalculation require business review.

**Related features** — F-05-05, F-05-12.

**Historical options** — 1. Review a bounded 0–100 explainable score with versioned weights, missing values neutral and separately authorized overrides · 2. Use unbounded rule totals without bands.

**Historical recommendation** — Option 1.

**Security** — Avoid sensitive attributes and opaque scoring.

**Business** — Weights, bands and recalculation require business review.

**Authority** — Product Owner with security review.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Use explainable rule-based scores from 0 to 100 with configurable rules, explanations, versions, recalculation and attribution. High scores cannot qualify Leads. Weights, bands, evaluation details and overrides remain open. No machine learning or external scoring.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-051 · Conversion policy

**Context** — Reversal and field conflicts require explicit policy.

**Related features** — F-05-07, F-05-08, F-05-10.

**Historical options** — 1. Require qualification and a created or linked Contact, allow optional Company and Deal, preserve history and require one business outcome · 2. Allow conversion without a Contact after explicit review.

**Historical recommendation** — Option 1.

**Security** — Prevent duplicate and partially authorized outcomes.

**Business** — Reversal and field conflicts require explicit policy.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Conversion requires qualification and a created or linked authorized Contact. Company and Deal are optional. Independently authorize each creation, association and update. Preserve existing customer data and ownership. Prevent duplicate success and produce an atomic or equivalent consistent outcome.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-052 · Sales duplicate handling

**Context** — Shared channels can create false positives.

**Related features** — F-05-09, F-05-08.

**Historical options** — 1. Use permission-safe combined signals with authorized reasoned override and no automatic merge · 2. Require review of strong candidates before conversion.

**Historical recommendation** — Option 1.

**Security** — Protect hidden customer identities.

**Business** — Shared channels can create false positives.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Use permission-safe duplicate warnings and explicit authorized overrides. Validate identity independently, record attribution and handle false positives. Never automatically merge or infer identity from matching channels.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-053 · Deal minimum and customer links

**Context** — Direct creation remains possible without a Lead.

**Related features** — F-06-03, F-06-07.

**Historical options** — 1. Require title, owner, active pipeline and open stage plus at least one Contact or Company · 2. Allow a Deal without customer links under controlled eligibility.

**Historical recommendation** — Option 1.

**Security** — Validate each linked record independently.

**Business** — Direct creation remains possible without a Lead.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Require at least one valid Contact or Company relationship, with both allowed. Require title, eligible owner, Pipeline and Stage. Direct Deal creation is allowed. Remaining field ambiguity stays open for review.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-054 · Deal value and currency

**Context** — Pricing and tax remain Phase 02.5.

**Related features** — F-06-04, F-06-08.

**Historical options** — 1. Use explicit estimated value and currency as source of truth with product references informational · 2. Derive value from reviewed product estimates.

**Historical recommendation** — Option 1.

**Security** — Prevent silent repricing and incompatible currency sums.

**Business** — Pricing and tax remain Phase 02.5.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Deal Value is an independently maintained estimated commercial amount. Catalog changes cannot reprice it. Preserve historical values and distinguish product reference, Quote, Order and collected payment amounts. It is not an accounting entry.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-055 · Deal probability

**Context** — Override persistence across movement requires review.

**Related features** — F-06-05, F-07-06.

**Historical options** — 1. Default open probability to Stage value, allow authorized reasoned override and use 100 or 0 for Won or Lost · 2. Use Stage defaults without manual override.

**Historical recommendation** — Option 1.

**Security** — Keep effective probability independent of Lead Score.

**Business** — Override persistence across movement requires review.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Use Stage defaults for open Deal probability and authorized attributed overrides. Preserve source, effective value, validation and history independently of Lead Score. Won is 100% and Lost is 0%.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-056 · Closing dates

**Context** — Forecast coverage depends on dates.

**Related features** — F-06-06, F-06-11.

**Historical options** — 1. Allow optional date-only expected close on open Deals and record actual closure time separately · 2. Require expected date before progression.

**Historical recommendation** — Option 1.

**Security** — Avoid automatic closure and timezone shifts.

**Business** — Forecast coverage depends on dates.

**Authority** — Product Owner.

**Classification** — Non-blocking for initial specification.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Expected Closing Date is optional by default and may be required by authorized Stage configuration. Never fabricate dates or automatically close overdue Deals. Distinguish actual closure and support Gregorian and Jalali display.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-057 · Outcomes and reopening

**Context** — Commercial documents remain unchanged.

**Related features** — F-06-11, F-06-12, F-06-13.

**Historical options** — 1. Use Open, Won and Lost with required Lost Reason, authorized reasoned reopening and immutable prior outcomes · 2. Restrict reopening to a separate correction process.

**Historical recommendation** — Option 1.

**Security** — Prevent contradictory terminal stages and outcomes.

**Business** — Commercial documents remain unchanged.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Use Open, Won and Lost. Lost requires a reason. Reopening requires permission, valid destination, reason and attribution. Preserve commercial documents. Won does not automatically create Orders or collected revenue.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-058 · Deal retention

**Context** — Deletion policy depends on retention decisions.

**Related features** — F-06-03, F-06-14.

**Historical options** — 1. Use non-destructive archive with restricted deletion pending retention rules · 2. Allow explicit eligible deletion after dependency review.

**Historical recommendation** — Option 1.

**Security** — Preserve commercial and transition history.

**Business** — Deletion policy depends on retention decisions.

**Authority** — Product Owner and privacy review.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Archive by default. Permanent deletion requires explicit permission, dependency eligibility, approved retention, confirmation, historical integrity and audit. Keep deletion disabled until retention policies exist. Never cascade-delete commercial records.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-059 · Product references

**Context** — Commercial pricing remains future work.

**Related features** — F-06-08, F-06-04.

**Historical options** — 1. Use eligible product or service references with quantity and historical price context, without automatic repricing · 2. Defer price context to commercial documents.

**Historical recommendation** — Option 1.

**Security** — Check product access and deactivation.

**Business** — Commercial pricing remains future work.

**Authority** — Product Owner.

**Classification** — Non-blocking for initial specification.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Preserve historical Product and Service price information on Deals. Catalog changes cannot rewrite it. Deal references remain distinct from Quote and Order lines and independently maintained Deal Value.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-060 · Pipeline access

**Context** — Team-specific configuration adds administration.

**Related features** — F-07-01, F-07-08.

**Historical options** — 1. Allow organization pipelines with explicit team applicability and independent Deal grants · 2. Limit initial pipelines to organization-wide availability.

**Historical recommendation** — Option 1.

**Security** — Pipeline visibility cannot grant Deal access.

**Business** — Team-specific configuration adds administration.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Require explicit Pipeline access and configurable team applicability within one organization. Deal access remains independent. Never infer organization-wide visibility.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-061 · Stage categories

**Context** — Terminal cardinality affects reporting and configuration.

**Related features** — F-07-02, F-07-07.

**Historical options** — 1. Require at least one Open, one Won and one Lost stage per active pipeline with stable identifiers · 2. Allow multiple terminal stages per category.

**Historical recommendation** — Option 1.

**Security** — Prevent impossible or contradictory outcomes.

**Business** — Terminal cardinality affects reporting and configuration.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Every active Pipeline requires at least one Open Stage, exactly one Won Stage and exactly one Lost Stage. Preserve stable identifiers. Category determines outcome independently of names, colors and order.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-062 · Transitions and transfers

**Context** — Flexible movement needs explicit validation policy.

**Related features** — F-07-04, F-07-07, F-06-11.

**Historical options** — 1. Allow guarded movement between eligible stages and explicit destination pipeline and stage with confirmation · 2. Restrict movement to configured adjacent transitions.

**Historical recommendation** — Option 1.

**Security** — Check current permissions, required fields and terminal guards.

**Business** — Flexible movement needs explicit validation policy.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Allow authorized forward, backward and skipped movement when destination rules pass. Validate current source and destination access, data and Stage rules. Terminal movement requires closure guards. Preserve attributed history.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-063 · Stage probability changes

**Context** — Existing open values may diverge from new defaults.

**Related features** — F-07-06, F-06-05.

**Historical options** — 1. Apply new defaults to future moves while preserving recorded overrides and historical snapshots · 2. Recalculate existing open Deals after reviewed confirmation.

**Historical recommendation** — Option 1.

**Security** — Avoid unexpected forecast changes.

**Business** — Existing open values may diverge from new defaults.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Stage default probability changes apply to subsequent Stage entries. Existing Deal probabilities, overrides and historical values are preserved. Recalculation requires an explicit authorized operation and defined policy. Override behavior on later movement remains open.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-064 · Pipeline and stage retirement

**Context** — Migration needs review and attribution.

**Related features** — F-07-01, F-07-02, F-07-08.

**Historical options** — 1. Archive only after active dependencies and defaults are resolved, preserve historical references · 2. Provide explicit authorized migration before archive.

**Historical recommendation** — Option 1.

**Security** — Prevent orphaned Deals and invalid terminal configurations.

**Business** — Migration needs review and attribution.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Before archiving a Pipeline or Stage, resolve active dependencies or explicitly move Deals to eligible destinations under authorization. Preserve historical references and transition history, and maintain terminal invariants.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-065 · Board ordering and interaction

**Context** — Persistent ordering adds conflict and accessibility rules.

**Related features** — F-07-03, F-07-04, F-07-13.

**Historical options** — 1. Use derived card sorting and confirmed movement with keyboard alternatives · 2. Evaluate persistent manual ordering and optimistic feedback.

**Historical recommendation** — Option 1.

**Security** — Reconcile interrupted movement before claiming success.

**Business** — Persistent ordering adds conflict and accessibility rules.

**Authority** — Product Owner and UX review.

**Classification** — Non-blocking for initial specification.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Use derived sorting for initial Kanban card ordering. Drag and Drop controls Stage movement only. Persistent manual card ordering is outside initial scope. Preserve equivalent keyboard movement.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-066 · Sales metrics and cohorts

**Context** — Rates need consistent date and reopened-deal treatment.

**Related features** — F-05-12, F-06-04, F-07-12.

**Historical options** — 1. Use explicit event cohorts, currency-separated values and permission-filtered populations · 2. Defer rates until historical event definitions are approved.

**Historical recommendation** — Option 1.

**Security** — Avoid leaking aggregate records or mixing currencies.

**Business** — Rates need consistent date and reopened-deal treatment.

**Authority** — Product Owner with analytics review.

**Classification** — Blocking for dependent policy approval.

**Target** — Product Owner review of Phase 02.4.

**Approved policy** — Define metric population, cohort, date attribution, time window, numerator, denominator, outcome treatment and permission scope. Keep currencies and commercial measures distinct. Detailed analytics remain with Phase 02.7.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-067 · Sales permission assignments

**Context** — Role policy needs cross-module review.

**Related features** — F-05-06, F-06-09, F-07-08.

**Historical options** — 1. Review least-privilege grants incrementally and finalize cross-module assignments in Phase 02.11 · 2. Restrict initial writes to designated sales administrators.

**Historical recommendation** — Option 1.

**Security** — No bulk or pipeline grant bypasses record permissions.

**Business** — Role policy needs cross-module review.

**Authority** — Product Owner.

**Classification** — Blocking for dependent policy approval.

**Target** — Phase 02.11.

**Approved policy** — Develop grants incrementally with least privilege, default deny, action-specific scope, Own and Assigned distinction, delegation, seven system roles, custom roles and multiple roles. Comprehensive review remains Phase 02.11. Individual grants remain proposed.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.

## OQ-068 · Conversion and movement recovery design

**Context** — Technical design must preserve user-visible outcomes.

**Related features** — F-05-08, F-07-04, F-07-13.

**Historical options** — 1. Design atomic business conversion and idempotent reconciliation of uncertain operations · 2. Evaluate alternative technical coordination with equivalent invariants.

**Historical recommendation** — Option 1.

**Security** — Prevent duplicate conversions and stale authorization.

**Business** — Technical design must preserve user-visible outcomes.

**Authority** — Technical architecture and security.

**Classification** — Blocking for dependent policy approval.

**Target** — Technical architecture.

**Approved policy** — Sensitive business operations require unique, consistent and recoverable outcomes, duplicate submission prevention, uncertain-result reconciliation, safe retry, concurrency safeguards and historical integrity. Technical mechanisms remain deferred to architecture.

**Approval provenance** — Product Owner, Phase 02.5 instructions, sections 5–26. Approval date not supplied. See PD-025.

**Status** — Approved.


## OQ-069 · Recovery coordination mechanism

**Context** — Select architecture and security mechanisms for unique operations, concurrency, reconciliation and safe retry.

**Related features** — F-05-08, F-07-04, F-07-13.

**Options** — 1. Define and review the policy or mechanism within approved invariants. 2. Defer the dependent capability until the policy is approved.

**Recommended** — Option 1, with dependent behavior withheld pending review.

**Rationale** — Preserve approved business outcomes and avoid implicit policy decisions.

**Security** — Recheck current permissions and protect restricted information.

**Business** — Unresolved details can affect consistent historical reporting.

**Authority** — Technical architecture and security.

**Classification** — Blocking for dependent behavior.

**Target** — Architecture and backend specifications.

**Status** — Open.

## OQ-070 · Scoring configuration details

**Context** — Determine score weights, bands, rule evaluation and override policy within the approved 0–100 model.

**Related features** — F-05-05.

**Historical options** — 1. Define and review the policy or mechanism within approved invariants. 2. Defer the dependent capability until the policy is approved.

**Historical recommendation** — Option 1, with dependent behavior withheld pending review.

**Rationale** — Preserve approved business outcomes and avoid implicit policy decisions.

**Security** — Recheck current permissions and protect restricted information.

**Business** — Unresolved details can affect consistent historical reporting.

**Authority** — Product Owner with security review.

**Classification** — Blocking for dependent behavior.

**Target** — Phase 02.11.

**Approved answer** — Product Owner policy follows.

Approved policy:

- Rule-based scoring.
- Effective score range: 0–100.
- Configurable scoring rules and weights.
- Transparent and explainable scoring.
- Initial default scoring dimensions:

| Dimension | Default Weight |
|---|---:|
| Customer Fit | 25% |
| Purchase Intent | 25% |
| Engagement | 20% |
| Budget and Readiness | 20% |
| Contactability | 10% |

Initial default classification:

- Cold: 0–39
- Warm: 40–69
- Hot: 70–100

The initial defaults must be configurable by authorized users.

Requirements:

- Validate configuration consistency.
- Prevent overlapping or incomplete score classifications.
- Preserve the calculated score independently from an authorized manual override.
- Require an explicit reason for manual override.
- Record override actor, time, reason, previous value, and resulting value.
- Allow authorized removal of an override.
- Restore the current calculated score when the override is removed.
- Preserve rule and scoring history where necessary for explainability.
- Define behavior when source data is missing.
- Do not silently interpret unknown information as a confirmed negative fact.
- Do not automatically qualify a Lead because of its score.
- Keep Lead Score, Lead Status, and Qualification independent.

The detailed scoring rule syntax, normalization algorithm, fractional precision, evaluation engine, and recalculation mechanism remain technical design decisions.

Do not invent final scoring rules for individual signals.

**Approval provenance** — Product Owner, final closure instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-071 · Probability after Stage movement

**Context** — Determine whether an existing authorized override persists or resets on a subsequent Stage entry.

**Related features** — F-06-05, F-07-06.

**Historical options** — 1. Define and review the policy or mechanism within approved invariants. 2. Defer the dependent capability until the policy is approved.

**Historical recommendation** — Option 1, with dependent behavior withheld pending review.

**Rationale** — Preserve approved business outcomes and avoid implicit policy decisions.

**Security** — Recheck current permissions and protect restricted information.

**Business** — Unresolved details can affect consistent historical reporting.

**Authority** — Product Owner.

**Classification** — Blocking for dependent behavior.

**Target** — Phase 02.11.

**Approved answer** — Product Owner policy follows.

Approved policy:

- A successful transition to a different Stage resets the effective probability to the destination Stage default.
- Previous manual overrides remain in historical records.
- An authorized user may apply a new override after the transition.
- A failed, cancelled, or rejected transition must not reset the current probability.
- Stage reordering alone is not a Stage transition.
- Changing Stage configuration alone is not a Deal transition.
- Existing overrides remain preserved when Stage default configuration changes.
- New Stage defaults apply to subsequent entries according to OQ-063.
- Won Deal effective probability is 100%.
- Lost Deal effective probability is 0%.
- Controlled reopening must follow the approved destination Stage policy.
- Probability changes must remain historically attributable.

Reconcile this policy with OQ-055, OQ-057, OQ-062, and OQ-063.

Distinguish:

- Stage default probability.
- Probability applied at Stage entry.
- Current effective probability.
- Manual override.
- Historical probability.

Do not introduce contradictory automatic recalculation behavior.

**Approval provenance** — Product Owner, final closure instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-072 · Bulk Deal closure

**Context** — Determine whether bulk closure is in scope and how required reasons and independent permissions apply.

**Related features** — F-06-14.

**Historical options** — 1. Define and review the policy or mechanism within approved invariants. 2. Defer the dependent capability until the policy is approved.

**Historical recommendation** — Option 1, with dependent behavior withheld pending review.

**Rationale** — Preserve approved business outcomes and avoid implicit policy decisions.

**Security** — Recheck current permissions and protect restricted information.

**Business** — Unresolved details can affect consistent historical reporting.

**Authority** — Product Owner.

**Classification** — Blocking for dependent behavior.

**Target** — Phase 02.11.

**Approved answer** — Product Owner policy follows.

Approved policy:

Support controlled Bulk Won and Bulk Lost.

Requirements:

- Explicit bulk operation authorization.
- Independent permission and Data Scope evaluation for every selected Deal.
- Validation of each Deal's current state.
- Validation of destination terminal Stage.
- Validation of required closure information.
- Mandatory Lost Reason for Lost closure.
- Explicit preview and confirmation.
- Per-record eligibility.
- Partial Success for independently eligible records.
- Accurate success, failure, skipped, and unresolved result reporting.
- Protection against duplicate execution.
- Safe handling of uncertain network outcomes.
- Preservation of historical closure information.
- Appropriate audit records.
- No automatic Quote or Order creation.
- No automatic accounting or payment event.

Each individual Deal closure must maintain its own integrity.

Bulk operations must not bypass individual record authorization or validation.

**Approval provenance** — Product Owner, final closure instructions, section 6. Approval date not supplied.

**Status** — Approved.


## OQ-073 · Catalog model

**Context** — Resolve catalog model for commercial workflows.

**Related features** — F-08-01, F-08-02.

**Historical options** — 1. Unified typed catalog with explicit Product and Service units · 2. Separate domain models.

**Historical recommendation** — Option 1.

**Rationale** — Shared identity supports consistent pricing while preserving service units.

**Security** — Prevent cross-type access leakage.

**Financial integrity** — Avoid duplicate identities and inconsistent prices.

**Business** — Shared identity supports consistent pricing while preserving service units.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — Phase 02.5 / 03.

**Approved policy** — Use a shared Catalog Item concept with explicit Product and Service types.

Preserve type-specific requirements.

Share applicable pricing, category, SKU, currency, lifecycle, and historical snapshot semantics.

The Product Owner approved the conceptual domain model, not a particular database inheritance or storage strategy.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-074 · SKU and categories

**Context** — Resolve sku and categories for commercial workflows.

**Related features** — F-08-04, F-08-05.

**Historical options** — 1. Unique normalized organization-wide SKU and flat categories · 2. Type-scoped SKUs and hierarchical categories.

**Historical recommendation** — Option 1.

**Rationale** — A flat taxonomy and stable keys reduce ambiguity.

**Security** — Protect retired identifiers.

**Financial integrity** — Prevent duplicate commercial references.

**Business** — A flat taxonomy and stable keys reduce ambiguity.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — Phase 02.5 / 03.

**Approved policy** — Use unique SKU identifiers.

Use flat Product and Service categories in the initial release.

Preserve stable category identifiers and bilingual labels.

Prevent ambiguous SKU reuse and historical identity corruption.

Detailed normalization and generation mechanisms remain subject to Domain Modeling.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-075 · Price List precedence

**Context** — Resolve price list precedence for commercial workflows.

**Related features** — F-08-06, F-08-07, F-09-05.

**Historical options** — 1. Explicit eligible list then confirmed compatible Base Price · 2. Require a list entry without fallback.

**Historical recommendation** — Option 1.

**Rationale** — Visible fallback prevents hidden price changes.

**Security** — Restrict pricing overrides.

**Financial integrity** — Reject conflicting prices.

**Business** — Visible fallback prevents hidden price changes.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — Phase 02.5.

**Approved policy** — Resolve pricing using an eligible, compatible Price List entry first.

Use a compatible and valid Base Price as fallback.

Do not silently use incompatible currencies or invalid prices.

Do not silently reprice issued Quotes or historical Orders.

Preserve authorized manual price override requirements.

Record remaining precedence details where necessary.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-076 · Currency policy

**Context** — Resolve currency policy for commercial workflows.

**Related features** — F-08-06, F-08-08.

**Historical options** — 1. One canonical currency per document without silent conversion · 2. Explicit reviewed conversion policy.

**Historical recommendation** — Option 1.

**Rationale** — Avoid incompatible totals.

**Security** — Validate all submitted currency codes.

**Financial integrity** — Preserve currency and precision.

**Business** — Avoid incompatible totals.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — Phase 02.5.

**Approved policy** — Each commercial document uses one canonical transaction currency.

Do not perform automatic currency conversion.

Do not aggregate incompatible currencies into a single monetary total.

Preserve currency-specific precision and localized presentation.

Cross-currency reporting mechanisms require separately defined policies.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-077 · Discount policy

**Context** — Resolve discount policy for commercial workflows.

**Related features** — F-08-09, F-09-06.

**Historical options** — 1. One line and one document discount with proportional allocation · 2. Allow reviewed stacking.

**Historical recommendation** — Option 1.

**Rationale** — Keep initial calculation explainable.

**Security** — Separate override authority.

**Financial integrity** — Prevent negative totals and ambiguous allocation.

**Business** — Keep initial calculation explainable.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — Phase 02.5.

**Approved policy** — Support line-level and document-level discounts.

Document-level discounts require explicit deterministic allocation.

Preserve:

- Discount eligibility.
- Authorization.
- Calculation base.
- Historical applied discounts.
- Negative-total prevention.

Detailed stacking, precedence, maximum limits, and allocation algorithms remain open where not already approved.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-078 · Tax treatment

**Context** — Resolve tax treatment for commercial workflows.

**Related features** — F-08-10, F-09-06.

**Historical options** — 1. Explicit configured treatment and dated rates · 2. Separate reviewed treatment per document.

**Historical recommendation** — Option 1.

**Rationale** — Avoid geographic legal inference.

**Security** — Restrict configuration changes.

**Financial integrity** — Preserve historical tax treatment.

**Business** — Avoid geographic legal inference.

**Authority** — Product Owner and jurisdiction review.

**Classification** — Blocking.

**Target** — Phase 02.5 / 02.10.

**Approved policy** — Use explicit, effective-dated Tax Configuration.

Preserve historical applied tax snapshots.

Distinguish tax-inclusive, tax-exclusive, zero-rated, exempt, and non-applicable treatment.

Do not infer legal tax obligations automatically.

Jurisdiction-specific compliance remains unresolved.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-079 · Rounding

**Context** — Resolve rounding for commercial workflows.

**Related features** — F-09-07.

**Historical options** — 1. Review currency precision and deterministic allocation · 2. Review alternative rounding levels.

**Historical recommendation** — Option 1.

**Rationale** — Require consistent totals before implementation.

**Security** — Validate numerical inputs.

**Financial integrity** — Prevent residual discrepancies.

**Business** — Require consistent totals before implementation.

**Authority** — Financial policy owner.

**Classification** — Blocking.

**Target** — Phase 03 / 05.

**Approved policy** — Financial calculations require exact monetary semantics and deterministic allocation.

All line and document totals must reconcile.

The Product Owner approved the required financial outcome.

The following remain technical or detailed calculation decisions:

- Decimal representation.
- Intermediate precision.
- Currency precision implementation.
- Rounding mode.
- Rounding level.
- Residual allocation algorithm.
- Tie-breaking mechanism.
- Monetary storage type.

Preserve traceable deferred questions.

Do not mark all calculation details resolved merely because the high-level policy is approved.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-080 · Quantity units

**Context** — Resolve quantity units for commercial workflows.

**Related features** — F-08-02, F-09-02, F-09-05.

**Historical options** — 1. Allow unit-specific fractional quantities · 2. Restrict selected units to integers.

**Historical recommendation** — Option 1.

**Rationale** — Support hourly services.

**Security** — Validate permitted ranges.

**Financial integrity** — Avoid unsupported quantity precision.

**Business** — Support hourly services.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — Phase 02.5 / 03.

**Approved policy** — Support fractional quantities where permitted by the applicable Unit of Measure.

Do not require every Product or Service quantity to be an integer.

Validate quantity precision and eligibility.

Detailed Unit of Measure taxonomy and numerical limits remain subject to Domain Modeling.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-081 · Quote eligibility

**Context** — Resolve quote eligibility for commercial workflows.

**Related features** — F-09-02, F-09-04, F-10-08.

**Historical options** — 1. Require eligible customer at issuance and optional Deal · 2. Require customer at Draft creation.

**Historical recommendation** — Option 1.

**Rationale** — Allow incomplete Draft work.

**Security** — Authorize each association.

**Financial integrity** — Preserve customer identity at issuance.

**Business** — Allow incomplete Draft work.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — Phase 02.5.

**Approved policy** — A valid customer relationship is mandatory when issuing a Quote.

A Draft Quote may exist before customer selection.

Issuance must validate all required customer, commercial, pricing, currency, and authorization conditions.

Do not issue incomplete commercial documents.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-082 · Quote lifecycle

**Context** — Resolve quote lifecycle for commercial workflows.

**Related features** — F-09-08, F-09-09, F-09-10.

**Historical options** — 1. Immutable issued versions and explicit acceptance with local date expiry · 2. Require separate correction workflow.

**Historical recommendation** — Option 1.

**Rationale** — Keep version decisions attributable.

**Security** — Restrict acceptance recording.

**Financial integrity** — Prevent expired conversion.

**Business** — Keep version decisions attributable.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — Phase 02.5.

**Approved policy** — Issued Quote versions are immutable with respect to commercial terms.

Material revisions require a new version.

Preserve:

- Historical customer snapshots.
- Historical line items.
- Historical prices.
- Discounts.
- Taxes.
- Currency.
- Terms.
- Totals.
- Acceptance attribution.
- Conversion attribution.

Do not silently rewrite an issued version.

Preserve the proposed Quote lifecycle unless further approval is required for a specific transition.

Do not treat every historical version as independent revenue.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-083 · Conversion

**Context** — Resolve conversion for commercial workflows.

**Related features** — F-09-12, F-10-03.

**Historical options** — 1. One Order per accepted Quote · 2. Explicitly approved split conversion.

**Historical recommendation** — Option 1.

**Rationale** — Prevent duplicate commercial commitments.

**Security** — Require separate conversion and creation grants.

**Financial integrity** — Preserve accepted totals.

**Business** — Prevent duplicate commercial commitments.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — Phase 02.5.

**Approved policy** — Allow one Order for an eligible accepted Quote.

Prevent duplicate successful conversions.

Preserve the accepted commercial version and its financial snapshot.

Do not allow a new Quote version to bypass the one-Order policy.

Do not automatically restore conversion eligibility after cancellation.

Any replacement Order policy requires separate approval.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-084 · Order lifecycle and number

**Context** — Resolve order lifecycle and number for commercial workflows.

**Related features** — F-10-04, F-10-05, F-10-06.

**Historical options** — 1. Draft to Confirmed to Completed with stable unique number · 2. Start Confirmed on conversion.

**Historical recommendation** — Option 1.

**Rationale** — Allow validation before confirmation.

**Security** — Separate confirmation authority.

**Financial integrity** — Never reuse assigned numbers, gaps allowed.

**Business** — Allow validation before confirmation.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — Phase 02.5.

**Approved policy** — Use:

- Draft.
- Confirmed.
- Completed.
- Cancelled.

Define valid transitions and authorization.

Do not equate Confirmed or Completed with payment collection.

Preserve commercial terms inherited from the accepted Quote.

Any proposed commercial correction must not silently alter accepted terms.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-085 · Cancellation and replacement

**Context** — Resolve cancellation and replacement for commercial workflows.

**Related features** — F-10-10.

**Historical options** — 1. Reasoned cancellation with no automatic replacement · 2. Review explicit replacement eligibility.

**Historical recommendation** — Option 1.

**Rationale** — Preserve history and avoid duplicate commitments.

**Security** — Require cancellation grant.

**Financial integrity** — Do not imply refunds.

**Business** — Preserve history and avoid duplicate commitments.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — Phase 02.5.

**Approved policy** — Use documented and authorized cancellation.

Preserve historical commercial information.

Do not automatically:

- Create a replacement Order.
- Reopen the source Quote.
- Reopen the related Deal.
- Restore Quote conversion eligibility.
- Create a refund or credit note.

Require appropriate reason, confirmation, audit attribution, and recovery behavior.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-086 · Commercial metrics

**Context** — Resolve commercial metrics for commercial workflows.

**Related features** — F-08-12, F-10-09.

**Historical options** — 1. Separate lifecycle measures by currency and date · 2. Defer detailed metric definitions.

**Historical recommendation** — Option 1.

**Rationale** — Avoid double counting.

**Security** — Filter current scope before aggregation.

**Financial integrity** — Keep payment distinct from Order Value.

**Business** — Avoid double counting.

**Authority** — Product Owner and analytics owner.

**Classification** — Non-blocking for initial specification.

**Target** — Phase 02.7.

**Approved policy** — Keep Deal, Quote, and Order metrics separate.

Keep incompatible currencies separate.

Do not double-count the same commercial lifecycle.

Do not label Order Value as collected payment or recognized accounting revenue.

Detailed metric definitions belong to Phase 02.7.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-087 · Commercial grants

**Context** — Resolve commercial grants for commercial workflows.

**Related features** — F-08-10, F-09-06.

**Historical options** — 1. Incremental least-privilege review · 2. Restrict initial writes to designated stewards.

**Historical recommendation** — Option 1.

**Rationale** — Keep individual grants subject to review.

**Security** — Default deny and delegation boundaries.

**Financial integrity** — Separate override and ordinary edits.

**Business** — Keep individual grants subject to review.

**Authority** — Product Owner.

**Classification** — Non-blocking for initial specification.

**Target** — Phase 02.11.

**Approved policy** — Continue incremental permission development using Least Privilege.

Preserve action-specific Data Scope.

Perform comprehensive cross-module role and permission review in Phase 02.11.

Do not automatically approve all proposed grants.

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-088 · PDF and export

**Context** — Resolve pdf and export for commercial workflows.

**Related features** — F-09-11, F-10-11.

**Historical options** — 1. Selected version snapshot with explicit access and locale · 2. Restrict formats until shared export review.

**Historical recommendation** — Option 1.

**Rationale** — Preserve historical content.

**Security** — Use field allowlists and audit.

**Financial integrity** — Avoid recomputation of issued amounts.

**Business** — Preserve historical content.

**Authority** — Product Owner and UX owner.

**Classification** — Non-blocking for initial specification.

**Target** — Phase 02.9.

**Approved policy** — Historical commercial documents must support authorized version-specific output.

Preserve:

- Independent export authorization.
- Record-level Data Scope.
- Historical commercial consistency.
- Persian and English.
- RTL and LTR.
- Localized dates and monetary formatting.
- Sensitive-field restrictions.

Do not use current catalog values when generating historical documents.

Do not select PDF or export libraries in this phase.

---

**Approval provenance** — Product Owner, current execution instructions, sections 5–6. Approval date not supplied. See PD-026.

**Status** — Approved.

## OQ-089 · Coordination mechanism

**Context** — Resolve coordination mechanism for commercial workflows.

**Related features** — F-09-12, F-10-03, F-10-06, F-10-10.

**Options** — 1. Review unique recoverable business operations · 2. Evaluate alternative equivalent coordination.

**Recommended** — Option 1.

**Rationale** — Preserve approved OQ-068 outcomes.

**Security** — Recheck access and avoid duplicates.

**Financial integrity** — Reconcile uncertain results.

**Business** — Preserve approved OQ-068 outcomes.

**Authority** — Technical architecture and security.

**Classification** — Blocking.

**Target** — Phase Architecture.

**Status** — Open.

## OQ-090 · Tax jurisdiction policy

**Context** — Resolve tax jurisdiction policy for commercial workflows.

**Related features** — F-08-10, F-09-06.

**Options** — 1. Obtain jurisdiction-specific review before claiming applicability · 2. Restrict initial use to explicitly configured treatments.

**Recommended** — Option 1.

**Rationale** — No legal compliance claims.

**Security** — Protect sensitive configuration.

**Financial integrity** — Avoid unsupported tax assumptions.

**Business** — No legal compliance claims.

**Authority** — Jurisdiction-dependent compliance owner.

**Classification** — Blocking for jurisdiction-specific use.

**Target** — Phase 02.10 / before deployment.

**Status** — Open.


## OQ-091 · Monetary representation and rounding

**Context** — Select decimal representation, intermediate and currency precision, rounding mode and level, deterministic residual allocation and tie-breaking.

**Related features** — F-08-08, F-09-06, F-09-07.

**Historical options** — 1. Review explicit deterministic rules within the approved policy · 2. Defer the dependent operation until reviewed.

**Historical recommendation** — Option 1 after the responsible review.

**Rationale** — Preserve consistent results and historical identity.

**Security** — Validate inputs and require explicit configuration authority.

**Financial integrity** — Reject ambiguous values and retain historical snapshots.

**Business** — Dependent operations need a defined and repeatable outcome.

**Authority** — Financial policy owner and technical architecture.

**Classification** — Blocking for dependent implementation.

**Target** — Domain Modeling / Architecture.

**Approved answer** — Product Owner policy follows.

Financial calculations must use exact arithmetic semantics and deterministic rounding.

The final calculation algorithm, numeric representation, precision strategy, and technical implementation shall be determined during the appropriate Domain Modeling and Software Architecture phases.

Requirements must establish reproducibility, consistency, and preservation of historical financial results.

Do not select a database numeric type or calculation library during this assignment.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-092 · Unit quantity precision

**Context** — Define Unit of Measure taxonomy, permitted fractional precision and quantity bounds.

**Related features** — F-08-02, F-09-05.

**Historical options** — 1. Review explicit deterministic rules within the approved policy · 2. Defer the dependent operation until reviewed.

**Historical recommendation** — Option 1 after the responsible review.

**Rationale** — Preserve consistent results and historical identity.

**Security** — Validate inputs and require explicit configuration authority.

**Financial integrity** — Reject ambiguous values and retain historical snapshots.

**Business** — Dependent operations need a defined and repeatable outcome.

**Authority** — Domain Modeling and Product Owner.

**Classification** — Blocking for dependent implementation.

**Target** — Domain Modeling.

**Approved answer** — Product Owner policy follows.

Quantity precision, supported fractional quantities, and valid quantity boundaries depend on the Unit of Measure.

The exact units, precision constraints, and domain representation shall be determined during Domain Modeling.

Do not assume all products and services use integer quantities.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-093 · Discount calculation details

**Context** — Resolve stacking, precedence, maximum limits and deterministic allocation within approved line and document discount policy.

**Related features** — F-08-09, F-09-06, F-09-07.

**Historical options** — 1. Review explicit deterministic rules within the approved policy · 2. Defer the dependent operation until reviewed.

**Historical recommendation** — Option 1 after the responsible review.

**Rationale** — Preserve consistent results and historical identity.

**Security** — Validate inputs and require explicit configuration authority.

**Financial integrity** — Reject ambiguous values and retain historical snapshots.

**Business** — Dependent operations need a defined and repeatable outcome.

**Authority** — Product Owner and financial policy owner.

**Classification** — Blocking for dependent implementation.

**Target** — Phase 02.10.

**Approved answer** — Product Owner policy follows.

Apply item-level discounts first.

Apply document-level discounts to the remaining eligible amount.

Discount limits must be valid, and allocation across eligible items must be deterministic.

Prevent invalid negative totals and inconsistent allocations.

Preserve historical calculation inputs and results where required.

Do not silently choose unresolved tax-ordering or jurisdiction-specific rules.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-094 · SKU normalization and generation

**Context** — Define normalization, case sensitivity and optional generation while preserving unique stable SKU identities.

**Related features** — F-08-05.

**Historical options** — 1. Review explicit deterministic rules within the approved policy · 2. Defer the dependent operation until reviewed.

**Historical recommendation** — Option 1 after the responsible review.

**Rationale** — Preserve consistent results and historical identity.

**Security** — Validate inputs and require explicit configuration authority.

**Financial integrity** — Reject ambiguous values and retain historical snapshots.

**Business** — Dependent operations need a defined and repeatable outcome.

**Authority** — Domain Modeling.

**Classification** — Blocking for dependent implementation.

**Target** — Domain Modeling.

**Approved answer** — Product Owner policy follows.

SKU must be unique and have stable identity semantics.

Exact normalization, comparison, case-sensitivity, and persistence rules shall be determined during Domain Modeling.

Do not introduce a normalization algorithm without authorization.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.


## OQ-095 · Recurrence boundaries

**Context** — Month-end, leap-day and series edit semantics.

**Related features** — F-11-09, F-12-09.

**Historical options** — 1. Clamp to eligible month end with explicit edit scope · 2. Skip invalid dates.

**Historical recommendation** — Option 1.

**Rationale** — Keep occurrences predictable.

**Security** — Restrict series-wide changes.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Keep occurrences predictable.

**Authority** — Product Owner and Domain Modeling.

**Classification** — Blocking.

**Target** — 02.6 / 03.

**Approved answer** — Product Owner policy follows.

When a recurring monthly occurrence targets a nonexistent day, adjust that occurrence to the last valid day of the month.

Preserve the original recurrence pattern so adjusted occurrences do not cause unintended recurrence drift.

Support controlled editing of:

- The current occurrence.
- The current and future occurrences.
- The entire recurring series.

Preserve historical consistency and validate the scope of changes.

Exact recurrence storage and execution mechanisms remain architectural decisions.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-096 · Local time resolution

**Context** — Ambiguous and nonexistent local times during timezone transitions.

**Related features** — F-11-06, F-11-12, F-12-02, F-12-07, F-12-08, F-12-09, F-12-11.

**Historical options** — 1. Require explicit disambiguation or corrected time · 2. Apply a reviewed automatic policy.

**Historical recommendation** — Option 1.

**Rationale** — Avoid silent time shifts.

**Security** — Validate current event access.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Avoid silent time shifts.

**Authority** — Product Owner and Domain Modeling.

**Classification** — Blocking.

**Target** — 02.6 / 03.

**Approved answer** — Product Owner policy follows.

When a local time is ambiguous or nonexistent, require explicit selection of a valid time.

Do not silently shift user-selected event times.

Apply this policy to relevant timezone and daylight-saving transitions.

The exact user interaction and technical time representation shall be specified in later responsible phases.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-097 · Task delegation

**Context** — One assignee and handling of deactivated users.

**Related features** — F-11-03, F-11-07, F-11-08.

**Historical options** — 1. One independent assignee with explicit remediation · 2. Multiple assignees with reviewed ownership.

**Historical recommendation** — Option 1.

**Rationale** — Avoid unclear accountability.

**Security** — Prevent unauthorized reassignment.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Avoid unclear accountability.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — 02.6.

**Approved answer** — Product Owner policy follows.

A Task may have one optional execution assignee.

Task ownership remains independent from execution assignment.

Authorized reassignment is supported.

Ownership and assignment must not implicitly grant unrelated access.

Preserve assignment history where required.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-098 · Reminder recovery

**Context** — Missed reminders and late delivery window.

**Related features** — F-11-10, F-12-10, F-12-12.

**Historical options** — 1. Recheck eligibility and use a bounded recovery window · 2. Discard missed reminders.

**Historical recommendation** — Option 1.

**Rationale** — Avoid duplicate or stale notices.

**Security** — Revalidate recipient access.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Avoid duplicate or stale notices.

**Authority** — Product Owner and notification owner.

**Classification** — Blocking.

**Target** — 02.8.

**Approved answer** — Product Owner policy follows.

Support limited recovery of missed reminders that remain valid.

Reevaluate:

- Current recipient eligibility.
- Current permissions.
- Related record state.
- Reminder relevance.
- Cancellation or completion.
- Expiration.
- Duplicate delivery.

Exact recovery windows and scheduling mechanisms remain deferred technical decisions.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.


## OQ-099 · Reporting calendar and cohorts

**Context** — Detailed cohort cutoff and historical attribution policy.

**Related features** — F-02-04, F-02-05, F-02-06, F-02-08, F-02-13, F-13-02, F-13-03, F-13-04, F-13-05, F-13-06, F-13-07, F-13-10.

**Historical options** — 1. Use explicit event cohorts and reporting calendar · 2. Use current state only.

**Historical recommendation** — Option 1.

**Rationale** — Make comparisons explainable.

**Security** — Filter before aggregation.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Make comparisons explainable.

**Authority** — Product Owner and analytics owner.

**Classification** — Blocking.

**Target** — 02.7.

**Approved answer** — Product Owner policy follows.

Reports must define their cohort and historical attribution explicitly.

Distinguish:

- Historical event-based metrics.
- Cohort-based metrics.
- Current-state metrics.
- Reporting calendar semantics.
- Display calendar preferences.
- Reporting period boundaries.

Do not silently substitute current record ownership or status for historical attribution.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-100 · Dashboard persistence

**Context** — Concurrent layout saves and cross-device adaptation.

**Related features** — F-02-09, F-02-10, F-02-11, F-02-12, F-13-11.

**Historical options** — 1. Version user layouts and recover invalid widgets · 2. Use device-local layouts.

**Historical recommendation** — Option 1.

**Rationale** — Preserve user choices safely.

**Security** — Recheck widget access.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Preserve user choices safely.

**Authority** — Product Owner and UX owner.

**Classification** — Blocking.

**Target** — 02.7 / 03.

**Approved answer** — Product Owner policy follows.

Dashboard configurations must be persisted per user on the server.

Configurations must support version-aware evolution and responsive compatibility.

Preserve user preferences where possible when dashboard capabilities change.

Do not select a storage schema, grid library, or synchronization mechanism.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-101 · Geographic privacy

**Context** — Minimum geographic granularity and small population handling.

**Related features** — F-02-01, F-02-02, F-13-08.

**Historical options** — 1. Country by default with reviewed regional eligibility · 2. Restrict to country only.

**Historical recommendation** — Option 1.

**Rationale** — Avoid inferred precise locations.

**Security** — Suppress unauthorized populations.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Avoid inferred precise locations.

**Authority** — Product Owner and privacy review.

**Classification** — Blocking.

**Target** — 02.7.

**Approved answer** — Product Owner policy follows.

Geographic analytics initially aggregate at country level.

Regional expansion may be introduced only after appropriate privacy and permission review.

Apply authorization before geographic aggregation.

Do not expose unauthorized information through counts, map tooltips, flows, or drill-down.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-102 · Report complexity and sharing

**Context** — Limits and sharing for custom reports.

**Related features** — F-13-01, F-13-09, F-13-12, F-13-13.

**Historical options** — 1. Personal reports with allowlisted fields and bounded requests · 2. Review shared reports with explicit grants.

**Historical recommendation** — Option 1.

**Rationale** — Keep reports understandable and safe.

**Security** — Revalidate permissions on each run.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Keep reports understandable and safe.

**Authority** — Product Owner and architecture.

**Classification** — Blocking.

**Target** — 02.7 / 02.11.

**Approved answer** — Product Owner policy follows.

The initial version supports personal custom reports using explicitly permitted datasets and fields.

Shared custom reports are deferred to a subsequent extension.

Saved reports must reevaluate current authorization when executed.

Do not allow unrestricted database queries, arbitrary SQL, or unrestricted field access.

Preserve the approved Custom Report Builder feature in the catalog.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.


## OQ-103 · Mandatory security notices

**Context** — Define mandatory categories and default preference boundaries.

**Related features** — F-17-07, F-17-08.

**Historical options** — 1. Keep mandatory security categories enabled · 2. Review a narrower mandatory set.

**Historical recommendation** — Option 1.

**Rationale** — Protect account recovery and access changes.

**Security** — Prevent suppression of security notices.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Protect account recovery and access changes.

**Authority** — Product Owner and security.

**Classification** — Blocking.

**Target** — 02.8.

**Approved answer** — Product Owner policy follows.

Essential security notifications cannot be disabled by ordinary user notification preferences.

Distinguish mandatory security notifications from optional operational notifications.

The exact mandatory event catalog shall be finalized during security and notification design.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-104 · Audit coordination

**Context** — Identify sensitive actions that require durable audit outcome.

**Related features** — F-18-10.

**Historical options** — 1. Require attributed audit outcome for sensitive actions · 2. Define reviewed compensating recovery.

**Historical recommendation** — Option 1.

**Rationale** — Avoid unaccountable changes.

**Security** — Protect audit integrity.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Avoid unaccountable changes.

**Authority** — Security architecture.

**Classification** — Blocking.

**Target** — Architecture / 02.8.

**Approved answer** — Product Owner policy follows.

Sensitive operations require durable, attributable recording of their outcomes.

Audit consistency must be preserved across failures and recovery scenarios.

The technical mechanism for coordinating business operations and audit persistence shall be determined during Software Architecture.

Do not prematurely select transactional outbox, event sourcing, or another implementation pattern.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-105 · Delivery recovery window

**Context** — Determine notification retention and missed delivery window.

**Related features** — F-17-01, F-17-02, F-17-03, F-17-05, F-17-09.

**Historical options** — 1. Recover eligible retained notifications · 2. Discard expired notifications with reviewed policy.

**Historical recommendation** — Option 1.

**Rationale** — Avoid stale notices.

**Security** — Recheck recipient access.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Avoid stale notices.

**Authority** — Product Owner and privacy review.

**Classification** — Blocking.

**Target** — 02.8 / 02.10.

**Approved answer** — Product Owner policy follows.

Recover valid missed notifications where appropriate.

Prevent duplicate logical notifications and reevaluate current recipient access.

Do not expose inaccessible related records through recovered notifications.

Delivery, transport, reconnection, and deduplication mechanisms remain architectural decisions.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-106 · Audit field sensitivity

**Context** — Define field-level redaction and historical visibility.

**Related features** — F-18-01, F-18-05, F-18-07, F-18-08, F-18-09, F-18-10.

**Historical options** — 1. Use explicit allowlists and current audit authority · 2. Restrict details to action summaries.

**Historical recommendation** — Option 1.

**Rationale** — Minimize sensitive disclosure.

**Security** — Exclude credentials and secrets.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Minimize sensitive disclosure.

**Authority** — Security and privacy review.

**Classification** — Blocking.

**Target** — 02.8 / 02.10.

**Approved answer** — Product Owner policy follows.

Audit records must use an explicit allowlist of permitted fields.

Sensitive information must be excluded or appropriately redacted.

Before/After values shall be recorded where necessary and authorized.

Never include credentials, password hashes, session secrets, reset tokens, invitation secrets, or equivalent sensitive material.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.


## OQ-107 · Settings precedence

**Context** — Determine policy and user preference boundaries.

**Related features** — F-19-01, F-19-02, F-19-05, F-19-06, F-19-07, F-19-08, F-19-11, F-19-12, F-20-07, F-20-09, F-21-08.

**Historical options** — 1. Mandatory policy then user override then organization default · 2. Restrict all preferences to organization defaults.

**Historical recommendation** — Option 1.

**Rationale** — Preserve user choices within policy.

**Security** — Never override security policy.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Preserve user choices within policy.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — 02.9.

**Approved answer** — Product Owner policy follows.

Apply settings according to the following precedence:

1. Mandatory system and organization policies.
2. Eligible user preferences.
3. Organization defaults.

User preferences must not override mandatory security or organization policies.

Distinguish mandatory policies from configurable defaults.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-108 · Custom Field evolution

**Context** — Define required-field changes, type migration and option retirement.

**Related features** — F-19-09, F-19-10.

**Historical options** — 1. Explicit migration and historical preservation · 2. Restrict changes after use.

**Historical recommendation** — Option 1.

**Rationale** — Avoid silent data loss.

**Security** — Require configuration authority.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Avoid silent data loss.

**Authority** — Product Owner and Domain Modeling.

**Classification** — Blocking.

**Target** — 02.9 / 03.

**Approved answer** — Product Owner policy follows.

Custom Field changes require controlled validation, explicit migration where necessary, and historical preservation.

Do not silently reinterpret, truncate, or destroy existing values.

Evaluate dependent reports, filters, imports, exports, and historical records.

The technical migration mechanism remains deferred.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-109 · Search and recency privacy

**Context** — Determine searchable fields and recency retention.

**Related features** — F-21-01, F-21-02, F-21-03, F-21-04, F-21-05, F-21-07, F-21-09.

**Historical options** — 1. Allowlisted fields and bounded user history · 2. Restrict recency to the current session.

**Historical recommendation** — Option 1.

**Rationale** — Avoid exposing restricted data.

**Security** — Revalidate permissions on access.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Avoid exposing restricted data.

**Authority** — Product Owner and privacy review.

**Classification** — Blocking.

**Target** — 02.9 / 02.10.

**Approved answer** — Product Owner policy follows.

Global Search must operate on explicitly permitted fields and resources.

Recently Viewed history must be limited, configurable where appropriate, and permission-aware.

Reevaluate access when search results or recently viewed records are accessed.

Do not reveal inaccessible records through suggestions, snippets, counts, or cached history.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-110 · Import resource policy

**Context** — Determine eligible resources and row-level conflict policy.

**Related features** — F-22-01, F-22-02, F-22-03, F-22-04, F-22-05, F-22-06, F-22-07, F-22-12.

**Historical options** — 1. Begin with Contacts and explicit row outcomes · 2. Require all-or-nothing for selected resources.

**Historical recommendation** — Option 1.

**Rationale** — Preserve independent valid work.

**Security** — Revalidate each row and related reference.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Preserve independent valid work.

**Authority** — Product Owner.

**Classification** — Blocking.

**Target** — 02.9.

**Approved answer** — Product Owner policy follows.

Initial Import support starts with Contacts.

Extend eligible resources progressively.

Process eligible rows independently where appropriate.

Support Partial Success with clear row-level outcomes.

Preserve preview, validation, duplicate handling, error reporting, and permission checks.

Do not interpret progressive resource support as removal of previously approved Import and Export capabilities.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-111 · Export formats

**Context** — Determine resource and format eligibility.

**Related features** — F-22-08, F-22-09, F-22-10, F-22-11.

**Historical options** — 1. Explicit per-resource format allowlists · 2. Defer additional formats.

**Historical recommendation** — Option 1.

**Rationale** — Protect historical and sensitive values.

**Security** — Recheck download authorization.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Protect historical and sensitive values.

**Authority** — Product Owner and UX owner.

**Classification** — Blocking.

**Target** — 02.9.

**Approved answer** — Product Owner policy follows.

Export requires explicit allowlists of eligible:

- Resources.
- Fields.
- Formats.

Export must enforce independent permissions and Data Scope.

Reevaluate authorization at relevant generation and retrieval boundaries.

Preserve the approved CSV, Excel, and PDF capabilities according to resource eligibility.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## OQ-112 · File safety limits

**Context** — Determine file size, row limits and scanning requirements.

**Related features** — F-20-02, F-22-01, F-22-02.

**Historical options** — 1. Review bounded supported formats and reject active content · 2. Restrict initial file support further.

**Historical recommendation** — Option 1.

**Rationale** — Prevent unsafe and excessive inputs.

**Security** — Never execute macros or formulas.

**Data integrity** — Preserve prior attributed values and reject ambiguous changes.

**Business** — Prevent unsafe and excessive inputs.

**Authority** — Security architecture.

**Classification** — Blocking.

**Target** — Architecture / 02.9.

**Approved answer** — Product Owner policy follows.

File-processing operations require explicit limits for supported file types, file sizes, and row counts where applicable.

Reject active or unsafe content.

Apply appropriate security validation.

Exact numeric limits, parser selection, storage mechanisms, and scanning controls shall be determined during the responsible architecture and security phases.

**Approval provenance** — Product Owner, final requirements instructions, section 6. Approval date not supplied.

**Status** — Approved.

## Final closure decision review

OQ-041 and OQ-043 require security design. OQ-042 requires privacy and retention authority before permanent deletion or anonymization. OQ-069 and OQ-089 require architecture and security coordination decisions. OQ-090 requires jurisdiction-specific legal review before compliance claims. OQ-113 is approved under PD-029. Known zero employees classify as Non-employer. OQ-044–046 and OQ-070–072 are approved product policies under PD-028. Technical mechanisms remain deferred.

## OQ-113 · Known zero employee count

**Context** — OQ-044 establishes internal company size bands. Known zero is a valid count.

**Related features** — F-04-05.

**Approved answer** — Classify zero as Non-employer. Micro begins at one. Unknown represents unavailable information. Negative counts are invalid. Existing approximate category rules remain applicable. Ambiguous approximate ranges require no new inferred behavior.

**Security** — Preserve existing access restrictions.

**Authority** — Product Owner.

**Classification** — Resolved product classification.

**Target** — Phase 04 integration.

**Approval provenance** — Product Owner, Phase 04 execution instructions. Approval date not supplied. See PD-029.

**Status** — Approved.


## Phase 13 handoff

The [backend decision gates](../../architecture/backend-specifications.md) classify OQ-041 and OQ-069 for foundation mechanisms and the remaining questions for their dependent features. Existing decision statuses and approval authorities remain unchanged. Review the [API inventory](../../architecture/api-inventory.md) against individual grants before enabling operations.

## Phase 15 implementation evidence

OQ-041 remains open. The implemented subset enforces 30-minute idle and 12-hour absolute session limits with remembered sessions disabled. Broader session policy and deployment verification remain pending. OQ-069 remains open. Administrative commands use transactional audit, version checks and idempotent results. Broader uncertain-outcome and operational recovery policy remains pending. See the [backend checkpoint](../../architecture/backend-specifications.md).

## Phase 15.1 verification

OQ-009 remains approved. The implemented access commands preserve effective recovery authority under the organization lock. The current conservative recovery definition requires active credential access and organization grants and delegations for users.change_status, users.assign_roles and roles.assign. Concurrent suspension and role/grant removal were verified on isolated PostgreSQL. Future permission and delegation mutations must use the same guard.

OQ-041 remains open for broader session policy. Idle and absolute limits, current eligibility, revocation and password recovery were tested. Remember Me and invitations remain disabled. OQ-069 remains open for operational recovery policy. Version checks, transactional audit and idempotent replay were tested for the implemented commands. OQ-042, OQ-043, OQ-089 and OQ-090 remain scoped to their dependent features.
