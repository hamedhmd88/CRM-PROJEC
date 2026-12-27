# Logical data model

## Business identity and uniqueness

User login identifiers follow the approved comparison policy and remain unique. Team names and role keys are scoped to the organization. Permission keys remain stable across label changes. A current role assignment and a team membership retain their effective intervals. Pending grants confer no authority. The last authorized recovery path remains protected.

Contact and Company identities survive archival. A current primary Company link is unique per Contact. Duplicate signals identify candidates and do not establish identity. Tags and manual segment memberships are unique per target and definition. Notes retain their parent and author, with ordered versions.

A Lead has at most one successful conversion. A Deal may be created directly and has at least one current Contact or Company link. Stage identity survives reordering and remains within its Pipeline. Stage order is unique within the active Pipeline. Each active Pipeline has at least one Open Stage and exactly one Won and one Lost Stage.

Catalog SKU is unique across products and services under the approved normalization policy. A selected price must be effective and currency-compatible. Quote version numbers are unique within a Quote. Line positions are unique within their document version. An Order has an organization-unique number and a unique accepted Quote source. The source version must belong to that Quote.

Recurrence occurrence identity uses the series and original occurrence position. Editing a single occurrence retains that identity. Notification identity combines logical event and recipient. Custom field values are unique per resource and definition version. Import row outcomes are unique per job and row number.

## Policy and derived values

The configurable initial scoring weights under OQ-070 are Customer Fit 25%, Purchase Intent 25%, Engagement 20%, Budget and Readiness 20% and Contactability 10%. Initial bands are Cold 0–39, Warm 40–69 and Hot 70–100. Validate complete nonoverlapping bands and consistent weights. Missing inputs remain unknown and neutral. Store the configuration version and component explanation with each assessment. The effective score uses an active authorized override or the current calculated score. Qualification remains an explicit decision.

Company size uses Non-employer for zero under OQ-113 and OQ-044 bands Micro 1–9, Small 10–49, Medium 50–249, Large 250–999 and Enterprise 1,000 or more. Derive the band from a known nonnegative count. Reject negative counts. An approximate band may be recorded without an exact count. Unknown and known zero remain distinct. OQ-113 approves Non-employer for a known zero. This classification has no statutory meaning.

Stage defaults, entry probability, current effective probability and manual overrides have distinct meanings. A successful move to a different Stage applies its default and ends the previous override. Won is 100% and Lost is 0%. Rejected movement, reordering and configuration changes do not reset existing values. Historical transitions retain applied values.

Quote and Order totals are calculated from authorized inputs and preserved snapshots. A document has one currency. Exact monetary arithmetic, deterministic allocation and rounding must reconcile line and document totals. Item, customer, discount and tax snapshots preserve the issued or accepted terms. Catalog edits never rewrite them. Deal Value remains independent of catalog prices.

Report aggregates, dashboard counts, weighted pipeline and search results derive from authorized source facts. Persist layout and report configuration where needed. A transient drag position, command, breadcrumb or filter action creates no business entity. Historical metric snapshots require a defined observation time and source policy.

This is a conceptual and logical model. It defines business identities and constraints. Physical keys, tables, database types and indexes remain Phase 04 decisions. The [invariants](data-integrity-and-lifecycle.md) own cross-record rules. The [relationship catalog](relationships.md) owns cardinality.

## Conventions

Every entity has a stable opaque logical identity unless its business key is explicitly sufficient. Business uniqueness is additional to identity. Required attributes use `!` and optional attributes use `?`. References and their cardinalities are listed in the relationship catalog. A missing value is distinct from zero, false, an empty string and an unknown classification. Required values have no implicit default unless the owning policy defines one. Recorded times and actors are retained for attributed changes. References to archived records remain resolvable under current authorization. Physical deletion is subject to retention policy.

## Organization and Access

### ENT-001 — Organization

Single CRM organization and its identity.

- Business identity · single organization.
- Attributes · `name:Text!`, `contactDetails:ContactInfo?`, `defaultCurrency:Currency!`, `defaults:Preferences?`.
- Lifecycle · Active.
- Historical behavior · Retain identity changes.
- Rules · INV-001 / BR-001.
- Relationships · [Catalog](relationships.md) entries owned by Organization.

### ENT-002 — User

Account identity and eligibility.

- Business identity · stable user identity.
- Attributes · `displayName:Text!`, `accountState:AccountState!`, `createdAt:Instant!`, `lockoutUntil:Instant?`.
- Lifecycle · Pending/Active/Suspended/Deactivated.
- Historical behavior · Retain actor identity after deactivation.
- Rules · INV-002 / BR-005.
- Relationships · [Catalog](relationships.md) entries owned by User.

### ENT-003 — UserProfile

User-managed presentation data.

- Business identity · one per User.
- Attributes · `displayName:Text?`, `language:Locale?`.
- Lifecycle · Editable while eligible.
- Historical behavior · Preserve prior avatar on failed replacement.
- Rules · INV-002 / BR-005.
- Relationships · [Catalog](relationships.md) entries owned by UserProfile.

### ENT-004 — Invitation

Administrator-issued onboarding invitation.

- Business identity · invitation identity.
- Attributes · `recipientAddress:Email!`, `issuedAt:Instant!`, `expiresAt:Instant!`, `state:InvitationState!`.
- Lifecycle · Pending/Accepted/Expired/Revoked.
- Historical behavior · Retain issuance and acceptance attribution.
- Rules · INV-002 / BR-005.
- Relationships · [Catalog](relationships.md) entries owned by Invitation.

### ENT-005 — AuthenticationIdentity

Credential-bearing login identity.

- Business identity · unique login identity.
- Attributes · `login:LoginIdentifier!`, `credentialMaterial:SecretReference!`, `changedAt:Instant!`.
- Lifecycle · Active/Revoked.
- Historical behavior · Never expose credential material.
- Rules · INV-002 / BR-005.
- Relationships · [Catalog](relationships.md) entries owned by AuthenticationIdentity.

### ENT-006 — RecoveryCredential

Single-use account recovery authorization.

- Business identity · recovery identity.
- Attributes · `secretReference:SecretReference!`, `expiresAt:Instant!`, `consumedAt:Instant?`, `revokedAt:Instant?`.
- Lifecycle · Valid/Consumed/Expired/Revoked.
- Historical behavior · Invalidate prior sessions on successful reset.
- Rules · INV-002 / BR-005.
- Relationships · [Catalog](relationships.md) entries owned by RecoveryCredential.

### ENT-007 — Session

Revocable authenticated session.

- Business identity · session identity.
- Attributes · `createdAt:Instant!`, `expiresAt:Instant!`, `revokedAt:Instant?`, `remembered:Boolean!`.
- Lifecycle · Active/Expired/Revoked.
- Historical behavior · Retain minimal attribution, exclude secrets.
- Rules · INV-002 / BR-005.
- Relationships · [Catalog](relationships.md) entries owned by Session.

### ENT-008 — Team

Flat organization team.

- Business identity · stable team identity.
- Attributes · `name:Text!`, `state:ArchiveState!`.
- Lifecycle · Active/Archived.
- Historical behavior · Preserve historical membership and manager designation. The manager must be an eligible active member and designation grants no implicit access.
- Rules · INV-004 / BR-003.
- Relationships · [Catalog](relationships.md) entries owned by Team.

### ENT-009 — TeamMembership

User membership and eligibility.

- Business identity · user and team pair.
- Attributes · `joinedAt:Instant!`, `endedAt:Instant?`.
- Lifecycle · Active/Ended.
- Historical behavior · Retain membership intervals.
- Rules · INV-004 / BR-003.
- Relationships · [Catalog](relationships.md) entries owned by TeamMembership.

### ENT-010 — Role

System or custom role definition.

- Business identity · stable role key.
- Attributes · `key:Code!`, `label:LocalizedText!`, `kind:RoleKind!`, `state:RoleState!`.
- Lifecycle · Active/Retired.
- Historical behavior · Protect system roles.
- Rules · INV-003 / BR-004.
- Relationships · [Catalog](relationships.md) entries owned by Role.

### ENT-011 — Permission

Stable resource action definition.

- Business identity · permission key.
- Attributes · `key:Code!`, `resource:Code!`, `action:Code!`, `scopeKinds:CodeSet!`.
- Lifecycle · Defined.
- Historical behavior · Retain stable keys.
- Rules · INV-003 / BR-004.
- Relationships · [Catalog](relationships.md) entries owned by Permission.

### ENT-012 — RoleAssignment

Explicit role assignment to a user.

- Business identity · user role assignment identity.
- Attributes · `assignedAt:Instant!`, `endedAt:Instant?`, `scope:ScopeDefinition!`.
- Lifecycle · Active/Ended.
- Historical behavior · Retain delegation and assignment history.
- Rules · INV-003 / BR-004.
- Relationships · [Catalog](relationships.md) entries owned by RoleAssignment.

### ENT-013 — PermissionGrant

Role permission and scoped grant.

- Business identity · role permission scope identity.
- Attributes · `decision:GrantState!`, `scope:ScopeDefinition!`.
- Lifecycle · Pending/Active/Retired.
- Historical behavior · Pending grants confer no access.
- Rules · INV-003 / BR-004.
- Relationships · [Catalog](relationships.md) entries owned by PermissionGrant.

### ENT-014 — DelegationBoundary

Explicit administrative delegation limits.

- Business identity · delegator boundary identity.
- Attributes · `allowedScope:ScopeDefinition!`, `effectiveAt:Instant!`, `endedAt:Instant?`.
- Lifecycle · Active/Ended.
- Historical behavior · Retain authority changes.
- Rules · INV-003 / BR-004.
- Relationships · [Catalog](relationships.md) entries owned by DelegationBoundary.

## Customer Management

### ENT-015 — Contact

Individual customer identity.

- Business identity · stable contact identity.
- Attributes · `displayName:Text!`, `email:Email?`, `phone:Phone?`, `geography:Geography?`, `state:ArchiveState!`.
- Lifecycle · Active/Archived.
- Historical behavior · Retain ownership and links.
- Rules · INV-005 / BR-027, INV-006 / BR-028.
- Relationships · [Catalog](relationships.md) entries owned by Contact.

### ENT-016 — Company

Customer organization identity.

- Business identity · stable company identity.
- Attributes · `displayName:Text!`, `legalName:Text?`, `domain:DomainName?`, `employeeCount:NonnegativeInteger?`, `sizeBand:SizeBand?`, `sizeSource:SizeSource!`, `geography:Geography?`, `state:ArchiveState!`.
- Lifecycle · Active/Archived.
- Historical behavior · Preserve historical commercial references.
- Rules · INV-005 / BR-027, INV-006 / BR-028, INV-007 / BR-034.
- Relationships · [Catalog](relationships.md) entries owned by Company.

### ENT-017 — ContactCompanyLink

Dated primary Company association.

- Business identity · contact company interval.
- Attributes · `primary:Boolean!`, `startAt:Instant!`, `endAt:Instant?`.
- Lifecycle · Current/Ended.
- Historical behavior · At most one current primary per Contact.
- Rules · INV-005 / BR-027.
- Relationships · [Catalog](relationships.md) entries owned by ContactCompanyLink.

### ENT-018 — ResponsibilityHistory

Attributed ownership or assignment change.

- Business identity · change identity.
- Attributes · `resource:ResourceRef!`, `kind:ResponsibilityKind!`, `previous:UserRef?`, `result:UserRef?`, `at:Instant!`, `reason:Text?`.
- Lifecycle · Recorded.
- Historical behavior · Preserve independent ownership and assignment.
- Rules · INV-006 / BR-028.
- Relationships · [Catalog](relationships.md) entries owned by ResponsibilityHistory.

### ENT-019 — Industry

Internal classification.

- Business identity · stable industry key.
- Attributes · `key:Code!`, `label:LocalizedText!`, `state:ArchiveState!`.
- Lifecycle · Active/Archived.
- Historical behavior · Label changes retain identity.
- Rules · INV-007 / BR-032.
- Relationships · [Catalog](relationships.md) entries owned by Industry.

### ENT-020 — Tag

Reusable classification label.

- Business identity · stable tag key.
- Attributes · `key:Code!`, `label:LocalizedText!`, `state:ArchiveState!`.
- Lifecycle · Active/Archived.
- Historical behavior · Preserve existing references.
- Rules · INV-007 / BR-032.
- Relationships · [Catalog](relationships.md) entries owned by Tag.

### ENT-021 — TagAssignment

Tag membership for eligible customer record.

- Business identity · record tag pair.
- Attributes · `record:CustomerRef!`, `assignedAt:Instant!`.
- Lifecycle · Active/Ended.
- Historical behavior · Retain attributed changes where required.
- Rules · INV-007 / BR-032.
- Relationships · [Catalog](relationships.md) entries owned by TagAssignment.

### ENT-022 — Segment

Static customer grouping.

- Business identity · stable segment identity.
- Attributes · `name:Text!`, `state:ArchiveState!`.
- Lifecycle · Active/Archived.
- Historical behavior · Manual membership only.
- Rules · INV-007 / BR-032.
- Relationships · [Catalog](relationships.md) entries owned by Segment.

### ENT-023 — SegmentMembership

Explicit membership in static segment.

- Business identity · segment record pair.
- Attributes · `record:CustomerRef!`, `addedAt:Instant!`, `endedAt:Instant?`.
- Lifecycle · Active/Ended.
- Historical behavior · Preserve membership changes where required.
- Rules · INV-007 / BR-032.
- Relationships · [Catalog](relationships.md) entries owned by SegmentMembership.

### ENT-024 — Note

Business observation on a customer record.

- Business identity · stable Note identity.
- Attributes · `parent:CustomerRef!`, `createdAt:Instant!`, `state:ArchiveState!`.
- Lifecycle · Active/Archived.
- Historical behavior · Current content belongs to NoteVersion.
- Rules · INV-008 / BR-033.
- Relationships · [Catalog](relationships.md) entries owned by Note.

### ENT-025 — NoteVersion

Attributed revision of Note content.

- Business identity · note and version identity.
- Attributes · `content:Text!`, `editedAt:Instant!`, `sequence:PositiveInteger!`.
- Lifecycle · Recorded.
- Historical behavior · Preserve original author and prior versions.
- Rules · INV-008 / BR-033.
- Relationships · [Catalog](relationships.md) entries owned by NoteVersion.

### ENT-026 — FileReference

Validated file metadata and parent association.

- Business identity · stable file identity.
- Attributes · `parent:ResourceRef!`, `originalName:Text!`, `mediaType:MediaType!`, `size:ByteCount!`, `validation:FileState!`, `uploadedAt:Instant!`.
- Lifecycle · Pending/Validated/Rejected/Archived.
- Historical behavior · No access before validation, retention under OQ-043.
- Rules · INV-008 / BR-033.
- Relationships · [Catalog](relationships.md) entries owned by FileReference.

## Sales Lifecycle

### ENT-027 — Lead

Prospect before conversion.

- Business identity · stable Lead identity.
- Attributes · `displayName:Text!`, `source:Code?`, `status:LeadState!`, `qualificationEvidence:Text?`, `createdAt:Instant!`.
- Lifecycle · Approved six-state lifecycle.
- Historical behavior · Score and qualification independent.
- Rules · INV-009 / BR-044.
- Relationships · [Catalog](relationships.md) entries owned by Lead.

### ENT-028 — ScoringConfiguration

Versioned scoring policy.

- Business identity · configuration version.
- Attributes · `version:Version!`, `weights:WeightSet!`, `bands:ScoreBands!`, `effectiveAt:Instant!`.
- Lifecycle · Current/Retired.
- Historical behavior · Preserve versions used for scores.
- Rules · INV-010 / BR-045.
- Relationships · [Catalog](relationships.md) entries owned by ScoringConfiguration.

### ENT-029 — ScoreAssessment

Explainable calculated score.

- Business identity · assessment identity.
- Attributes · `score:Score?`, `components:ScoreComponents!`, `missing:SignalSet!`, `calculatedAt:Instant!`.
- Lifecycle · Recorded.
- Historical behavior · Unknown signals remain unknown.
- Rules · INV-010 / BR-045.
- Relationships · [Catalog](relationships.md) entries owned by ScoreAssessment.

### ENT-030 — ScoreOverride

Authorized effective score override.

- Business identity · override identity.
- Attributes · `value:Score!`, `previous:Score?`, `reason:Text!`, `at:Instant!`, `endedAt:Instant?`.
- Lifecycle · Active/Removed.
- Historical behavior · Removal restores current calculated score.
- Rules · INV-010 / BR-045.
- Relationships · [Catalog](relationships.md) entries owned by ScoreOverride.

### ENT-031 — LeadConversion

Single successful conversion outcome.

- Business identity · source Lead identity.
- Attributes · `at:Instant!`, `contactMode:LinkMode!`, `companyMode:LinkMode?`, `dealMode:LinkMode?`.
- Lifecycle · Successful.
- Historical behavior · Retain created versus linked results.
- Rules · INV-011 / BR-047.
- Relationships · [Catalog](relationships.md) entries owned by LeadConversion.

### ENT-032 — Deal

Independent sales opportunity.

- Business identity · stable Deal identity.
- Attributes · `title:Text!`, `value:Money?`, `probability:Percent!`, `lostReason:Text?`, `closedAt:Instant?`, `expectedClose:Date?`, `outcome:DealOutcome!`, `state:ArchiveState!`.
- Lifecycle · Open/Won/Lost.
- Historical behavior · History retains transitions and probability.
- Rules · INV-012 / BR-054.
- Relationships · [Catalog](relationships.md) entries owned by Deal.

### ENT-033 — DealContact

Eligible Deal Contact link.

- Business identity · deal contact pair.
- Attributes · `linkedAt:Instant!`, `endedAt:Instant?`.
- Lifecycle · Current/Ended.
- Historical behavior · At least one Contact or Company link.
- Rules · INV-012 / BR-054.
- Relationships · [Catalog](relationships.md) entries owned by DealContact.

### ENT-034 — DealCompany

Eligible Deal Company link.

- Business identity · deal company pair.
- Attributes · `linkedAt:Instant!`, `endedAt:Instant?`.
- Lifecycle · Current/Ended.
- Historical behavior · No automatic ownership transfer.
- Rules · INV-012 / BR-054.
- Relationships · [Catalog](relationships.md) entries owned by DealCompany.

### ENT-035 — Pipeline

Configurable sales progression.

- Business identity · stable Pipeline identity.
- Attributes · `name:Text!`, `state:ArchiveState!`, `defaultFlag:Boolean!`.
- Lifecycle · Active/Archived.
- Historical behavior · Preserve historical Stage references.
- Rules · INV-013 / BR-059.
- Relationships · [Catalog](relationships.md) entries owned by Pipeline.

### ENT-036 — Stage

Stable position and category in Pipeline.

- Business identity · stable Stage identity.
- Attributes · `name:Text!`, `category:StageCategory!`, `order:Integer!`, `defaultProbability:Percent!`, `validation:RuleDescription?`, `color:Code?`.
- Lifecycle · Active/Archived.
- Historical behavior · Exactly one Won and Lost and at least one Open per active Pipeline.
- Rules · INV-013 / BR-059.
- Relationships · [Catalog](relationships.md) entries owned by Stage.

### ENT-037 — DealTransition

Attributed Stage or closure history.

- Business identity · transition identity.
- Attributes · `fromCategory:StageCategory!`, `toCategory:StageCategory!`, `at:Instant!`, `probability:Percent!`, `reason:Text?`, `kind:TransitionKind!`.
- Lifecycle · Recorded.
- Historical behavior · Preserve previous closure and override values.
- Rules · INV-014 / BR-060.
- Relationships · [Catalog](relationships.md) entries owned by DealTransition.

### ENT-038 — ProbabilityOverride

Attributed manual probability decision.

- Business identity · override identity.
- Attributes · `value:Percent!`, `previous:Percent!`, `reason:Text!`, `at:Instant!`, `endedAt:Instant?`.
- Lifecycle · Active/Ended.
- Historical behavior · End on successful different Stage entry.
- Rules · INV-014 / BR-060.
- Relationships · [Catalog](relationships.md) entries owned by ProbabilityOverride.

### ENT-039 — DealCatalogReference

Historical catalog reference on Deal.

- Business identity · reference identity.
- Attributes · `itemSnapshot:ItemSnapshot!`, `quantity:Quantity?`.
- Lifecycle · Current/Ended.
- Historical behavior · Catalog changes do not reprice Deal Value.
- Rules · INV-014 / BR-060.
- Relationships · [Catalog](relationships.md) entries owned by DealCatalogReference.

### ENT-040 — LeadHistory

Attributed Lead status and qualification decisions.

- Business identity · history identity.
- Attributes · `from:LeadState?`, `to:LeadState!`, `decision:Text?`, `at:Instant!`, `kind:Code!`.
- Lifecycle · Recorded.
- Historical behavior · Retain qualification evidence and conversion attribution.
- Rules · INV-009 / BR-044.
- Relationships · [Catalog](relationships.md) entries owned by LeadHistory.

## Commercial Management

### ENT-041 — CatalogItem

Product or Service in shared catalog.

- Business identity · stable SKU identity.
- Attributes · `sku:Code!`, `kind:ItemKind!`, `name:LocalizedText!`, `unit:UnitDefinition!`, `state:ArchiveState!`, `taxClass:Code?`, `discountEligible:Boolean!`.
- Lifecycle · Active/Inactive.
- Historical behavior · Retain issued snapshots.
- Rules · INV-015 / BR-068.
- Relationships · [Catalog](relationships.md) entries owned by CatalogItem.

### ENT-042 — CatalogCategory

Flat localized catalog classification.

- Business identity · stable category key.
- Attributes · `key:Code!`, `label:LocalizedText!`, `state:ArchiveState!`.
- Lifecycle · Active/Inactive.
- Historical behavior · Guard deactivation and reassignment.
- Rules · INV-015 / BR-068.
- Relationships · [Catalog](relationships.md) entries owned by CatalogCategory.

### ENT-043 — PriceList

Currency-specific eligible price list.

- Business identity · stable list identity.
- Attributes · `name:Text!`, `currency:Currency!`, `effectiveFrom:Date!`, `effectiveTo:Date?`, `state:ArchiveState!`.
- Lifecycle · Active/Inactive.
- Historical behavior · Retain effective history.
- Rules · INV-015 / BR-068.
- Relationships · [Catalog](relationships.md) entries owned by PriceList.

### ENT-044 — PriceEntry

Dated item price in a list or base price.

- Business identity · price identity.
- Attributes · `amount:Money!`, `effectiveFrom:Date!`, `effectiveTo:Date?`, `source:PriceSource!`.
- Lifecycle · Effective/Inactive.
- Historical behavior · Preserve selected price source and version.
- Rules · INV-015 / BR-068.
- Relationships · [Catalog](relationships.md) entries owned by PriceEntry.

### ENT-045 — DiscountRule

Eligible dated discount configuration.

- Business identity · rule identity.
- Attributes · `type:DiscountType!`, `limit:DiscountLimit!`, `scope:DiscountScope!`, `effectiveFrom:Date!`, `effectiveTo:Date?`, `state:ArchiveState!`.
- Lifecycle · Active/Inactive.
- Historical behavior · Line discounts precede document discounts.
- Rules · INV-016 / BR-076.
- Relationships · [Catalog](relationships.md) entries owned by DiscountRule.

### ENT-046 — TaxRule

Explicit tax treatment and rate.

- Business identity · rule identity.
- Attributes · `treatment:TaxTreatment!`, `rate:Percent?`, `effectiveFrom:Date!`, `effectiveTo:Date?`, `state:ArchiveState!`.
- Lifecycle · Active/Inactive.
- Historical behavior · No jurisdiction inferred from geography.
- Rules · INV-016 / BR-076.
- Relationships · [Catalog](relationships.md) entries owned by TaxRule.

### ENT-047 — Quote

Commercial proposal identity.

- Business identity · stable Quote number or identity.
- Attributes · `title:Text!`, `createdAt:Instant!`, `state:QuoteState!`.
- Lifecycle · Draft/Issued/Accepted/Rejected/Expired/Cancelled.
- Historical behavior · Customer required at issuance.
- Rules · INV-017 / BR-079.
- Relationships · [Catalog](relationships.md) entries owned by Quote.

### ENT-048 — QuoteVersion

Versioned commercial terms.

- Business identity · Quote and version number.
- Attributes · `version:Version!`, `currency:Currency!`, `expiresOn:Date?`, `issuedAt:Instant?`, `customerSnapshot:CustomerSnapshot?`, `totals:CommercialTotals?`.
- Lifecycle · Draft/Issued/Accepted/Rejected/Expired/Cancelled.
- Historical behavior · Issued versions immutable, revision creates new version.
- Rules · INV-017 / BR-079.
- Relationships · [Catalog](relationships.md) entries owned by QuoteVersion.

### ENT-049 — QuoteLine

Ordered version-specific commercial line.

- Business identity · version and line identity.
- Attributes · `position:PositiveInteger!`, `itemSnapshot:ItemSnapshot!`, `quantity:Quantity!`, `unitPrice:Money!`, `discount:DiscountSnapshot?`, `tax:TaxSnapshot?`, `totals:CommercialTotals!`.
- Lifecycle · Draft/Fixed.
- Historical behavior · Retain item and price snapshots.
- Rules · INV-017 / BR-079.
- Relationships · [Catalog](relationships.md) entries owned by QuoteLine.

### ENT-050 — QuoteDecision

Attributed acceptance or rejection of version.

- Business identity · decision identity.
- Attributes · `outcome:QuoteDecisionKind!`, `at:Instant!`, `evidence:Text?`.
- Lifecycle · Recorded.
- Historical behavior · Bind to eligible issued version.
- Rules · INV-017 / BR-079.
- Relationships · [Catalog](relationships.md) entries owned by QuoteDecision.

### ENT-051 — Order

Commercial order from accepted Quote.

- Business identity · organization-unique number.
- Attributes · `number:Code!`, `state:OrderState!`, `createdAt:Instant!`, `currency:Currency!`, `totals:CommercialTotals!`, `customerSnapshot:CustomerSnapshot!`.
- Lifecycle · Draft/Confirmed/Completed/Cancelled.
- Historical behavior · Never reprice from catalog.
- Rules · INV-018 / BR-084.
- Relationships · [Catalog](relationships.md) entries owned by Order.

### ENT-052 — OrderLine

Immutable accepted line snapshot.

- Business identity · order and line identity.
- Attributes · `position:PositiveInteger!`, `itemSnapshot:ItemSnapshot!`, `quantity:Quantity!`, `unitPrice:Money!`, `discount:DiscountSnapshot?`, `tax:TaxSnapshot?`, `totals:CommercialTotals!`.
- Lifecycle · Fixed.
- Historical behavior · Preserve accepted terms.
- Rules · INV-018 / BR-084.
- Relationships · [Catalog](relationships.md) entries owned by OrderLine.

### ENT-053 — OrderHistory

Attributed Order status and cancellation history.

- Business identity · history identity.
- Attributes · `action:Code!`, `at:Instant!`, `reason:Text?`.
- Lifecycle · Recorded.
- Historical behavior · Cancellation cannot restore conversion eligibility.
- Rules · INV-018 / BR-084.
- Relationships · [Catalog](relationships.md) entries owned by OrderHistory.

## Productivity and Collaboration

### ENT-054 — Task

Accountable work item.

- Business identity · stable Task identity.
- Attributes · `title:Text!`, `description:Text?`, `status:TaskState!`, `priority:Code!`, `dueOn:Date?`.
- Lifecycle · To Do/In Progress/Completed/Cancelled.
- Historical behavior · Reopening retains prior completion.
- Rules · INV-019 / BR-095.
- Relationships · [Catalog](relationships.md) entries owned by Task.

### ENT-055 — Activity

Business call or meeting record.

- Business identity · stable activity identity.
- Attributes · `kind:ActivityKind!`, `title:Text!`, `start:TemporalValue!`, `end:TemporalValue?`, `outcome:Text?`, `state:ActivityState!`.
- Lifecycle · Planned/Completed/Cancelled.
- Historical behavior · Call and meeting details follow their kind.
- Rules · INV-020 / BR-098.
- Relationships · [Catalog](relationships.md) entries owned by Activity.

### ENT-056 — ActivityLink

Independently authorized CRM association.

- Business identity · activity resource pair.
- Attributes · `resource:ResourceRef!`, `linkedAt:Instant!`, `endedAt:Instant?`.
- Lifecycle · Current/Ended.
- Historical behavior · Links do not grant target access.
- Rules · INV-020 / BR-098.
- Relationships · [Catalog](relationships.md) entries owned by ActivityLink.

### ENT-057 — RecurrenceSeries

Original repeating pattern.

- Business identity · stable series identity.
- Attributes · `pattern:RecurrencePattern!`, `zone:TimeZone!`, `start:LocalDateTime!`, `end:RecurrenceEnd?`.
- Lifecycle · Active/Ended.
- Historical behavior · Exactly one source, retain original pattern.
- Rules · INV-021 / BR-096.
- Relationships · [Catalog](relationships.md) entries owned by RecurrenceSeries.

### ENT-058 — OccurrenceException

Scoped change or skip of an occurrence.

- Business identity · series occurrence identity.
- Attributes · `occurrenceKey:OccurrenceKey!`, `change:OccurrenceChange!`, `effectiveTime:TemporalValue?`.
- Lifecycle · Changed/Skipped/Cancelled.
- Historical behavior · Ordinary occurrences are derived from series.
- Rules · INV-021 / BR-096.
- Relationships · [Catalog](relationships.md) entries owned by OccurrenceException.

### ENT-059 — Reminder

Reminder intent for eligible work.

- Business identity · reminder identity.
- Attributes · `offset:Duration!`, `state:ReminderState!`, `expiresAt:Instant?`.
- Lifecycle · Active/Cancelled/Expired.
- Historical behavior · Reevaluate validity and current access.
- Rules · INV-021 / BR-096.
- Relationships · [Catalog](relationships.md) entries owned by Reminder.

### ENT-060 — TaskHistory

Attributed task lifecycle and assignment history.

- Business identity · history identity.
- Attributes · `action:Code!`, `at:Instant!`, `change:TaskChange!`.
- Lifecycle · Recorded.
- Historical behavior · Preserve completion and assignment history.
- Rules · INV-019 / BR-095.
- Relationships · [Catalog](relationships.md) entries owned by TaskHistory.

### ENT-061 — TaskLink

Authorized link from a Task to a CRM record.

- Business identity · task resource pair.
- Attributes · `target:ResourceRef!`, `linkedAt:Instant!`.
- Lifecycle · Current/Ended.
- Historical behavior · Link does not grant target access.
- Rules · INV-022 / BR-097.
- Relationships · [Catalog](relationships.md) entries owned by TaskLink.

### ENT-062 — CalendarEvent

Calendar-owned event or projection reference.

- Business identity · event identity.
- Attributes · `kind:Code!`, `start:TimeValue!`, `end:TimeValue!`, `allDay:Boolean!`, `zone:Timezone?`, `state:ArchiveState!`.
- Lifecycle · Active/Cancelled.
- Historical behavior · Task and Activity projections retain source identity; validate time boundaries.
- Rules · INV-022 / BR-097.
- Relationships · [Catalog](relationships.md) entries owned by CalendarEvent.

## Sales Intelligence

### ENT-063 — DashboardLayout

Server-persisted per-user dashboard configuration.

- Business identity · user and layout identity.
- Attributes · `version:Version!`, `dateRange:DateRangePreference?`, `updatedAt:Instant!`.
- Lifecycle · Current/Previous version.
- Historical behavior · Preserve compatible preferences on evolution.
- Rules · INV-023 / BR-101.
- Relationships · [Catalog](relationships.md) entries owned by DashboardLayout.

### ENT-064 — WidgetInstance

Configured widget in user layout.

- Business identity · layout widget identity.
- Attributes · `definition:WidgetKind!`, `placement:LayoutPosition!`, `dimensions:LayoutSize!`, `configuration:WidgetConfig!`.
- Lifecycle · Current.
- Historical behavior · Transient drag positions remain ephemeral.
- Rules · INV-023 / BR-101.
- Relationships · [Catalog](relationships.md) entries owned by WidgetInstance.

### ENT-065 — SavedReport

Personal report definition.

- Business identity · stable report identity.
- Attributes · `name:Text!`, `dataset:DatasetKey!`, `fields:FieldSet!`, `filters:FilterDefinition!`, `revision:Version!`, `state:ArchiveState!`.
- Lifecycle · Active/Archived.
- Historical behavior · Revalidate fields and scope on execution.
- Rules · INV-024 / BR-102.
- Relationships · [Catalog](relationships.md) entries owned by SavedReport.

### ENT-066 — MetricDefinition

Shared metric semantics.

- Business identity · stable metric key.
- Attributes · `key:Code!`, `population:PopulationDefinition!`, `formula:MetricFormula!`, `dateBasis:DateBasis!`, `unit:MetricUnit!`.
- Lifecycle · Defined.
- Historical behavior · Distinguish event, cohort and current metrics.
- Rules · INV-024 / BR-102.
- Relationships · [Catalog](relationships.md) entries owned by MetricDefinition.

### ENT-067 — GeographicReference

Stable known country classification.

- Business identity · country identifier.
- Attributes · `country:CountryCode!`, `label:LocalizedText!`.
- Lifecycle · Defined.
- Historical behavior · Regional expansion requires review.
- Rules · INV-024 / BR-102.
- Relationships · [Catalog](relationships.md) entries owned by GeographicReference.

## Notifications and Auditability

### ENT-068 — Notification

Persistent recipient-specific business notice.

- Business identity · logical event recipient identity.
- Attributes · `category:Code!`, `eventRef:EventRef!`, `createdAt:Instant!`, `readAt:Instant?`, `expiresAt:Instant?`.
- Lifecycle · Unread/Read/Expired.
- Historical behavior · Deduplicate logical notice and recheck access.
- Rules · INV-025 / BR-103.
- Relationships · [Catalog](relationships.md) entries owned by Notification.

### ENT-069 — NotificationPreference

User eligibility for optional notice categories.

- Business identity · user category pair.
- Attributes · `category:Code!`, `enabled:Boolean!`.
- Lifecycle · Current.
- Historical behavior · Mandatory security categories cannot be disabled.
- Rules · INV-025 / BR-103.
- Relationships · [Catalog](relationships.md) entries owned by NotificationPreference.

### ENT-070 — AuditRecord

Durable attributable sensitive outcome.

- Business identity · audit identity.
- Attributes · `actorKind:ActorKind!`, `actorRef:ActorRef?`, `action:Code!`, `resource:ResourceRef!`, `at:Instant!`, `outcome:Outcome!`, `correlation:Code?`, `changes:AllowlistedChanges?`.
- Lifecycle · Recorded.
- Historical behavior · Exclude secrets and restrict current historical access.
- Rules · INV-026 / BR-105.
- Relationships · [Catalog](relationships.md) entries owned by AuditRecord.

## Settings and Global Utilities

### ENT-071 — OrganizationPolicy

Mandatory organization policy and defaults.

- Business identity · organization policy key.
- Attributes · `key:Code!`, `value:PolicyValue!`, `mandatory:Boolean!`, `effectiveAt:Instant!`.
- Lifecycle · Current/Retired.
- Historical behavior · Mandatory policy precedes user preference.
- Rules · INV-001 / BR-001, INV-027 / BR-107.
- Relationships · [Catalog](relationships.md) entries owned by OrganizationPolicy.

### ENT-072 — UserPreference

Eligible user override of organization defaults.

- Business identity · user preference key.
- Attributes · `key:Code!`, `value:PreferenceValue!`.
- Lifecycle · Current.
- Historical behavior · Missing differs from explicit selection.
- Rules · INV-027 / BR-107.
- Relationships · [Catalog](relationships.md) entries owned by UserPreference.

### ENT-073 — CustomFieldDefinition

Stable configurable field identity.

- Business identity · resource type and stable key.
- Attributes · `key:Code!`, `resourceType:ResourceType!`, `label:LocalizedText!`, `type:LogicalFieldType!`, `required:Boolean!`, `state:ArchiveState!`.
- Lifecycle · Active/Archived.
- Historical behavior · Preserve historical definition interpretation.
- Rules · INV-028 / BR-108.
- Relationships · [Catalog](relationships.md) entries owned by CustomFieldDefinition.

### ENT-074 — CustomFieldVersion

Historical definition and validation.

- Business identity · definition version.
- Attributes · `version:Version!`, `validation:FieldValidation!`, `options:OptionSet?`, `effectiveAt:Instant!`.
- Lifecycle · Current/Retired.
- Historical behavior · Changes require explicit migration where needed.
- Rules · INV-028 / BR-108.
- Relationships · [Catalog](relationships.md) entries owned by CustomFieldVersion.

### ENT-075 — CustomFieldValue

Typed value for eligible resource.

- Business identity · resource definition version identity.
- Attributes · `resource:ResourceRef!`, `value:TypedValue!`, `effectiveAt:Instant!`.
- Lifecycle · Current/Historical.
- Historical behavior · No silent reinterpretation or truncation.
- Rules · INV-028 / BR-108.
- Relationships · [Catalog](relationships.md) entries owned by CustomFieldValue.

### ENT-076 — Favorite

User-owned eligible reference.

- Business identity · user resource pair.
- Attributes · `resource:ResourceRef!`, `addedAt:Instant!`, `order:Integer?`.
- Lifecycle · Active/Removed.
- Historical behavior · Recheck target access.
- Rules · INV-029 / BR-109.
- Relationships · [Catalog](relationships.md) entries owned by Favorite.

### ENT-077 — RecentView

Bounded user-specific recent reference.

- Business identity · user resource pair.
- Attributes · `resource:ResourceRef!`, `viewedAt:Instant!`.
- Lifecycle · Current/Expired.
- Historical behavior · Revalidate access and bounded retention.
- Rules · INV-029 / BR-109.
- Relationships · [Catalog](relationships.md) entries owned by RecentView.

### ENT-078 — ImportJob

Confirmed import intent and outcome.

- Business identity · import identity.
- Attributes · `resourceType:ResourceType!`, `mapping:FieldMapping!`, `state:ImportState!`, `createdAt:Instant!`, `sourceRef:FileRef?`.
- Lifecycle · Preview/Confirmed/Processing/Completed/Cancelled.
- Historical behavior · Preserve confirmed rows and safe retry.
- Rules · INV-030 / BR-110.
- Relationships · [Catalog](relationships.md) entries owned by ImportJob.

### ENT-079 — ImportRowOutcome

Authorized per-row result.

- Business identity · job and source row identity.
- Attributes · `row:PositiveInteger!`, `outcome:RowOutcome!`, `error:RedactedError?`, `result:ResourceRef?`.
- Lifecycle · Pending/Succeeded/Failed/Skipped/Unresolved.
- Historical behavior · Retry only outstanding eligible rows.
- Rules · INV-030 / BR-110.
- Relationships · [Catalog](relationships.md) entries owned by ImportRowOutcome.

### ENT-080 — ExportRequest

Scoped export generation or retrieval intent.

- Business identity · request identity.
- Attributes · `resourceType:ResourceType!`, `fields:FieldSet!`, `format:ExportFormat!`, `scope:SelectionScope!`, `version:Version?`, `createdAt:Instant!`.
- Lifecycle · Requested/Available/Expired.
- Historical behavior · Recheck authority at generation and retrieval.
- Rules · INV-030 / BR-110.
- Relationships · [Catalog](relationships.md) entries owned by ExportRequest.

## Logical value types

These are semantic types. Enumerations use the owning requirements and stable identifiers. Unresolved policy values remain unset until approved. Localized labels never replace canonical identifiers.

| Type | Meaning |
|---|---|
| AccountState | Controlled logical value for AccountState. Values and eligibility follow the linked business requirements. |
| ActivityKind | Controlled logical value for ActivityKind. Values and eligibility follow the linked business requirements. |
| ActivityState | Controlled logical value for ActivityState. Values and eligibility follow the linked business requirements. |
| ActorKind | Controlled logical value for ActorKind. Values and eligibility follow the linked business requirements. |
| ActorRef | Controlled logical value for ActorRef. Values and eligibility follow the linked business requirements. |
| AllowlistedChanges | Redacted before/after fields permitted for the audit action |
| ArchiveState | Controlled logical value for ArchiveState. Values and eligibility follow the linked business requirements. |
| Boolean | True or false |
| ByteCount | Nonnegative size in bytes |
| Code | Stable identifier or controlled value |
| CodeSet | Controlled logical value for CodeSet. Values and eligibility follow the linked business requirements. |
| CommercialTotals | Exact currency-consistent gross, discount, tax and net amounts |
| ContactInfo | Controlled logical value for ContactInfo. Values and eligibility follow the linked business requirements. |
| CountryCode | Canonical country identifier |
| Currency | Canonical ISO currency code |
| CustomerRef | Typed Contact or Company identity |
| CustomerSnapshot | Historical customer identity and document-facing details |
| DatasetKey | Controlled logical value for DatasetKey. Values and eligibility follow the linked business requirements. |
| Date | Calendar date without time or offset |
| DateBasis | Controlled logical value for DateBasis. Values and eligibility follow the linked business requirements. |
| DateRangePreference | Controlled logical value for DateRangePreference. Values and eligibility follow the linked business requirements. |
| DealOutcome | Controlled logical value for DealOutcome. Values and eligibility follow the linked business requirements. |
| DiscountLimit | Controlled logical value for DiscountLimit. Values and eligibility follow the linked business requirements. |
| DiscountScope | Controlled logical value for DiscountScope. Values and eligibility follow the linked business requirements. |
| DiscountSnapshot | Applied rule, basis and allocated amounts |
| DiscountType | Controlled logical value for DiscountType. Values and eligibility follow the linked business requirements. |
| DomainName | Controlled logical value for DomainName. Values and eligibility follow the linked business requirements. |
| Duration | Elapsed interval with explicit unit |
| Email | Validated email address with restricted disclosure |
| EventRef | Controlled logical value for EventRef. Values and eligibility follow the linked business requirements. |
| ExportFormat | Controlled logical value for ExportFormat. Values and eligibility follow the linked business requirements. |
| FieldMapping | Controlled logical value for FieldMapping. Values and eligibility follow the linked business requirements. |
| FieldSet | Controlled logical value for FieldSet. Values and eligibility follow the linked business requirements. |
| FieldValidation | Versioned type-specific validation constraints |
| FileRef | Controlled logical value for FileRef. Values and eligibility follow the linked business requirements. |
| FileState | Controlled logical value for FileState. Values and eligibility follow the linked business requirements. |
| FilterDefinition | Controlled logical value for FilterDefinition. Values and eligibility follow the linked business requirements. |
| Geography | Canonical country and optional region, city and coordinates with provenance |
| GrantState | Controlled logical value for GrantState. Values and eligibility follow the linked business requirements. |
| ImportState | Controlled logical value for ImportState. Values and eligibility follow the linked business requirements. |
| Instant | Absolute point in time |
| Integer | Whole number |
| InvitationState | Controlled logical value for InvitationState. Values and eligibility follow the linked business requirements. |
| ItemKind | Controlled logical value for ItemKind. Values and eligibility follow the linked business requirements. |
| ItemSnapshot | Historical SKU, item name, kind and unit |
| LayoutPosition | Controlled logical value for LayoutPosition. Values and eligibility follow the linked business requirements. |
| LayoutSize | Controlled logical value for LayoutSize. Values and eligibility follow the linked business requirements. |
| LeadState | Controlled logical value for LeadState. Values and eligibility follow the linked business requirements. |
| LinkMode | Controlled logical value for LinkMode. Values and eligibility follow the linked business requirements. |
| LocalDateTime | Wall-clock date and time interpreted with a timezone |
| Locale | Supported language or regional identifier |
| LocalizedText | Language-tagged labels with stable identity independent of translation |
| LogicalFieldType | Controlled logical value for LogicalFieldType. Values and eligibility follow the linked business requirements. |
| LoginIdentifier | Controlled logical value for LoginIdentifier. Values and eligibility follow the linked business requirements. |
| MediaType | Controlled logical value for MediaType. Values and eligibility follow the linked business requirements. |
| MetricFormula | Approved business formula identifier and parameters |
| MetricUnit | Controlled logical value for MetricUnit. Values and eligibility follow the linked business requirements. |
| Money | Exact amount and canonical currency code |
| NonnegativeInteger | Whole number at least zero |
| OccurrenceChange | Controlled logical value for OccurrenceChange. Values and eligibility follow the linked business requirements. |
| OccurrenceKey | Stable original position within a recurrence series |
| OptionSet | Controlled logical value for OptionSet. Values and eligibility follow the linked business requirements. |
| OrderState | Controlled logical value for OrderState. Values and eligibility follow the linked business requirements. |
| Outcome | Controlled logical value for Outcome. Values and eligibility follow the linked business requirements. |
| Percent | Exact percentage within the field's approved range |
| Phone | Contact telephone with country context where known |
| PolicyValue | Controlled logical value for PolicyValue. Values and eligibility follow the linked business requirements. |
| PopulationDefinition | Controlled logical value for PopulationDefinition. Values and eligibility follow the linked business requirements. |
| PositiveInteger | Whole number greater than zero |
| PreferenceValue | Controlled logical value for PreferenceValue. Values and eligibility follow the linked business requirements. |
| Preferences | Controlled logical value for Preferences. Values and eligibility follow the linked business requirements. |
| PriceSource | Controlled logical value for PriceSource. Values and eligibility follow the linked business requirements. |
| Quantity | Exact decimal quantity with unit-specific precision |
| QuoteDecisionKind | Controlled logical value for QuoteDecisionKind. Values and eligibility follow the linked business requirements. |
| QuoteState | Controlled logical value for QuoteState. Values and eligibility follow the linked business requirements. |
| RecurrenceEnd | Controlled logical value for RecurrenceEnd. Values and eligibility follow the linked business requirements. |
| RecurrencePattern | Original frequency and interval with approved recurrence bounds |
| RedactedError | Controlled logical value for RedactedError. Values and eligibility follow the linked business requirements. |
| ReminderState | Controlled logical value for ReminderState. Values and eligibility follow the linked business requirements. |
| ResourceRef | Typed resource identity with independently checked access |
| ResourceType | Controlled logical value for ResourceType. Values and eligibility follow the linked business requirements. |
| ResponsibilityKind | Controlled logical value for ResponsibilityKind. Values and eligibility follow the linked business requirements. |
| RoleKind | Controlled logical value for RoleKind. Values and eligibility follow the linked business requirements. |
| RoleState | Controlled logical value for RoleState. Values and eligibility follow the linked business requirements. |
| RowOutcome | Controlled logical value for RowOutcome. Values and eligibility follow the linked business requirements. |
| RuleDescription | Controlled logical value for RuleDescription. Values and eligibility follow the linked business requirements. |
| ScopeDefinition | Applicable action-specific record scope |
| Score | Value from 0 to 100 or unknown |
| ScoreBands | Versioned score classification ranges |
| ScoreComponents | Per-signal contribution and missing-input explanation |
| SecretReference | Protected credential material reference, never a readable secret |
| SelectionScope | Controlled logical value for SelectionScope. Values and eligibility follow the linked business requirements. |
| SignalSet | Controlled logical value for SignalSet. Values and eligibility follow the linked business requirements. |
| SizeBand | Configured company-size classification |
| SizeSource | Manual, derived or unknown provenance |
| StageCategory | Controlled logical value for StageCategory. Values and eligibility follow the linked business requirements. |
| TaskChange | Controlled logical value for TaskChange. Values and eligibility follow the linked business requirements. |
| TaskState | Controlled logical value for TaskState. Values and eligibility follow the linked business requirements. |
| TaxSnapshot | Applied treatment, rate and amounts |
| TaxTreatment | Controlled logical value for TaxTreatment. Values and eligibility follow the linked business requirements. |
| TemporalValue | Tagged date-only or timed value |
| Text | Unlocalized text with field-specific length and privacy controls |
| TimeValue | Date-only or instant with explicit time interpretation |
| TimeZone | IANA timezone identity |
| Timezone | IANA timezone identity |
| TransitionKind | Controlled logical value for TransitionKind. Values and eligibility follow the linked business requirements. |
| TypedValue | Value interpreted against its definition version |
| UnitDefinition | Controlled logical value for UnitDefinition. Values and eligibility follow the linked business requirements. |
| UserRef | Stable user identity |
| Version | Stable revision identity or ordered version within its owner |
| WeightSet | Versioned scoring dimension weights |
| WidgetConfig | Controlled logical value for WidgetConfig. Values and eligibility follow the linked business requirements. |
| WidgetKind | Controlled logical value for WidgetKind. Values and eligibility follow the linked business requirements. |
