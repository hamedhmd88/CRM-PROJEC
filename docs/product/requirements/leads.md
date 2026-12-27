# Leads requirements

Phase 02.4 policies are approved under PD-025. Detailed requirements remain subject to individual review. Shared rules, workflow, state transitions and cross-module dependencies are owned by [Sales lifecycle](sales-lifecycle.md). Authorization follows [Organization and access](organization-and-access.md). Feature identifiers and names follow the [catalog](../feature-catalog.md).

## Information and workflow

The Lead model includes a display name, source identifier, status, accountable owner, optional assignee and team, optional business channels, geography, score and score explanation, qualification evidence and conversion history. Preserve original names and distinguish unknown source from Other.

A Lead enters New, moves through contact and explicit qualification, and may be disqualified with a reason. Reassessment requires an attributed decision. Conversion requires a qualified Lead, safe duplicate review and independent authorization for each target. Contact association is required, with optional Company and Deal creation. Preserve existing customer fields unless a separately authorized edit is confirmed. Retain the source Lead and conversion links. A failed conversion leaves no partial business outcome.

Scoring uses explainable versioned rules. Recalculation records the rule version and reason. A score never grants qualification or conversion authority. Bulk assignment uses current eligibility per record and reports partial results safely.

## F-05-01 — Leads List

### FR-068

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · leads.view with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. List authorized Leads with search, sorting, pagination, column preferences and source, status, score, owner, assignee, team, geography and date filters. Distinguish converted visibility and empty, denied and failed states.
- Rules · BR-041, BR-044, BR-063.
- Decisions · OQ-047. See [open questions](open-questions.md).
- Acceptance · AC-145, AC-146.

### AC-145

- Related · FR-068.

- Status · Proposed.
- Given · A viewer has access to two of five Leads.
- When · The viewer filters by owner.
- Then · Only permitted rows and counts appear.

### AC-146

- Related · FR-068.

- Status · Proposed.
- Given · The viewer has no Lead access.
- When · The list is requested.
- Then · Return a safe denied state without hidden counts.

## F-05-02 — Lead Details

### FR-069

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · leads.view with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Show permitted Lead identity, source, status, score explanation, qualification, ownership, related customer references and conversion history. Support authorized creation and editing with required identity and owner.
- Rules · BR-041, BR-042, BR-044, BR-048.
- Decisions · OQ-047, OQ-051. See [open questions](open-questions.md).
- Acceptance · AC-147, AC-148.

### AC-147

- Related · FR-069.

- Status · Proposed.
- Given · An authorized user has a valid name and owner.
- When · The user creates a Lead.
- Then · Create one New Lead with attribution.

### AC-148

- Related · FR-069.

- Status · Proposed.
- Given · A related Contact is restricted.
- When · The user opens Lead details.
- Then · Withhold the Contact and its identifying metadata.

## F-05-03 — Lead Source

### FR-070

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · leads.manage_sources with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Assign and edit a stable source identifier with localized labels. Inactive sources remain visible in history and cannot be selected for new Leads. Configurable initial source examples include website, referral, direct inquiry, social, event, email, phone, partner, manual, import, other and unknown.
- Rules · BR-043.
- Decisions · OQ-048. See [open questions](open-questions.md).
- Acceptance · AC-149, AC-150.

### AC-149

- Related · FR-070.

- Status · Proposed.
- Given · An active source exists.
- When · An editor selects it.
- Then · Save its identifier and display the localized label.

### AC-150

- Related · FR-070.

- Status · Proposed.
- Given · A source is inactive.
- When · A new Lead selects it.
- Then · Reject the selection.

## F-05-04 — Lead Status

### FR-071

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · leads.update with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Track explicit Lead status transitions. Use New, Contacted, In Qualification, Qualified, Disqualified and Converted. Require qualification decisions for Qualified or Disqualified and prevent ordinary edits after conversion.
- Rules · BR-044, BR-045, BR-048, BR-063.
- Decisions · OQ-049. See [open questions](open-questions.md).
- Acceptance · AC-151, AC-152.

### AC-151

- Related · FR-071.

- Status · Proposed.
- Given · A New Lead is eligible for contact.
- When · An authorized actor marks it Contacted.
- Then · Record the transition and actor.

### AC-152

- Related · FR-071.

- Status · Proposed.
- Given · A Converted Lead exists.
- When · An ordinary edit requests New.
- Then · Reject the transition and preserve history.

## F-05-05 — Rule-based Lead Scoring

### FR-072

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · leads.manage_scoring with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Calculate an explainable 0–100 score from versioned permitted rules. OQ-070 supplies configurable default weights and bands. Keep calculated and effective scores separate. A reasoned authorized override records actor, time, previous and resulting values. Removing it restores the current calculated score. Missing inputs remain unknown and cannot automatically qualify a Lead. Show contributions, bounds, calculation time and missing data. Recalculate on relevant input or rule version changes under approved policy. Apply approved defaults and attributable overrides under OQ-070.
- Rules · BR-045, BR-041, BR-063.
- Decisions · OQ-050, OQ-070. See [open questions](open-questions.md).
- Acceptance · AC-153, AC-154.

### AC-153

- Related · FR-072.

- Status · Proposed.
- Given · A new scoring configuration is saved.
- When · Defaults are requested.
- Then · Provide the five OQ-070 weights and Cold 0–39, Warm 40–69, Hot 70–100. Reject overlapping or incomplete bands.

### AC-154

- Related · FR-072.

- Status · Proposed.
- Given · A calculated score has an authorized override.
- When · The override is removed.
- Then · Restore the current calculated score and retain attributed history. Unknown inputs remain unknown.

## F-05-06 — Lead Assignment

### FR-073

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · leads.assign with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Assign one eligible owner and an optional independent assignee and team. Require source and destination authority for reassignment. Preserve inactive-owner history and flag remediation. No automated routing is implied.
- Rules · BR-042, BR-041, BR-063.
- Decisions · OQ-047, OQ-067. See [open questions](open-questions.md).
- Acceptance · AC-155, AC-156.

### AC-155

- Related · FR-073.

- Status · Proposed.
- Given · An eligible destination and explicit assignment grant exist.
- When · The actor confirms reassignment.
- Then · Record new responsibility and preserve prior attribution.

### AC-156

- Related · FR-073.

- Status · Proposed.
- Given · The destination team is archived.
- When · Assignment is requested.
- Then · Reject the change and keep the prior owner.

## F-05-07 — Lead Qualification

### FR-074

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · leads.qualify with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Record explicit qualification with business need, fit, contactability and optional budget, authority and timeline. Require reason for disqualification. Permit reasoned authorized requalification. A high score cannot qualify a Lead automatically.
- Rules · BR-045, BR-046, BR-044.
- Decisions · OQ-049. See [open questions](open-questions.md).
- Acceptance · AC-157, AC-158.

### AC-157

- Related · FR-074.

- Status · Proposed.
- Given · A Lead has reviewed qualification information.
- When · An authorized actor qualifies it.
- Then · Record the decision, actor and time.

### AC-158

- Related · FR-074.

- Status · Proposed.
- Given · A Lead has no qualification decision.
- When · Its score rises to the maximum.
- Then · Do not change qualification automatically.

## F-05-08 — Lead Conversion

### FR-075

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · leads.convert with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Convert a qualified Lead once as a single business outcome. Create or link an authorized Contact, optionally link or create a Company and optionally create a Deal. Preview mappings and conflicts, confirm and preserve ownership and history. Validate every resulting operation independently.
- Rules · BR-047, BR-048, BR-054, BR-063.
- Decisions · OQ-051, OQ-052, OQ-068. See [open questions](open-questions.md).
- Acceptance · AC-159, AC-160.

### AC-159

- Related · FR-075.

- Status · Proposed.
- Given · A qualified Lead and an authorized existing Contact exist.
- When · The actor confirms conversion without Company or Deal.
- Then · Record one conversion linking the Contact without modifying it.
- Review scenario · Given A qualified Lead is converted twice concurrently, when Both requests target the same conversion, then Preserve one successful outcome with authorized Contact linkage and reconcile the other request.


### AC-160

- Related · FR-075.

- Status · Proposed.
- Given · A required destination grant is missing or conversion is already complete.
- When · Conversion is submitted.
- Then · Reject or return the prior authorized result without duplicate or partial creation.

## F-05-09 — Duplicate Detection

### FR-076

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · leads.review_duplicates with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Detect exact and potential Lead matches against Leads, Contacts and Companies, including archived and converted records. Use normalized channels, names and company evidence. Show authorized candidates only and audit explicit override. Never merge automatically.
- Rules · BR-048, BR-054, BR-041.
- Decisions · OQ-052. See [open questions](open-questions.md).
- Acceptance · AC-161, AC-162.

### AC-161

- Related · FR-076.

- Status · Proposed.
- Given · Two Leads share a business email.
- When · A user reviews candidates.
- Then · Show eligible candidates and allow an explicitly authorized reasoned override without merging.

### AC-162

- Related · FR-076.

- Status · Proposed.
- Given · A matching Contact is inaccessible.
- When · A user checks duplicates.
- Then · Do not disclose identity, counts or details. Matching does not establish uniqueness.

## F-05-10 — Conversion History

### FR-077

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · leads.view_conversion_history with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Show immutable conversion history with source Lead, actor, time, outcome, created versus linked references and relevant ownership. Filter each reference by current access and retain history after related changes.
- Rules · BR-048, BR-064, BR-041.
- Decisions · OQ-051. See [open questions](open-questions.md).
- Acceptance · AC-163, AC-164.

### AC-163

- Related · FR-077.

- Status · Proposed.
- Given · A Lead was converted to an existing Contact.
- When · An authorized viewer opens history.
- Then · Show linked versus created status and permitted attribution.

### AC-164

- Related · FR-077.

- Status · Proposed.
- Given · A resulting Deal is restricted.
- When · History is viewed.
- Then · Withhold its identity and details.

## F-05-11 — Bulk Assignment

### FR-078

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · leads.assign with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Support explicit and filtered multi-selection for bulk assignment. Validate each Lead, destination, current delegation and converted status. Confirm high-impact actions, report partial outcomes and reconcile before retry.
- Rules · BR-042, BR-062, BR-063.
- Decisions · OQ-047, OQ-068. See [open questions](open-questions.md).
- Acceptance · AC-165, AC-166.

### AC-165

- Related · FR-078.

- Status · Proposed.
- Given · Three selected Leads include one ineligible record.
- When · An authorized actor assigns an eligible user.
- Then · Report selected, eligible, successful and failed counts without hidden details.

### AC-166

- Related · FR-078.

- Status · Proposed.
- Given · A response is interrupted.
- When · The actor retries.
- Then · Reconcile completed assignments before retrying outstanding records.

## F-05-12 — Lead Analytics

### FR-079

- Status · Proposed.
- Actor · Authorized sales user or configuration steward, subject to the operation-specific grant.
- Preconditions · Current permission and eligible scope, valid record state and applicable shared guards.
- Sources · PD-020, PD-023, PD-024, PD-025, STD-019, STD-021.
- Authorization · leads.view_analytics with current resource and related-record scope.
- Outcome · Confirm eligible changes or return a safe, actionable refusal.
- Requirement · The system MUST support the following behavior. Provide permission-scoped Lead counts, source and status distributions, qualification and conversion rates, score averages and elapsed times. Separate current populations from event cohorts, identify date attribution and return unavailable for zero denominators.
- Rules · BR-061, BR-064, BR-041.
- Decisions · OQ-066. See [open questions](open-questions.md).
- Acceptance · AC-167, AC-168.

### AC-167

- Related · FR-079.

- Status · Proposed.
- Given · A cohort contains ten eligible acquired Leads and two conversions.
- When · A viewer requests the cohort conversion rate.
- Then · Show 2/10 for the stated cohort and window.
- Review scenario · Given A Lead was created in the reporting period, when Qualification happens after the observation cutoff, then Exclude the later qualification from that cohort result.


### AC-168

- Related · FR-079.

- Status · Proposed.
- Given · A cohort has no eligible Leads.
- When · A rate is requested.
- Then · Show unavailable rather than zero or an invalid rate.
