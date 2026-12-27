# Products and Services requirements

Phase 02.5 proposals for review. Shared commercial rules, calculation examples, lifecycle and dependencies are owned by [Commercial management](commercial-management.md). Current access follows [Organization and access](organization-and-access.md). Approved policies under PD-026 and detailed review status are recorded in [Product decisions](../product-decisions.md).

## F-08-01 — Product Catalog

### FR-107

- Status · Proposed.
- Feature · F-08-01.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. List authorized Products with search, sorting, filters, pagination, columns and responsive selection. Support guarded creation and editing.
- Authorization · `products.view` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-065, BR-066.
- Questions · OQ-073.
- Acceptance · AC-235, AC-236.

### AC-235 — Product Catalog permitted outcome

- Status · Proposed.
- Related · FR-107, F-08-01.
- Given · A catalog viewer filters by active category.
- When · The relevant authorized operation is requested.
- Then · Only eligible Products and scoped counts appear.

### AC-236 — Product Catalog guarded outcome

- Status · Proposed.
- Related · FR-107, F-08-01.
- Given · A restricted item matches a search.
- When · The operation is requested.
- Then · No hidden identity or count is disclosed.

## F-08-02 — Service Catalog

### FR-108

- Status · Proposed.
- Feature · F-08-02.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. List and maintain Services with explicit unit descriptions and fixed, hourly, daily or project pricing context. Preserve historical references.
- Authorization · `products.view` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-065, BR-066.
- Questions · OQ-073, OQ-080.
- Acceptance · AC-237, AC-238.

### AC-237 — Service Catalog permitted outcome

- Status · Proposed.
- Related · FR-108, F-08-02.
- Given · An authorized editor creates an hourly Service.
- When · The relevant authorized operation is requested.
- Then · The Service appears with its unit and active status.

### AC-238 — Service Catalog guarded outcome

- Status · Proposed.
- Related · FR-108, F-08-02.
- Given · A Service has no valid unit.
- When · The operation is requested.
- Then · Reject creation and retain valid input.

## F-08-03 — Product Details

### FR-109

- Status · Proposed.
- Feature · F-08-03.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Show item identity, SKU, type, unit, category, prices, eligible lists, tax classification, discount eligibility and authorized associations.
- Authorization · `products.view` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-065, BR-089.
- Questions · None specific.
- Acceptance · AC-239, AC-240.

### AC-239 — Product Details permitted outcome

- Status · Proposed.
- Related · FR-109, F-08-03.
- Given · A viewer opens an active item.
- When · The relevant authorized operation is requested.
- Then · Show permitted current details and independently authorized summaries.

### AC-240 — Product Details guarded outcome

- Status · Proposed.
- Related · FR-109, F-08-03.
- Given · A related Order is restricted.
- When · The operation is requested.
- Then · Omit its identity and totals.

## F-08-04 — Product Categories

### FR-110

- Status · Proposed.
- Feature · F-08-04.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Maintain stable localized categories with ordering and guarded deactivation. Use a flat initial taxonomy and explicit reassignment.
- Authorization · `products.manage_categories` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-067.
- Questions · OQ-074, OQ-094.
- Acceptance · AC-241, AC-242.

### AC-241 — Product Categories permitted outcome

- Status · Proposed.
- Related · FR-110, F-08-04.
- Given · An editor deactivates a category with referenced items.
- When · The relevant authorized operation is requested.
- Then · Preserve historical references and require an eligible reassignment plan.

### AC-242 — Product Categories guarded outcome

- Status · Proposed.
- Related · FR-110, F-08-04.
- Given · An editor requests a nested category.
- When · The operation is requested.
- Then · Reject hierarchy creation in the initial flat taxonomy.

## F-08-05 — SKU

### FR-111

- Status · Proposed.
- Feature · F-08-05.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Maintain a stable organization-wide SKU across Product and Service types with normalization, duplicate validation and historical preservation.
- Authorization · `products.update` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-068.
- Questions · OQ-074.
- Acceptance · AC-243, AC-244.

### AC-243 — SKU permitted outcome

- Status · Proposed.
- Related · FR-111, F-08-05.
- Given · An editor saves a unique SKU.
- When · The relevant authorized operation is requested.
- Then · Retain the identifier and its history.
- Review scenario · Given A retired SKU exists, when A user attempts to reuse that identity for a different item, then Reject reuse and preserve historical references; comparison rules await Domain Modeling.


### AC-244 — SKU guarded outcome

- Status · Proposed.
- Related · FR-111, F-08-05.
- Given · Two editors submit the same SKU.
- When · The operation is requested.
- Then · Only one succeeds and the other receives a safe duplicate error.

## F-08-06 — Pricing

### FR-112

- Status · Proposed.
- Feature · F-08-06.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Maintain dated Base Prices with currency, source and authorized changes. Distinguish zero, unknown and invalid negative amounts.
- Authorization · `products.manage_pricing` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-069, BR-070.
- Questions · OQ-075, OQ-076.
- Acceptance · AC-245, AC-246.

### AC-245 — Pricing permitted outcome

- Status · Proposed.
- Related · FR-112, F-08-06.
- Given · A pricing steward saves a valid future price.
- When · The relevant authorized operation is requested.
- Then · Preserve the current price until its effective date.

### AC-246 — Pricing guarded outcome

- Status · Proposed.
- Related · FR-112, F-08-06.
- Given · An editor enters a negative amount.
- When · The operation is requested.
- Then · Reject the price without changing the prior value.

## F-08-07 — Price Lists

### FR-113

- Status · Proposed.
- Feature · F-08-07.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Manage named currency-specific Price Lists with entries, validity, activation and historical references. Resolve explicit selection deterministically.
- Authorization · `price_lists.manage` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-070, BR-071.
- Questions · OQ-075.
- Acceptance · AC-247, AC-248.

### AC-247 — Price Lists permitted outcome

- Status · Proposed.
- Related · FR-113, F-08-07.
- Given · An eligible selected list contains a current entry.
- When · The relevant authorized operation is requested.
- Then · Use its compatible price and record the source.

### AC-248 — Price Lists guarded outcome

- Status · Proposed.
- Related · FR-113, F-08-07.
- Given · Two applicable entries conflict.
- When · The operation is requested.
- Then · Refuse automatic selection and request resolution.

## F-08-08 — Currency

### FR-114

- Status · Proposed.
- Feature · F-08-08.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Represent supported canonical currencies and localized display. Require one currency per commercial document and compatible lines.
- Authorization · `settings.manage_currency` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-071.
- Questions · OQ-076.
- Acceptance · AC-249, AC-250.

### AC-249 — Currency permitted outcome

- Status · Proposed.
- Related · FR-114, F-08-08.
- Given · A Quote uses a supported currency.
- When · The relevant authorized operation is requested.
- Then · Display canonical value with localized formatting.

### AC-250 — Currency guarded outcome

- Status · Proposed.
- Related · FR-114, F-08-08.
- Given · A line uses another currency.
- When · The operation is requested.
- Then · Reject the mismatch without silent conversion.

## F-08-09 — Discount Rules

### FR-115

- Status · Proposed.
- Feature · F-08-09.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Configure eligible dated discount rules with type, scope and limits. Propose one line and one allocated document discount with separate override authority.
- Authorization · `discounts.manage` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-073, BR-074.
- Questions · OQ-077.
- Acceptance · AC-251, AC-252.

### AC-251 — Discount Rules permitted outcome

- Status · Proposed.
- Related · FR-115, F-08-09.
- Given · A valid line discount applies.
- When · The relevant authorized operation is requested.
- Then · Record its source and eligible calculation base.

### AC-252 — Discount Rules guarded outcome

- Status · Proposed.
- Related · FR-115, F-08-09.
- Given · A fixed discount exceeds the eligible amount.
- When · The operation is requested.
- Then · Reject it without producing a negative total.

## F-08-10 — Tax Configuration

### FR-116

- Status · Proposed.
- Feature · F-08-10.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Maintain effective tax categories and rates with inclusive, exclusive, exempt, zero and unknown distinctions. Never infer legal treatment from geography.
- Authorization · `taxes.manage` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-075, BR-076.
- Questions · OQ-078.
- Acceptance · AC-253, AC-254.

### AC-253 — Tax Configuration permitted outcome

- Status · Proposed.
- Related · FR-116, F-08-10.
- Given · Two lines have distinct valid tax rates.
- When · The relevant authorized operation is requested.
- Then · Preserve each treatment and calculate separately.

### AC-254 — Tax Configuration guarded outcome

- Status · Proposed.
- Related · FR-116, F-08-10.
- Given · A required tax configuration is missing.
- When · The operation is requested.
- Then · Block authoritative issuance and identify the missing configuration.

## F-08-11 — Active / Inactive Products

### FR-117

- Status · Proposed.
- Feature · F-08-11.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Deactivate and reactivate catalog items under explicit authority. Preserve all historical references and flag Draft remediation.
- Authorization · `products.deactivate` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-066.
- Questions · None specific.
- Acceptance · AC-255, AC-256.

### AC-255 — Active / Inactive Products permitted outcome

- Status · Proposed.
- Related · FR-117, F-08-11.
- Given · An item is deactivated.
- When · The relevant authorized operation is requested.
- Then · Exclude it from new selection and retain issued snapshots.

### AC-256 — Active / Inactive Products guarded outcome

- Status · Proposed.
- Related · FR-117, F-08-11.
- Given · An editor lacks reactivation authority.
- When · The operation is requested.
- Then · Preserve the current state and deny safely.

## F-08-12 — Product Sales Analytics

### FR-118

- Status · Proposed.
- Feature · F-08-12.
- Sources · PD-020, PD-024, PD-025, PD-026, STD-019, STD-021.
- Actor · Authorized commercial user with action-specific scope.
- Preconditions · Current session, eligible resource and applicable business state.
- Requirement · The system MUST support the following behavior. Provide scoped Product and Service metrics with distinct quoted and ordered quantities, values, units, currencies and cancellation treatment.
- Authorization · `products.view_analytics` for the base action and independent related-action grants where applicable.
- Outcome · Confirm eligible changes or preserve the last confirmed state with safe recovery.
- Rules · BR-092.
- Questions · OQ-086.
- Acceptance · AC-257, AC-258.

### AC-257 — Product Sales Analytics permitted outcome

- Status · Proposed.
- Related · FR-118, F-08-12.
- Given · An analyst selects a period and currency.
- When · The relevant authorized operation is requested.
- Then · Count eligible current versions and eligible Orders separately.

### AC-258 — Product Sales Analytics guarded outcome

- Status · Proposed.
- Related · FR-118, F-08-12.
- Given · A restricted Order exists.
- When · The operation is requested.
- Then · Exclude it from both counts and values.

## Final approved policy integration

PD-027 records the approved product boundaries. The following policies govern the related detailed proposals. Technical decisions and individual requirement approvals remain separate.

- [OQ-092](open-questions.md) — Quantity precision, supported fractional quantities, and valid quantity boundaries depend on the Unit of Measure.

- [OQ-094](open-questions.md) — SKU must be unique and have stable identity semantics.
