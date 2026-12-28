# Documentation and completion governance

## Impact review

Every meaningful change reviews the owning sources below. Update documents whose contracts or evidence change. Record why a relevant source remains unchanged when the decision is material. Preserve approved decisions and identifiers.

| Change | Review |
| --- | --- |
| Database schema | Physical mapping, migration procedure, domain model, API contracts and database tests |
| API | Inventory, contract and OpenAPI examples, error mapping, frontend handoff and tests |
| Authentication or authorization | Security architecture, access policies, permission registry and matrix, relevant decisions and negative tests |
| Shared UI | Component contracts, design system, patterns, accessibility and interaction tests |
| Developer command | Command reference, local guide, troubleshooting and script tests |
| Architecture | Architecture decisions, project state, risks, skills and tests |

The domain owner controls requirements. Architecture owns implementation boundaries. The test strategy owns verification practice. Project state records evidence and the risk register records residual risk. Link between sources instead of duplicating decisions.

## Definition of Done

Understand requirements and acceptance criteria, inspect existing implementation and load relevant context. Identify risks and plan tests before implementing. Implement and test together, review security and data integrity, fix defects and rerun relevant checks. Verify type safety, validation, authorization, error handling and regression risk as applicable. Synchronize owning documentation and skills, record actual evidence and limitations, and create a local checkpoint only with authorization.

For frontend work also review component reuse, approved visual direction, responsive behavior, theme, locale, RTL/LTR, accessibility, interaction and feedback. Use risk-based browser and screenshot comparisons with owner approval for visual decisions. Run a production build for changes affecting runtime integration or release readiness.

## Code documentation and commenting standard

Write professional English comments for meaningful public contracts, security invariants, transaction and concurrency boundaries, cache invalidation, accessibility, localization and non-obvious workarounds. Use JSDoc or TSDoc for important public interfaces and functions. Explain the reason for a decision and keep comments synchronized with behavior. Simple declarative files need no artificial banners. Avoid secrets, redundant syntax descriptions and unrelated comment-only changes. Apply this standard to new and meaningfully modified frontend and backend files.

## Execution and evidence

Use progressive context loading. Record owner-reported, agent-executed, automated, inspected, assumed and deferred evidence separately. A failed or blocked essential gate prevents completion. Preserve unrelated work and private configuration. Never push or rewrite history without authorization. The [testing strategy](../architecture/testing-strategy.md) defines verification categories and regression practice.


## Professional comments

Use clear English comments to explain non-obvious security boundaries, layout constraints, accessibility behavior and resource cleanup. Keep comments aligned with implementation and avoid restating code. Synchronize tests and owning documents when shared behavior changes.
