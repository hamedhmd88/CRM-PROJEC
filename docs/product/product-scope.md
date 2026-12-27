# Product scope

## Boundaries

The approved complete product covers the 22 modules in the [module catalog](module-catalog.md) and all explicit entries in the [feature catalog](feature-catalog.md). This scope spans sales, customer management, commercial documents, productivity, insights, administration and shared capabilities. It represents the complete planned product. Releases deliver subsets over time.

The application requires a real local relational database, an application-owned API and realistic synthetic data. Core operation must not depend on paid external APIs or hosted fake data. English and Persian, RTL and LTR, localized formatting and Gregorian and Jalali calendars are required.

## Exclusions

Initial scope excludes full accounting, payroll, advanced warehouse management, full ERP, multi-tenant SaaS, public self-registration, comprehensive marketing automation, full support ticketing, mandatory external email integrations, mandatory paid APIs, production payment processing and native mobile apps. Future extensions require explicit product decisions.

## Users and assumptions

The organization uses multiple teams. Proposed user groups include administrators, sales managers, sales representatives, analysts and viewers, with custom roles. Exact permissions remain pending. These groups are planning assumptions within the approved authorization direction.

## Constraints and open questions

Server-side authorization and data scopes must protect sensitive operations. Design precedes feature implementation and follows a Figma-first process. Invitation delivery, notification transport, database engine and detailed business rules remain open. See [decisions](product-decisions.md) and [release sequencing](release-roadmap.md).
