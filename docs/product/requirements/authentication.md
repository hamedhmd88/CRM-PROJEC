# Authentication

**Status** — Approved Product Owner policies are integrated. Detailed requirements remain proposed where not directly approved. Approved scope remains in the [feature catalog](../feature-catalog.md). Shared authorization rules live in [organization and access](organization-and-access.md), and open decisions in [open questions](open-questions.md). Primary module MOD-01.

Each FR states the expected behavior under its conditions. Related BR and OQ records qualify the proposal. AC scenarios are proposed verification criteria and have not been executed.

## Credential and session workflows

### Invitation acceptance

An authorized administrator selects an eligible recipient and delegable initial roles and teams. Check uniqueness against existing accounts and pending invitations. A pending invitation may become accepted, expired or revoked. Invitations expire after 72 hours. Resend invalidates the previous single-use credential under OQ-012. At acceptance, validate the credential, account eligibility, inviter authority, role grants and team state again. Consume the credential once. Activate the account only after the recipient completes required information and password setup. See ST-001 through ST-005 and BR-006 through BR-008.

An existing account must not be duplicated. Revoked, expired, superseded and already-used credentials cannot activate an account. Concurrent acceptance must produce at most one activation. Invitation status remains separate from account and session status. Secure local delivery is required under OQ-017, without a mandatory paid service.

### Password and session handling

Recovery requests return the same public response for eligible and unknown addresses. Reset credentials expire after 30 minutes and become invalid after consumption or revocation. Successful recovery revokes all active sessions and Remember Me credentials and requires fresh authentication. Password changes require current identity proof and confirmation. Renewal controls and failed-attempt thresholds remain technical design under OQ-041.

Sign-in requires an eligible active account. Failed-attempt thresholds and renewal controls remain under security design in OQ-041. Remember Me permits up to 30 days of remembered authentication with security controls and never an uninterrupted privileged session. Ordinary sessions have a 30-minute idle timeout and 12-hour absolute lifetime. Multiple sessions, individual revocation, all-device logout and appropriate expiry warnings are supported. Expiration, logout, administrative revocation, suspension and deactivation prevent further protected access. Current authorization applies to protected actions throughout the session. After a connectivity interruption, confirm session state before claiming logout or password change succeeded.

MFA and 2FA are deferred. Architecture must remain extensible. Secure local invitation and recovery delivery is required without mandatory paid services. Do not expose credentials through public endpoints, ordinary logs or unauthorized interfaces. External identity providers require separate scope review. No library, token format or delivery provider is selected here.

## FR-001 — Login / Logout

**Feature and module** — F-01-01, MOD-01

**Sources** — PD-003, PD-004, PD-011; STD-001, STD-010, STD-019

**Actor** — An eligible user

**Precondition** — An active account and valid credentials.

**Trigger** — The actor signs in or signs out.

**Requirement** — The system MUST establish an authenticated session after valid sign-in and invalidate the current session on confirmed sign-out.

**Access and dependencies** — Apply BR-002, BR-008, BR-009, BR-010, BR-011, BR-021, BR-022. Related approved decisions are recorded in OQ-011, OQ-013, OQ-015, OQ-018, OQ-019.

**Acceptance** — AC-001, AC-002

**Status** — Proposed.

### AC-001 — Login / Logout permitted outcome

**Related record** — FR-001, F-01-01

**Given** — An active account and valid credentials and the actor has the required authority.

**When** — The actor signs in or signs out.

**Then** — The system does establish an authenticated session after valid sign-in and invalidate the current session on confirmed sign-out. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-002 — Login / Logout guarded outcome

**Related record** — FR-001, F-01-01

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor signs in or signs out.

**Then** — Invalid credentials or ineligible accounts receive a generic denial.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-002 — Invitation Acceptance

**Feature and module** — F-01-02, MOD-01

**Sources** — PD-003, PD-004, PD-011; STD-001, STD-010, STD-019

**Actor** — An invited user

**Precondition** — A pending, valid invitation.

**Trigger** — The actor accepts the invitation.

**Requirement** — The system MUST allow the recipient to complete account activation only while the invitation and proposed assignments remain valid.

**Access and dependencies** — Apply BR-006, BR-007, BR-008, BR-014, BR-020. Related approved decisions are recorded in OQ-012, OQ-017.

**Acceptance** — AC-003, AC-004

**Status** — Proposed.

### AC-003 — Invitation Acceptance permitted outcome

**Related record** — FR-002, F-01-02

**Given** — A pending, valid invitation and the actor has the required authority.

**When** — The actor accepts the invitation.

**Then** — The system does allow the recipient to complete account activation only while the invitation and proposed assignments remain valid. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-004 — Invitation Acceptance guarded outcome

**Related record** — FR-002, F-01-02

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor accepts the invitation.

**Then** — Expired, revoked or used invitations cannot activate an account.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-003 — Forgot / Reset Password

**Feature and module** — F-01-03, MOD-01

**Sources** — PD-003, PD-004, PD-011; STD-001, STD-010, STD-019

**Actor** — An unauthenticated user

**Precondition** — A password recovery request.

**Trigger** — The actor requests and completes recovery.

**Requirement** — The system MUST return a non-enumerating request response and permit reset only with a valid single-use recovery credential expiring after 30 minutes. Successful recovery MUST revoke all active sessions and Remember Me credentials and require fresh authentication.

**Access and dependencies** — Apply BR-008, BR-009, BR-011, BR-021. Related approved decisions are recorded in OQ-013, OQ-014.
Successful recovery MUST revoke all previously active sessions and Remember Me credentials, consume the credential and require fresh authentication. Audit attribution MUST exclude secrets.

**Acceptance** — AC-005, AC-006

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

### AC-005 — Forgot / Reset Password permitted outcome

**Related record** — FR-003, F-01-03

**Given** — A password recovery request and the actor has the required authority.

**When** — The actor requests and completes recovery.

**Then** — The public response is identical for known and unknown addresses. A valid credential changes the password once, revokes active sessions and Remember Me credentials and requires a fresh sign-in. No secret is recorded.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-006 — Forgot / Reset Password guarded outcome

**Related record** — FR-003, F-01-03

**Given** — An expired, revoked or consumed recovery credential.

**When** — The actor submits a new password.

**Then** — Invalid, expired, revoked or consumed credentials cannot change the password.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-004 — Change Password

**Feature and module** — F-01-04, MOD-01

**Sources** — PD-003, PD-004, PD-011; STD-001, STD-010, STD-019

**Actor** — An active user

**Precondition** — An authenticated session and required current identity proof.

**Trigger** — The actor changes their password.

**Requirement** — The system MUST validate the new password under BR-011 and apply secure session handling after a successful change. Recovery revocation is mandatory under OQ-021. Renewal and sensitive-action reauthentication mechanisms remain under OQ-041.

**Access and dependencies** — Apply BR-010, BR-011, BR-020. Related approved decisions are recorded in OQ-013, OQ-015.
Recovery revocation is mandatory under OQ-021. Reauthentication design remains open under OQ-041.

**Acceptance** — AC-007, AC-008

**Status** — Proposed.

### AC-007 — Change Password permitted outcome

**Related record** — FR-004, F-01-04

**Given** — An authenticated session and required current identity proof and the actor has the required authority.

**When** — The actor changes their password.

**Then** — The system does validate the new password and apply the approved session handling policy after a successful change. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-008 — Change Password guarded outcome

**Related record** — FR-004, F-01-04

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor changes their password.

**Then** — Invalid input leaves the password unchanged.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-005 — Session Management

**Feature and module** — F-01-05, MOD-01

**Sources** — PD-003, PD-004, PD-011; STD-001, STD-010, STD-019

**Actor** — An active user or security process

**Precondition** — A session exists.

**Trigger** — The actor reviews or revokes a session.

**Requirement** — The system MUST support session listing, individual revocation, all-device logout and appropriate expiry warnings. Ordinary sessions have a 30-minute idle timeout and 12-hour absolute lifetime. Invalidated sessions cannot authorize access.

**Access and dependencies** — Apply BR-002, BR-010, BR-020. Related approved decisions are recorded in OQ-015, OQ-018.
Remembered authentication renewal controls remain open under OQ-041.

**Acceptance** — AC-009, AC-010

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

### AC-009 — Session Management permitted outcome

**Related record** — FR-005, F-01-05

**Given** — A session exists and the actor has the required authority.

**When** — The actor reviews or revokes a session.

**Then** — The system does allow permitted session review and revocation and reject use of invalidated sessions. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.
- Review scenario · Given A session is revoked through account recovery, when The user attempts to reuse it, then Reject the prior session on every device.


### AC-010 — Session Management guarded outcome

**Related record** — FR-005, F-01-05

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor reviews or revokes a session.

**Then** — A revoked session cannot authorize subsequent actions.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-006 — Remember Me

**Feature and module** — F-01-06, MOD-01

**Sources** — PD-003, PD-004, PD-011; STD-001, STD-010, STD-019

**Actor** — An eligible user

**Precondition** — A valid sign-in attempt.

**Trigger** — The actor selects persistent sign-in.

**Requirement** — The system MUST bound remembered authentication to 30 days with security controls. It MUST NOT allow an uninterrupted privileged session.

**Access and dependencies** — Apply BR-010, BR-011. Related approved decisions are recorded in OQ-015.
Remembered authentication renewal controls remain open under OQ-041.

**Acceptance** — AC-011, AC-012

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

### AC-011 — Remember Me permitted outcome

**Related record** — FR-006, F-01-06

**Given** — A valid sign-in attempt and the actor has the required authority.

**When** — The actor selects persistent sign-in.

**Then** — The system does apply the approved persistence policy only to eligible authenticated sessions when requested. No access beyond the applicable grant is provided.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.
- Review scenario · Given Remember Me was selected for an eligible account, when The maximum approved remembered lifetime ends, then Require authentication again and honor earlier revocation.


### AC-012 — Remember Me guarded outcome

**Related record** — FR-006, F-01-06

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor selects persistent sign-in.

**Then** — The option cannot bypass expiry or revocation.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-007 — Account Lockout

**Feature and module** — F-01-07, MOD-01

**Sources** — PD-003, PD-004, PD-011; STD-001, STD-010, STD-019

**Actor** — An unauthenticated user

**Precondition** — Repeated failed sign-in attempts.

**Trigger** — The actor exceeds the proposed attempt policy.

**Requirement** — The system MUST restrict repeated attempts without revealing account existence. Failed-attempt thresholds require security design under OQ-041.

**Access and dependencies** — Apply BR-009, BR-021. Related approved decisions are recorded in OQ-013.
Attempt thresholds remain open under OQ-041.

**Acceptance** — AC-013, AC-014

**Status** — Proposed.

### AC-013 — Account Lockout permitted outcome

**Related record** — FR-007, F-01-07

**Given** — Repeated failed sign-in attempts and the actor has the required authority.

**When** — The actor exceeds the proposed attempt policy.

**Then** — Further attempts are restricted under the security-reviewed policy without revealing account existence. Thresholds remain open under OQ-041.

**Verification** — Scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

### AC-014 — Account Lockout guarded outcome

**Related record** — FR-007, F-01-07

**Given** — A relevant eligibility or authorization guard fails.

**When** — The actor exceeds the proposed attempt policy.

**Then** — Recovery must not expose whether an account exists.

**Verification** — Negative scenario review and future acceptance testing. Not executed.

**Status** — Proposed.

## FR-008 — Protected Routes

**Feature and module** — F-01-08, MOD-01

**Sources** — PD-003, PD-004, PD-011; STD-001, STD-010, STD-019

**Actor** — An unauthenticated user

**Precondition** — A protected resource is requested.

**Trigger** — The actor requests access.

**Requirement** — The system MUST require a valid eligible session before permitting protected access.

**Access and dependencies** — Apply BR-002, BR-010, BR-020. Related approved decisions are recorded in OQ-018.

**Acceptance** — AC-015, AC-016

**Status** — Proposed.

### AC-015 — Protected Routes permitted outcome

**Related** — FR-008, F-01-08.

**Given** — A valid active session requests a protected resource.
**When** — The server evaluates current grants.
**Then** — Only authorized content is returned.
**Status** — Proposed. Not executed.

### AC-016 — Protected Routes guarded outcome

**Related** — FR-008, F-01-08.

**Given** — No valid session exists.
**When** — A protected resource is requested.
**Then** — No protected content is returned and authentication is required.
**Status** — Proposed. Not executed.


## FR-009 — Unauthorized / Forbidden States

**Feature and module** — F-01-09, MOD-01

**Sources** — PD-003, PD-004, PD-011; STD-001, STD-010, STD-019

**Actor** — An active or unauthenticated user

**Precondition** — Access is refused.

**Trigger** — The actor attempts a protected action.

**Requirement** — The system MUST distinguish authentication recovery from permission denial without disclosing restricted records.

**Access and dependencies** — Apply BR-002, BR-021, BR-022. Related approved decisions are recorded in OQ-020.

**Acceptance** — AC-017, AC-018

**Status** — Proposed.

### AC-017 — Unauthorized / Forbidden States permitted outcome

**Related** — FR-009, F-01-09.

**Given** — A signed-in user lacks the requested action.
**When** — The user opens a protected resource.
**Then** — Show a safe permission-denied state without restricted details.
**Status** — Proposed. Not executed.

### AC-018 — Unauthorized / Forbidden States guarded outcome

**Related** — FR-009, F-01-09.

**Given** — An expired session requests a protected action.
**When** — The user submits the action.
**Then** — Require authentication and perform no mutation.
**Status** — Proposed. Not executed.


## BR-006 — Identity uniqueness

**Features** — F-01-02, F-14-03, F-14-04

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Account creation and invitation acceptance MUST reject a conflicting canonical identity. Identity normalization remains subject to review.

**Related requirements** — FR-002, FR-012, FR-013

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Proposed.

## BR-007 — Invitation validity

**Features** — F-01-02, F-14-04, F-14-11

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — An invitation MUST expire after 72 hours. Acceptance MUST consume a valid credential once. Resend MUST invalidate the previous credential. Revoked, expired and consumed credentials cannot activate an account.

**Related requirements** — FR-002, FR-013, FR-020

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-008 — Invitation secrecy

**Features** — F-01-01, F-01-02, F-01-03, F-14-04, F-14-11

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Invitation and reset credentials MUST remain confidential and MUST NOT appear in logs, analytics or unauthorized feedback.

**Related requirements** — FR-001, FR-002, FR-003, FR-013, FR-020

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-009 — Password recovery

**Features** — F-01-01, F-01-03, F-01-07

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Reset credentials MUST expire after 30 minutes and be single-use. Public responses MUST prevent account enumeration. Successful recovery MUST revoke all active sessions and Remember Me credentials, require fresh authentication and preserve redacted audit attribution.

**Related requirements** — FR-001, FR-003, FR-007

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-010 — Session eligibility

**Features** — F-01-01, F-01-04, F-01-05, F-01-06, F-01-08, F-14-06, F-14-10

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Ordinary sessions MUST have a 30-minute idle timeout and 12-hour absolute lifetime. Remembered authentication MUST be bounded to 30 days with security controls. Revoked, expired or ineligible sessions MUST NOT authorize access.

**Related requirements** — FR-001, FR-004, FR-005, FR-006, FR-008, FR-015, FR-019

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## BR-011 — Password protection

**Features** — F-01-01, F-01-03, F-01-04, F-01-06

**Sources** — PD-002, PD-003, PD-004; STD-019. **Actors** — Authorized users, administrators or system processes as applicable to the linked features.

**Rule** — Passwords MUST remain confidential. Single-factor passwords MUST have at least 15 characters and support a maximum of at least 64. Reject blocklisted passwords without arbitrary composition rules, silent truncation or periodic changes absent a security reason.

**Related requirements** — FR-001, FR-003, FR-004, FR-006

**Conditions** — Apply when the linked operation affects the described resource or access relationship. Reject violations without changing protected data.

**Rationale** — Preserve identity, access boundaries and accountable CRM records.

**Status** — Approved. Product Owner policy in Phase 02.3 instructions.

## US-001 — sign in and out securely

**Story** — As an eligible user, I want to sign in and out securely, so that I can access the CRM and end my session.

**Related** — F-01-01, FR-001, AC-001. **Source** — PD-003, STD-019. **Status** — Proposed.

## UC-001 — sign in and out securely

**Primary actor** — An eligible user. **Secondary actor** — System.

**Precondition** — Valid credentials.

**Trigger** — The actor requests to sign in and out securely.

**Main flow** — Sign in; confirm session; sign out.

**Alternative or exception** — Invalid credentials receive generic feedback. Preserve protected data and provide safe recovery guidance.

**Postcondition** — The authorized outcome is confirmed or no unauthorized change occurs.

**Related** — F-01-01, FR-001, AC-001. Apply the linked business rules in FR-001. **Status** — Proposed.

## US-002 — accept a valid invitation

**Story** — As an invited user, I want to accept a valid invitation, so that I can activate my administrator-managed account.

**Related** — F-01-02, FR-002, AC-003. **Source** — PD-003, STD-019. **Status** — Proposed.

## UC-002 — accept a valid invitation

**Primary actor** — An invited user. **Secondary actor** — System.

**Precondition** — A valid pending invitation.

**Trigger** — The actor requests to accept a valid invitation.

**Main flow** — Review invitation; set credentials; complete activation.

**Alternative or exception** — Expired or revoked invitations require a new authorized invitation. Preserve protected data and provide safe recovery guidance.

**Postcondition** — The authorized outcome is confirmed or no unauthorized change occurs.

**Related** — F-01-02, FR-002, AC-003. Apply the linked business rules in FR-002. **Status** — Proposed.

## US-003 — reset my password

**Story** — As a user recovering access, I want to reset my password, so that I can regain access securely.

**Related** — F-01-03, FR-003, AC-005. **Source** — PD-003, STD-019. **Status** — Proposed.

## UC-003 — reset my password

**Primary actor** — A user recovering access. **Secondary actor** — System.

**Precondition** — A recovery request.

**Trigger** — The actor requests to reset my password.

**Main flow** — Request recovery; validate credential; set a new password.

**Alternative or exception** — Invalid credentials leave the password unchanged. Preserve protected data and provide safe recovery guidance.

**Postcondition** — The authorized outcome is confirmed or no unauthorized change occurs.

**Related** — F-01-03, FR-003, AC-005. Apply the linked business rules in FR-003. **Status** — Proposed.

## ST-001 — Invitation · Accept

**Feature / requirement** — F-01-02, FR-002. **Sources** — PD-003, STD-019.

**Current state** — Pending. **Trigger** — Accept. **Target state** — Accepted.

**Authorized actor** — Invited recipient. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — Valid credential and current eligible assignments. Recheck current eligibility at the point of change.

**Side effects** — Consume credential and activate only when activation conditions hold. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-003, AC-004. **Status** — Proposed.

## ST-002 — Invitation · Expiry

**Feature / requirement** — F-01-02, FR-002. **Sources** — PD-003, STD-019.

**Current state** — Pending. **Trigger** — Expiry. **Target state** — Expired.

**Authorized actor** — System. **Permission** — System-controlled eligibility only.

**Preconditions and guards** — The 72-hour validity period has elapsed. Recheck current eligibility at the point of change.

**Side effects** — Reject subsequent acceptance. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-003, AC-004. **Status** — Proposed.

## ST-010 — Session · Revoke or logout

**Feature / requirement** — F-01-05, FR-005. **Sources** — PD-003, STD-019.

**Current state** — Valid. **Trigger** — Revoke or logout. **Target state** — Revoked.

**Authorized actor** — Session owner or authorized administrator. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — Actor may revoke the target session. Recheck current eligibility at the point of change.

**Side effects** — Reject further use. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-009, AC-010. **Status** — Proposed.

## ST-011 — Session · Expire

**Feature / requirement** — F-01-05, FR-005. **Sources** — PD-003, STD-019.

**Current state** — Valid. **Trigger** — Expire. **Target state** — Expired.

**Authorized actor** — System. **Permission** — System-controlled eligibility only.

**Preconditions and guards** — The applicable 30-minute idle or 12-hour absolute ordinary session limit has elapsed, or remembered authentication is no longer valid. Recheck current eligibility at the point of change.

**Side effects** — Reject further use and request authentication. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-009, AC-010. **Status** — Proposed.

## ST-012 — Recovery credential · Complete reset

**Feature / requirement** — F-01-03, FR-003. **Sources** — PD-003, STD-019.

**Current state** — Valid. **Trigger** — Complete reset. **Target state** — Consumed.

**Authorized actor** — Credential holder. **Permission** — Current actor authority for this resource and action, or valid self-service credential where applicable.

**Preconditions and guards** — Single-use credential is valid and new password meets policy. Recheck current eligibility at the point of change.

**Side effects** — Consume the credential, revoke all active sessions and Remember Me credentials, require fresh authentication and audit without secrets. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-005, AC-006. **Status** — Proposed.

## ST-013 — Recovery credential · Expire or revoke

**Feature / requirement** — F-01-03, FR-003. **Sources** — PD-003, STD-019.

**Current state** — Valid. **Trigger** — Expire or revoke. **Target state** — Invalid.

**Authorized actor** — System. **Permission** — System-controlled eligibility only.

**Preconditions and guards** — Expiry or revocation condition holds. Recheck current eligibility at the point of change.

**Side effects** — Reject reset and allow a safe new request. **Invalid transition** — Refuse without changing protected state; provide safe recovery guidance.

**Concurrency** — Competing changes must preserve the guard and consume single-use credentials at most once. **Audit** — Attribute sensitive changes and redact secrets. **Notification** — Notify only eligible recipients where a persistent event is required; delivery rules await Phase 02.8. **Feedback** — Confirm only the observed outcome.

**Acceptance** — AC-005, AC-006. **Status** — Proposed.

## EC-001 — Invitation accepted twice

**Related** — F-01-02, FR-002, AC-004. **Source** — STD-019.

**Trigger** — Two requests use the same credential. **Expected** — Only one acceptance may succeed. **Recovery** — Review the current invitation state before issuing a new invitation.

**Integrity** — No unauthorized or duplicate protected change may be committed. **Status** — Proposed.

## EC-002 — Inviter loses authority

**Related** — F-01-02, FR-002, AC-004. **Source** — STD-019.

**Trigger** — Acceptance follows inviter permission revocation. **Expected** — Revalidate assignments and reject invalid grants. **Recovery** — Request a new authorized invitation.

**Integrity** — No unauthorized or duplicate protected change may be committed. **Status** — Proposed.

## EC-003 — Recovery requests overlap

**Related** — F-01-03, FR-003, AC-006. **Source** — STD-019.

**Trigger** — Multiple reset requests arrive. **Expected** — Apply the reviewed replacement policy without exposing account existence. **Recovery** — Request a new credential if necessary.

**Integrity** — No unauthorized or duplicate protected change may be committed. **Status** — Proposed.

## EC-004 — Password update interrupted

**Related** — F-01-04, FR-004, AC-008. **Source** — STD-019.

**Trigger** — Connection fails before confirmation. **Expected** — Do not report success without confirmation. **Recovery** — Reauthenticate or check current status before retry.

**Integrity** — No unauthorized or duplicate protected change may be committed. **Status** — Proposed.

## EC-005 — Concurrent revocation

**Related** — F-01-05, FR-005, AC-010. **Source** — STD-019.

**Trigger** — Two requests revoke the same session. **Expected** — Revocation remains effective and cannot restore access. **Recovery** — Refresh session status.

**Integrity** — No unauthorized or duplicate protected change may be committed. **Status** — Proposed.

## EC-012 — Access denied during navigation

**Related** — F-01-09, FR-009, AC-018. **Source** — STD-019.

**Trigger** — A protected resource becomes inaccessible. **Expected** — Withhold details and show safe access guidance. **Recovery** — Return to an available view.

**Integrity** — No unauthorized or duplicate protected change may be committed. **Status** — Proposed.
