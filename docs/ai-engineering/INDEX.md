# AI engineering strategy

Phase 06 documents a proposed operating model for human-directed AI-assisted engineering. It does not install skills, change agent instructions or authorize new permissions. Phase 05 architecture directions are approved in the [ADR register](../architecture/architecture-decisions.md). Decisions in this section await Technical Lead review.

## Reading order

1. [Operating model](operating-model.md) owns roles, task contracts, prompts, Git, design handoff and evidence.
2. [Context and memory](context-and-memory.md) owns progressive loading, domain routing and continuity.
3. [Skills strategy](skills-strategy.md) owns candidate evidence, security, custom proposals and activation.
4. [Harness and loops](harness-and-loops.md) owns execution guardrails, risk-based checks and workflows.
5. [Bootstrap and validation](bootstrap-and-validation.md) owns future Phase 14 setup, validation scenarios and Phase 07 handoff.

These documents are needed because the existing product and architecture registers describe the system, while this section describes how agents work with those sources. Consumers are the Technical Lead, execution agents and reviewers. Update the relevant owner when tool behavior, permissions, workflow evidence or an approved decision changes. Product behavior stays in the [requirements](../product/requirements/INDEX.md).

## Decision proposals

The operating model recommends human authority for consequential changes, scoped context, project-owned knowledge and review before skill adoption. The decisions and alternatives are recorded in [Operating model](operating-model.md). Approval of this documentation does not authorize installation.

## Phase 07 review

The Product Owner preserved the operating principles and approved mandatory supplemental research in Phase 14. The eight-capability skill structure is approved for evaluation. Final operational skill count and installation remain unapproved. See the [AER review](operating-model.md) and [bootstrap plan](bootstrap-and-validation.md).

## R3 bootstrap

Three project-owned skills now support design review, domain changes and quality handoff. Their activation and external candidate limitations are recorded in the [skills strategy](skills-strategy.md). No external skill was installed.


## R4 design skills

The project design review and Figma foundations skills cover single-reference governance, native validation, accessibility and RTL. The quality handoff skill records evidence and documentation synchronization. See the [skills strategy](skills-strategy.md).

## Current project skills

The [skill registry](skills-strategy.md) lists seven project-owned skills and the vendored Vercel UI review skill. Historical bootstrap statements above describe earlier checkpoints.
