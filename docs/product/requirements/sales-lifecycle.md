# Sales lifecycle

Phase 02.4 defines Lead, Deal and Sales Pipeline behavior under approved policies PD-025. The [Leads](leads.md), [Deals](deals.md) and [Sales pipeline](sales-pipeline.md) specifications own feature details. Detailed requirements retain individual review status. Approved customer and access policies continue to apply through PD-020, PD-023 and PD-024.

## Domain model

| Concept | Business meaning |
| --- | --- |
| Lead | Prospect identity, source, status, score explanation, qualification evidence, owner, assignee, team and history. |
| Conversion | Attributed link from a qualified Lead to independently authorized customer records and an optional Deal. Retain the source identity and outcome. |
| Deal | Sales opportunity with owner, assignment, customer links, products, activities, value, currency, probability, expected closing date and outcome. |
| Pipeline | Ordered stages with stable identities, categories, defaults, validation and availability. |
| Stage | Position and entry rules for a Deal in a Pipeline. Stage identity survives reordering. |
| Outcome | Won or Lost closure with actor, time and applicable reason. Reopening preserves prior outcomes. |
| Activity and history | Independently authorized work and attributed business changes. Historical records retain their original context. |

## End-to-end workflow

Create or receive a Lead, assign eligible responsibility, record contact and qualification evidence, then evaluate duplicates. A qualified Lead may be converted under independent customer and Deal permissions. Resolve matches before creating records. Preserve the conversion link and return a confirmed outcome. Direct Deal creation follows the same customer and ownership guards. Move Open Deals through validated stages, update forecasts from authorized records and close with a Won or Lost outcome. Reopening requires explicit authority and a valid destination. Disqualified Leads retain their reason and may return to qualification under current authority.

A failed or uncertain conversion must be reconciled before retry. Bulk Won and Lost require explicit bulk authority, preview and confirmation. Each Deal requires current closure authority, a valid terminal Stage and required data, including Lost Reason. Independent eligible records may succeed. Bulk changes evaluate each record independently and report authorized outcomes. Archival preserves history and prevents ordinary changes until restoration. Technical transaction, locking and storage choices remain open.

## Forecast and analytics

For an eligible Open Deal, weighted value equals amount multiplied by probability divided by 100. For example, USD 10,000 at 20% plus USD 25,000 at 60% yields USD 17,000. Group by currency unless an approved conversion policy exists. Missing values are unknown and excluded with coverage disclosed. Won and Lost outcomes are reported separately. Apply current record access before aggregation.

| Metric | Numerator and denominator or calculation | Cohort and time |
| --- | --- | --- |
| Lead volume | Count distinct Leads | Created in selected window |
| Source distribution | Count by source divided by eligible Leads | Created cohort, include unknown source |
| Qualification rate | Qualified distinct Leads divided by eligible Leads | Created cohort, observed as of cutoff |
| Conversion rate | Converted distinct Leads divided by eligible Leads | Created cohort, observed as of cutoff |
| Lead response time | First contact time minus creation time | Contacted Leads in creation cohort |
| Deal win rate | Won divided by Won plus Lost | Closed in window, count latest closure per Deal |
| Sales cycle | Closure time minus creation time | Closed Deals in window |
| Pipeline value | Sum Open amounts by currency | Open at cutoff, expected close window |
| Weighted pipeline | Sum amount times probability divided by 100 | Same Open cohort and currency |
| Stage conversion | Distinct entrants reaching next stage divided by distinct entrants | Entry cohort with observation cutoff |
| Forecast accuracy | Compare forecast snapshot with actual Won value | Same currency and closing period |

Use explicit timezone and window boundaries. Return unavailable for zero denominators or absent timestamps. Deduplicate reopened records within the defined cohort and preserve historical snapshots. Metric definitions and attribution follow approved OQ-066. Global Sales Map and analytics consume authorized aggregates through their future owning phases.

## Dependencies and safeguards

Customer identity and relationships follow [Customer management](customer-management.md). Authentication and current grants follow [Authentication](authentication.md) and [Permission registry](permission-registry.md). Activities, notifications, analytics, global sales map and audit belong to their respective later modules. No related record is disclosed without independent access. Use current authorization at mutation time, record revisions and idempotent reconciliation for conversion and movement. Record actor, time, action, reason and before/after values where authorized. Never expose hidden matches or counts.

Lead qualification and conversion are separate from a numeric score. A Deal may originate directly or from a converted Lead. Ownership remains accountable responsibility, assignment is optional work delegation, and team association alone grants no access. Stage movement changes an Open Deal’s position, while Won and Lost record outcomes. A transfer maps to an eligible destination without rewriting prior history. Converted Leads cannot return to ordinary editing without an approved correction policy.

Approved sales policies are recorded in PD-025 and OQ-047 through OQ-068. OQ-069 retains technical coordination as an open architecture decision.

Use [STD-021](../product-standards.md) feedback channels. Show field errors inline, persistent recovery for uncertain outcomes and optional success toasts for confirmed user changes. Passive refresh has no success toast. Support Persian and English, RTL/LTR, isolated identifiers, localized dates and accessible keyboard movement with announced results. Respect reduced motion and retain focus after updates. Cards and stage colors require text labels and accessible contrast.

## Shared business rules

### BR-041

- Status · Proposed detail under approved PD-025.
- Sales authorization · Every action MUST use current resource-specific grants and eligible record scope. Pipeline visibility, ownership, assignment and team membership never grant unrelated permissions. Related records require independent authorization.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-223.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-05-01 / FR-068; F-05-02 / FR-069; F-05-05 / FR-072; F-05-06 / FR-073; F-05-09 / FR-076; F-05-10 / FR-077; F-05-12 / FR-079; F-06-01 / FR-080; F-06-02 / FR-081; F-06-07 / FR-086; F-06-09 / FR-088; F-06-10 / FR-089; F-06-13 / FR-092; F-07-01 / FR-094; F-07-03 / FR-096; F-07-10 / FR-103; F-07-11 / FR-104.

### BR-042

- Status · Proposed detail under approved PD-025.
- Ownership · A Lead or Deal MUST have one active eligible owner at assignment and MAY have one independent assigned user. Transfer requires source authority, eligible destination and delegation checks. Preserve history and flag inactive owners for authorized remediation.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-224.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-05-02 / FR-069; F-05-06 / FR-073; F-05-11 / FR-078; F-06-09 / FR-088.

### BR-043

- Status · Proposed detail under approved PD-025.
- Lead source · Source identifiers MUST remain stable across localized label changes. Inactive sources remain visible in authorized history and cannot be selected for new records.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-225.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-05-03 / FR-070.

### BR-044

- Status · Proposed detail under approved PD-025.
- Lead lifecycle · Lead Status MUST remain distinct from qualification, score, customer lifecycle and Deal outcome. Converted Leads retain history and cannot return to ordinary editing.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-226.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-05-01 / FR-068; F-05-02 / FR-069; F-05-04 / FR-071; F-05-07 / FR-074.

### BR-045

- Status · Proposed detail under approved PD-025.
- Lead scoring · Explainable rules MUST use permitted business signals. Missing data is neutral. Bound scores to 0–100, record rule version and explain contributions. Recalculate on relevant changes. Score never automatically qualifies a Lead.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-227.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-05-04 / FR-071; F-05-05 / FR-072; F-05-07 / FR-074.

### BR-046

- Status · Proposed detail under approved PD-025.
- Qualification · Qualification MUST record an explicit authorized decision and relevant evidence. Disqualification requires a reason. Requalification requires current permission and a reasoned transition.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-228.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-05-07 / FR-074.

### BR-047

- Status · Proposed detail under approved PD-025.
- Conversion · A qualified Lead MUST create or link an authorized Contact, optionally link or create a Company and optionally create a Deal. Validate each action independently. Preserve one successful conversion outcome and prevent partial contradictory results or silent customer overwrites.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-229.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-05-08 / FR-075.

### BR-048

- Status · Proposed detail under approved PD-025.
- Duplicate handling · Use combined normalized signals to identify candidates. Reveal only independently authorized identities and counts. Overrides require explicit authority and attribution. Never automatically merge.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-230.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-05-02 / FR-069; F-05-04 / FR-071; F-05-08 / FR-075; F-05-09 / FR-076; F-05-10 / FR-077.

### BR-049

- Status · Proposed detail under approved PD-025.
- Conversion history · Record source Lead, actor, time, created versus linked records and outcome. Preserve immutable historical attribution and filter related references by current access.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-231.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-06-02 / FR-081.

### BR-050

- Status · Proposed detail under approved PD-025.
- Deal identity · A new Deal MUST use an active Pipeline and Open Stage, eligible owner and title. Direct creation is allowed. At least one valid Contact or Company is required under OQ-053.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-232.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-06-01 / FR-080; F-06-03 / FR-082.

### BR-051

- Status · Proposed detail under approved PD-025.
- Monetary values · Keep value and currency together. Distinguish unknown from zero and reject negative values under the proposal. Record value changes. Never treat Deal Value as collected payment or silently reprice historical values.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-233.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-06-04 / FR-083; F-06-08 / FR-087.

### BR-052

- Status · Proposed detail under approved PD-025.
- Probability · Use the destination default after a successful different Stage entry. An authorized reasoned override may follow. Validate bounds of 0–100. Won uses 100 and Lost uses 0. Lead Score is independent. Default changes apply to subsequent Stage entries under OQ-063. Failed moves, reordering and configuration changes do not reset existing overrides. A successful move to a different Stage applies the destination default under OQ-071. Preserve previous overrides in history. Failed or cancelled moves, reordering and configuration changes do not reset existing values.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-234.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-06-04 / FR-083; F-06-05 / FR-084; F-06-11 / FR-090; F-07-06 / FR-099.

### BR-053

- Status · Proposed detail under approved PD-025.
- Closing dates · Expected close is a date-only business value. Stage movement MUST NOT silently change it. Record actual closure separately. An overdue Open Deal remains Open.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-223.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-06-06 / FR-085; F-07-10 / FR-103.

### BR-054

- Status · Proposed detail under approved PD-025.
- Customer relationships · Validate current independent access and eligibility for each Contact and Company. Preserve historical links when a Contact changes Company. Do not require all Deal Contacts to belong to the current Company or transfer related ownership.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-224.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-05-08 / FR-075; F-05-09 / FR-076; F-06-02 / FR-081; F-06-07 / FR-086; F-07-10 / FR-103.

### BR-055

- Status · Proposed detail under approved PD-025.
- Product references · Validate eligible product or service references and positive quantities. Preserve relevant price context where authorized. Product changes MUST NOT silently reprice historical Deals. Pricing and commercial line rules remain Phase 02.5.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-225.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-06-08 / FR-087.

### BR-056

- Status · Proposed detail under approved PD-025.
- Deal outcomes · Open, Won and Lost MUST agree with Stage category. Closure requires authorized action and required information, including a Lost Reason for Lost. Reopening requires separate authority and reason and preserves prior outcomes and commercial records.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-226.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-06-03 / FR-082; F-06-06 / FR-085; F-06-10 / FR-089; F-06-11 / FR-090; F-06-12 / FR-091; F-06-14 / FR-093; F-07-07 / FR-100.

### BR-057

- Status · Proposed detail under approved PD-025.
- Deal retention · Archive is non-destructive and distinct from outcome. Preserve history and authorized reporting. Permanent deletion requires explicit permission, retention and dependency eligibility and confirmation. Disable deletion until those policies exist.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-227.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-06-03 / FR-082; F-06-09 / FR-088; F-07-01 / FR-094; F-07-02 / FR-095; F-07-03 / FR-096; F-07-08 / FR-101.

### BR-058

- Status · Proposed detail under approved PD-025.
- Pipeline access · Pipeline configuration and visibility MUST require explicit grants. Team applicability cannot grant Deal access. A Deal transfer requires authority for source and destination and preserves ownership and outcome guards.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-228.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-06-11 / FR-090; F-07-01 / FR-094; F-07-02 / FR-095; F-07-05 / FR-098; F-07-06 / FR-099; F-07-08 / FR-101; F-07-09 / FR-102; F-07-12 / FR-105.

### BR-059

- Status · Proposed detail under approved PD-025.
- Stage identity · Stages MUST retain stable identifiers across renaming and reordering. Use explicit Open, Won and Lost categories. Every active Pipeline requires at least one Open Stage, exactly one Won Stage and exactly one Lost Stage. Names and colors cannot determine outcome.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-229.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-06-05 / FR-084; F-06-13 / FR-092; F-07-02 / FR-095; F-07-04 / FR-097; F-07-07 / FR-100; F-07-12 / FR-105; F-07-13 / FR-106.

### BR-060

- Status · Proposed detail under approved PD-025.
- Transition guards · Validate current authorization, Stage rules, required data and outcome consistency before movement. Forward, backward and skipped movement is allowed when valid. A terminal drop requires closure or reopening guards. Cross-Pipeline transfer requires an explicit destination Stage. Never infer a mapping from names.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-230.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-07-08 / FR-101.

### BR-061

- Status · Proposed detail under approved PD-025.
- Sales metrics · Filter underlying records by current authorization. Define cohorts, dates and zero-denominator behavior explicitly. Keep currencies separate. Weighted value equals value times effective probability divided by 100. Distinguish current state from historical events.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-231.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-05-12 / FR-079; F-06-01 / FR-080; F-06-04 / FR-083; F-07-03 / FR-096; F-07-11 / FR-104.

### BR-062

- Status · Proposed detail under approved PD-025.
- Bulk operations · Authorize each record and destination independently. Report selected, eligible, successful and failed counts safely. Permit partial success for independent changes and atomic outcomes where invariants require. Confirm high-impact actions and reconcile before retry.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-232.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-05-11 / FR-078; F-06-14 / FR-093.

### BR-063

- Status · Proposed detail under approved PD-025.
- Concurrency · Recheck current access, lifecycle, destination and rules at change time. Reject stale conflicting changes. A lost response leaves outcome uncertain until reconciled. Retries MUST NOT duplicate conversions or transitions.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-233.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-05-01 / FR-068; F-05-04 / FR-071; F-05-05 / FR-072; F-05-06 / FR-073; F-05-08 / FR-075; F-05-11 / FR-078; F-06-02 / FR-081; F-06-03 / FR-082; F-06-07 / FR-086; F-06-08 / FR-087; F-06-11 / FR-090; F-06-14 / FR-093; F-07-04 / FR-097; F-07-05 / FR-098; F-07-07 / FR-100; F-07-13 / FR-106.

### BR-064

- Status · Proposed detail under approved PD-025.
- History and audit · Record actor, resource, operation, outcome, time and redacted changes for sensitive actions. Successful business transitions require confirmed outcomes. Failed or cancelled visual moves are not transitions. Notifications follow Phase 02.8 eligibility.
- Authorization · Apply current operation-specific grants and eligible scope.
- Preconditions · Evaluate the relevant business state and dependencies.
- Outcome · Preserve valid state and attributable history on success or refusal.
- Acceptance · AC-234.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-021.
- Features and requirements · F-05-10 / FR-077; F-05-12 / FR-079; F-06-04 / FR-083; F-06-05 / FR-084; F-06-10 / FR-089; F-06-12 / FR-091; F-06-13 / FR-092; F-07-04 / FR-097; F-07-05 / FR-098; F-07-06 / FR-099; F-07-08 / FR-101; F-07-09 / FR-102; F-07-10 / FR-103; F-07-11 / FR-104; F-07-12 / FR-105; F-07-13 / FR-106.

## State transitions

Each transition requires current authorization, a matching revision and a durable attributed history entry. Rejected changes preserve the confirmed state. The following transitions are proposed.

### ST-026

- Status · Proposed.
- From and to · New → Contacted.
- Actor · Sales Representative.
- Permission · `leads.update` with current record scope.
- Trigger · Record contact.
- Preconditions and guards · An eligible New Lead and contact evidence.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-151.

### ST-027

- Status · Proposed.
- From and to · Contacted → In Qualification.
- Actor · Sales Representative.
- Permission · `leads.qualify` with current record scope.
- Trigger · Start qualification.
- Preconditions and guards · An eligible Contacted Lead.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-157.

### ST-028

- Status · Proposed.
- From and to · In Qualification → Qualified.
- Actor · Sales Representative.
- Permission · `leads.qualify` with current record scope.
- Trigger · Confirm qualification.
- Preconditions and guards · Required business evidence is complete.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-157.

### ST-029

- Status · Proposed.
- From and to · In Qualification → Disqualified.
- Actor · Sales Representative.
- Permission · `leads.qualify` with current record scope.
- Trigger · Disqualify.
- Preconditions and guards · A reason is supplied.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-158.

### ST-030

- Status · Proposed.
- From and to · Disqualified → In Qualification.
- Actor · Sales Manager.
- Permission · `leads.qualify` with current record scope.
- Trigger · Reassess.
- Preconditions and guards · A reason for reassessment is recorded.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-158.

### ST-031

- Status · Proposed.
- From and to · Qualified → Converted.
- Actor · Sales Representative.
- Permission · `leads.convert` with current record scope.
- Trigger · Confirm conversion.
- Preconditions and guards · Qualified Lead, resolved matches and independent target permissions.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-159.

### ST-032

- Status · Proposed.
- From and to · Open → Won.
- Actor · Sales Representative.
- Permission · `deals.close_won` with current record scope.
- Trigger · Confirm Won.
- Preconditions and guards · Open Deal and valid closing information.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-189.

### ST-033

- Status · Proposed.
- From and to · Open → Lost.
- Actor · Sales Representative.
- Permission · `deals.close_lost` with current record scope.
- Trigger · Confirm Lost.
- Preconditions and guards · Open Deal and eligible Lost Reason.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-190.

### ST-034

- Status · Proposed.
- From and to · Won → Open.
- Actor · Sales Manager.
- Permission · `deals.reopen` with current record scope.
- Trigger · Reopen Won Deal.
- Preconditions and guards · Valid active destination and explicit reopening authority.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-189.

### ST-035

- Status · Proposed.
- From and to · Lost → Open.
- Actor · Sales Manager.
- Permission · `deals.reopen` with current record scope.
- Trigger · Reopen Lost Deal.
- Preconditions and guards · Valid active destination and explicit reopening authority.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-190.

### ST-036

- Status · Proposed.
- From and to · Open stage A → Open stage B.
- Actor · Sales Representative.
- Permission · `deals.move_stage` with current record scope.
- Trigger · Move to stage.
- Preconditions and guards · Open Deal and destination entry guards pass.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-203.

### ST-037

- Status · Proposed.
- From and to · Pipeline A → Pipeline B.
- Actor · Sales Manager.
- Permission · `deals.transfer_pipeline` with current record scope.
- Trigger · Transfer.
- Preconditions and guards · Eligible destination Pipeline and mapped Stage.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-204.

### ST-038

- Status · Proposed.
- From and to · Active pipeline → Archived pipeline.
- Actor · Sales Manager.
- Permission · `pipelines.archive` with current record scope.
- Trigger · Archive Pipeline.
- Preconditions and guards · Active Deal dependencies are resolved.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-197.

### ST-039

- Status · Proposed.
- From and to · Archived pipeline → Active pipeline.
- Actor · Sales Manager.
- Permission · `pipelines.restore` with current record scope.
- Trigger · Restore Pipeline.
- Preconditions and guards · Configuration remains valid.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-198.

### ST-040

- Status · Proposed.
- From and to · Active stage → Archived stage.
- Actor · Sales Manager.
- Permission · `pipelines.manage_stages` with current record scope.
- Trigger · Archive Stage.
- Preconditions and guards · Dependent Deals are resolved and history retained.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-199.

### ST-041

- Status · Proposed.
- From and to · Archived stage → Active stage.
- Actor · Sales Manager.
- Permission · `pipelines.manage_stages` with current record scope.
- Trigger · Restore Stage.
- Preconditions and guards · Ordering and destination eligibility are valid.
- Invalid transition · Preserve confirmed state and provide safe recovery.
- Concurrency · Recheck authority and revision at commit; reconcile uncertain outcomes before retry.
- Audit · Record actor, timestamp, reason and prior and resulting state with redaction.
- Feedback · Announce confirmed results and retain actionable failures.
- Effects · Record actor, timestamp and prior and resulting state; refresh scoped views. Refuse stale or invalid requests with safe recovery feedback.
- Rules · BR-041, BR-063, BR-064.
- Acceptance · AC-200.

### US-015

- Status · Proposed.
- As Administrator, I want to configure eligible pipelines so that authorized sales work remains consistent and attributable.

### UC-015

- Status · Proposed.
- Actor · Administrator.
- Preconditions · Current operation-specific authorization and eligible records.
- Trigger · Review configuration permission and create a valid Pipeline.
- Main flow · Review configuration permission and create a valid Pipeline. Confirm the outcome and record attribution.
- Postcondition · An active Pipeline with stable Stage identities.
- Alternative · Invalid configuration is refused without changing active stages.

### US-016

- Status · Proposed.
- As Sales Manager, I want to assign eligible Leads so that authorized sales work remains consistent and attributable.

### UC-016

- Status · Proposed.
- Actor · Sales Manager.
- Preconditions · Current operation-specific authorization and eligible records.
- Trigger · Select team Leads and an eligible destination user.
- Main flow · Select team Leads and an eligible destination user. Confirm the outcome and record attribution.
- Postcondition · Attributed per-record assignment results.
- Alternative · Cross-team records without authority are excluded and reported safely.

### US-017

- Status · Proposed.
- As Sales Representative, I want to qualify and convert a Lead so that authorized sales work remains consistent and attributable.

### UC-017

- Status · Proposed.
- Actor · Sales Representative.
- Preconditions · Current operation-specific authorization and eligible records.
- Trigger · Record evidence, resolve matches and confirm authorized targets.
- Main flow · Record evidence, resolve matches and confirm authorized targets. Confirm the outcome and record attribution.
- Postcondition · One conversion with preserved history.
- Alternative · A failed or repeated request reconciles before retry.

### US-018

- Status · Proposed.
- As Account Manager, I want to create an authorized Deal so that authorized sales work remains consistent and attributable.

### UC-018

- Status · Proposed.
- Actor · Account Manager.
- Preconditions · Current operation-specific authorization and eligible records.
- Trigger · Select independently permitted customer links and enter value and currency.
- Main flow · Select independently permitted customer links and enter value and currency. Confirm the outcome and record attribution.
- Postcondition · A direct Deal with eligible relationships.
- Alternative · Restricted customer records cannot be selected or inferred.

### US-019

- Status · Proposed.
- As Analyst, I want to review scoped sales metrics so that authorized sales work remains consistent and attributable.

### UC-019

- Status · Proposed.
- Actor · Analyst.
- Preconditions · Current operation-specific authorization and eligible records.
- Trigger · Choose a cohort, currency and reporting window.
- Main flow · Choose a cohort, currency and reporting window. Confirm the outcome and record attribution.
- Postcondition · Permission-filtered aggregates with defined denominators.
- Alternative · Missing values and empty cohorts show unavailable results.

### US-020

- Status · Proposed.
- As Viewer, I want to inspect a permitted pipeline so that authorized sales work remains consistent and attributable.

### UC-020

- Status · Proposed.
- Actor · Viewer.
- Preconditions · Current operation-specific authorization and eligible records.
- Trigger · Open the board and review permitted cards.
- Main flow · Open the board and review permitted cards. Confirm the outcome and record attribution.
- Postcondition · Read-only stages and scoped counts.
- Alternative · Movement without a grant is denied safely.

### US-021

- Status · Proposed.
- As Authorized custom-role user, I want to move a Deal by keyboard so that authorized sales work remains consistent and attributable.

### UC-021

- Status · Proposed.
- Actor · Authorized custom-role user.
- Preconditions · Current operation-specific authorization and eligible records.
- Trigger · Select a permitted card, choose an eligible Stage and confirm.
- Main flow · Select a permitted card, choose an eligible Stage and confirm. Confirm the outcome and record attribution.
- Postcondition · The validated transition is announced and focus retained.
- Alternative · A stale revision restores the confirmed position.

### US-022

- Status · Proposed.
- As System-controlled process, I want to reconcile a conversion so that authorized sales work remains consistent and attributable.

### UC-022

- Status · Proposed.
- Actor · System-controlled process.
- Preconditions · Current operation-specific authorization and eligible records.
- Trigger · Receive an uncertain result and inspect the existing operation outcome.
- Main flow · Receive an uncertain result and inspect the existing operation outcome. Confirm the outcome and record attribution.
- Postcondition · Preserve the single confirmed result and attribution.
- Alternative · Keep unresolved work pending without duplicate creation.

### EC-021

- Status · Proposed.
- Case · Duplicate conversion requests.
- Expected · Return the reconciled existing outcome without creating duplicate records.

### EC-022

- Status · Proposed.
- Case · Permission revoked during edit.
- Expected · Reject the mutation and refresh authorized data.

### EC-023

- Status · Proposed.
- Case · Hidden duplicate.
- Expected · Offer safe review without revealing hidden identity.

### EC-024

- Status · Proposed.
- Case · Inactive owner.
- Expected · Flag remediation and require authorized reassignment.

### EC-025

- Status · Proposed.
- Case · Concurrent stage moves.
- Expected · Reject stale revision and refresh the confirmed stage.

### EC-026

- Status · Proposed.
- Case · Bulk partial failure.
- Expected · Report authorized per-record results and retry only unresolved records.

### EC-027

- Status · Proposed.
- Case · Mixed currencies.
- Expected · Group separately and disclose missing conversion policy.

### EC-028

- Status · Proposed.
- Case · Missing probability.
- Expected · Mark forecast unavailable for the affected record.

### EC-029

- Status · Proposed.
- Case · Reopened closure.
- Expected · Preserve previous outcome and apply the cohort policy.

### EC-030

- Status · Proposed.
- Case · Archived destination.
- Expected · Refuse the move and offer eligible destinations.

### EC-031

- Status · Proposed.
- Case · Keyboard cancellation.
- Expected · Keep the original position and restore focus.

### EC-032

- Status · Proposed.
- Case · Uncertain network outcome.
- Expected · Reconcile current state before retrying.

### AC-223

- Status · Proposed.
- Given · A conversion has already completed.
- When · The same request is submitted again.
- Then · Return the authorized existing outcome without creating another record.

### AC-224

- Status · Proposed.
- Given · A user loses permission during editing.
- When · The user saves.
- Then · Reject the change and refresh eligible data.

### AC-225

- Status · Proposed.
- Given · A matching record is outside the actor’s scope.
- When · Duplicate detection runs.
- Then · Show a safe review message without identity or count.

### AC-226

- Status · Proposed.
- Given · The accountable owner becomes inactive.
- When · A record is reviewed.
- Then · Flag remediation and require authorized reassignment.

### AC-227

- Status · Proposed.
- Given · Two actors move the same Deal.
- When · The stale revision is submitted.
- Then · Preserve the confirmed stage and offer refresh.

### AC-228

- Status · Proposed.
- Given · A bulk assignment contains an ineligible record.
- When · The operation completes.
- Then · Report authorized per-record results and retry only unresolved work.

### AC-229

- Status · Proposed.
- Given · Open Deals use different currencies.
- When · The forecast is requested.
- Then · Group amounts by currency and disclose the conversion policy gap.

### AC-230

- Status · Proposed.
- Given · An Open Deal has no probability.
- When · The forecast is requested.
- Then · Mark its weighted value unavailable and disclose coverage.

### AC-231

- Status · Proposed.
- Given · A closed Deal is reopened.
- When · The next report is generated.
- Then · Preserve prior closure history and apply the selected cohort rule.

### AC-232

- Status · Proposed.
- Given · A sales record is outside the actor’s scope.
- When · A list and aggregate are requested.
- Then · Exclude the record from results and counts.

### AC-233

- Status · Proposed.
- Given · Persian and English locales are available.
- When · The user views a dated sales event.
- Then · Localize dates and isolate canonical identifiers in both directions.

### AC-234

- Status · Proposed.
- Given · A keyboard user enables reduced motion.
- When · The user moves a card and confirms.
- Then · Announce the result, retain focus and suppress nonessential motion.

### NFR-010

- Status · Proposed.
- Requirement · Sales data and aggregates must enforce current scope and avoid unauthorized disclosure.
- Verification · Review observable behavior with authorized and denied actors in both locales where applicable.
- Acceptance · AC-232.

### NFR-011

- Status · Proposed.
- Requirement · Sales feedback and dates must support Persian and English with correct bidirectional presentation.
- Verification · Review observable behavior with authorized and denied actors in both locales where applicable.
- Acceptance · AC-233.

### NFR-012

- Status · Proposed.
- Requirement · Sales board actions must support keyboard operation, visible focus, announcements and reduced motion.
- Verification · Review observable behavior with authorized and denied actors in both locales where applicable.
- Acceptance · AC-234.

## Phase 02.4 acceptance review

Policy approval and detailed record approval remain separate. The following coverage assessment uses the feature requirements and their acceptance criteria. Technical mechanism selection stays deferred.

| Feature | Coverage | Review evidence or remaining gap |
| --- | --- | --- |
| F-05-01 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-05-02 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-05-03 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-05-04 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-05-05 | Specified | OQ-070 defines configurable scoring and overrides. |
| F-05-06 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-05-07 | Partially Specified | Qualification evidence must remain independent of score. OQ-070 governs score configuration and overrides |
| F-05-08 | Specified | Product outcome and guarded acceptance scenario are specified. Technical mechanisms retain their separate review status. |
| F-05-09 | Specified | OQ-046 defines authorized warnings and overrides. Matching algorithms remain deferred. |
| F-05-10 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-05-11 | Partially Specified | Bulk selection and recovery boundaries need detailed review |
| F-05-12 | Specified | Product outcome and guarded acceptance scenario are specified. Technical mechanisms retain their separate review status. |
| F-06-01 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-06-02 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-06-03 | Partially Specified | Deletion eligibility remains open under OQ-042 |
| F-06-04 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-06-05 | Specified | OQ-071 defines probability after a successful Stage change. |
| F-06-06 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-06-07 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-06-08 | Specified | Product outcome and guarded acceptance scenario are specified. Technical mechanisms retain their separate review status. |
| F-06-09 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-06-10 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-06-11 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-06-12 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-06-13 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-06-14 | Specified | OQ-072 defines controlled bulk closure. |
| F-07-01 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-07-02 | Partially Specified | Terminal categories are fixed; detailed configuration safeguards require review |
| F-07-03 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-07-04 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-07-05 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-07-06 | Specified | OQ-071 distinguishes Stage defaults and effective overrides. |
| F-07-07 | Partially Specified | Required Stage field configuration needs detailed review |
| F-07-08 | Partially Specified | Dependency resolution and explicit migration need detailed review |
| F-07-09 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-07-10 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-07-11 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-07-12 | Specified | Approved policy and linked functional and acceptance records define observable behavior |
| F-07-13 | Specified | Approved policy and linked functional and acceptance records define observable behavior |

## Approved scoring policy

OQ-070 defines configurable default weights of Customer Fit 25%, Purchase Intent 25%, Engagement 20%, Budget and Readiness 20%, and Contactability 10%. Default bands are Cold 0–39, Warm 40–69 and Hot 70–100. Validate consistent weights and complete non-overlapping bands. Preserve calculated and effective scores separately. Record override actor, time, reason, previous and resulting values. Removal restores the current calculated score. Missing inputs remain unknown. Qualification remains independent. Rule syntax, normalization and precision remain technical decisions.
