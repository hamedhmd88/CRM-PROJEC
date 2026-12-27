# Agent operating model

## Roles and authority

| Role | Responsibility | Decision authority |
|---|---|---|
| Product Owner | Scope, behavior, visual direction and significant trade-offs | Approves material product changes |
| Technical Lead | Architecture, sequencing, standards and acceptance recommendations | Reviews architecture and technical deviations |
| Execution agent | Inspect actual files, implement authorized work, validate and report | Routine choices within approved constraints |
| Review workflow | Examine requirements, security, regressions and evidence | Findings and recommendations. Independent review requires a separate reviewer |
| Security, privacy and legal owners | Review sensitive controls, retention and jurisdiction | Approve policies within their respective authority |

ChatGPT can help plan and review supplied evidence. Codex can inspect and modify the authorized repository. Future agents must establish their own tool and instruction behavior. A self-review is recorded as self-review. An agent cannot approve product policy, privileges, external transfers or deployment.

## Decision proposals

| Proposal | Direction and evidence | Alternatives and trade-offs | Approval and phase |
|---|---|---|---|
| Role and tool governance | Human approval for consequential scope, least privilege and explicit Git authorization. Current repository constraints support this approach | Autonomous approval increases risk. Manual review costs time | Technical Lead, Phase 14. Security owner for permission changes |
| Context and instructions | Small root guidance with linked authoritative sources and progressive loading. Codex discovery is documented in [research](skills-strategy.md) | Large universal prompts increase drift and cost | Technical Lead, Phase 14 |
| Skills | Selective external review and a small set of project workflows | Broad installation adds supply-chain exposure | Technical Lead and security review, Phase 14 |
| Memory and documentation | Reuse existing registers and task evidence | Separate memory stores can diverge | Technical Lead, Phase 14 |
| Harness and loops | Risk-based checks with explicit stop conditions | Uniform full suites waste time. Unbounded retries conceal blockers | Technical Lead, Phases 14–15 |

Each proposal is conditional on the [architecture decisions](../architecture/architecture-decisions.md) and existing product policy. Changes to product behavior require Product Owner approval.

## Task contract and prompt categories

Use research, planning, architecture, design, implementation, refactoring, bug fixing, testing, security review, UI review, documentation, audit and release preparation prompts as appropriate. Reuse this compact contract and omit fields that have no bearing on the task.

```text
Task ID and objective
Repository state and unrelated changes
Relevant requirements, ADRs and context
Applicable skills and permissions
Authorized files and forbidden changes
Deliverables and acceptance criteria
Validation and documentation updates
Git authorization and stop conditions
Evidence and reporting
```

Small task example. Correct the specified label in the named component, preserve behavior, inspect the diff and run the relevant lightweight check. Report the changed file and check result.

Standard task example. Implement the authorized contact form using the customer requirements and frontend contracts. Validate server errors, locale and permissions. Run targeted component and service checks, then report evidence.

High-risk task example. Change the approved quote calculation only after reviewing financial policies and fixtures. Preserve issued snapshots and permission checks. Test exact totals and concurrent outcomes. Escalate unresolved policy choices.

Major phase example. Execute the approved domain slice against its requirements and ADRs. Define boundaries, ordered deliverables, independent review where available and gate evidence. Commit only when explicitly authorized.

## Git governance

Inspect status and preserve unrelated changes. Stage named authorized files only. Review scope, unexpected changes, secrets, tests, documentation and whitespace before a permitted commit. Use logical Conventional Commit messages. Branches may be proposed for larger work with approval. Migration changes require rollback or forward-repair planning. Release preparation records evidence and outstanding risks. Do not push, pull, fetch, rewrite history or alter remotes without authorization. A clean tree and a commit do not establish runtime correctness.

## Evidence model

Report proposed, documented, implemented, structurally validated, runtime validated, security tested, visually verified, approved, deferred or blocked with supporting evidence. Record commands, exit codes, test outcomes, file changes and unexecuted checks. Include screenshots only when appropriate and safe. Review findings and failures remain visible. Distinguish self-review from independent review.

## Design handoff

The Product Owner approves visual direction. The Design System owns tokens and component semantics, UI patterns own interactions, templates own layout and Figma owns approved design artifacts. Code implements the reviewed contracts. Screenshots support comparison and cannot replace behavior specifications. The Technical Lead resolves technical trade-offs.

Use approved visual research, tokens, components, patterns and templates before Figma handoff. Inspect the permitted design context and assets, implement with project components, render and compare at breakpoints in light, dark and system themes. Review English and Persian, RTL, keyboard access, loading, empty, error and permission states, reduced motion and selective glass effects. Correct the responsible artifact and synchronize its owner. Figma access requires approved scope and permissions.

## Agent engineering decision proposals

These records are proposals within this strategy. They do not change the approved architecture register. All require Technical Lead review. Security and Product Owner review applies to permission or policy changes.

| ID | Proposed direction and evidence | Alternative and trade-off | Risk and responsible phase |
|---|---|---|---|
| AER-001 | Separate human approval and execution, supported by current project constraints | Autonomous approval reduces delay but loses authority control | Scope expansion, Phase 14 |
| AER-002 | Concise root instructions with scoped exceptions, per Codex discovery | Large root file increases context and drift | Conflicting instructions, Phase 14 |
| AER-003 | Progressive context by domain and task, using existing indexes | Full corpus loading increases noise | Missing context, Phase 14 |
| AER-004 | Route skills by trigger and risk | Load all skills at higher cost | Wrong activation, Phase 14 |
| AER-005 | Review and pin external sources before installation | Directory trust is faster and exposes supply-chain risk | Unsafe scripts, Phase 14 |
| AER-006 | Five project workflows with linked sources | Per-feature skills duplicate rules | Maintenance drift, Phase 14 |
| AER-007 | Reuse existing project memory | Separate memory stores require synchronization | Stale authority, Phase 14 |
| AER-008 | Risk-based harness with automated checks where available | Uniform checks cost time and miss policy context | Weak evidence, Phases 14–15 |
| AER-009 | Bounded loops with escalation | Unlimited retries consume resources | Unsafe changes, Phase 14 |
| AER-010 | Synchronize only authoritative owners | Copying summaries duplicates truth | Documentation drift, Phase 14 |
| AER-011 | Explicit Git authorization and scoped staging | Automatic commits reduce review control | Unrelated changes, Phase 14 |
| AER-012 | Least-privilege tool integration | Broad access simplifies setup and increases exposure | Data disclosure, Phase 14 |

Evidence for these proposals includes the existing repository constraints, [skill research](skills-strategy.md), [context rules](context-and-memory.md) and [harness plan](harness-and-loops.md). Approval and operational validation remain separate.

## Architecture depth review

The Phase 05 review identified ownership and execution guidance that needed explicit enforcement points. The approved refinement assigns templates to shared UI, keeps feature utilities local and exposes narrow server operations. Security guidance now identifies current grant checks at each server entry. Financial calculation ownership, transaction commit responsibility, cache cleanup and durable delivery responsibilities are linked to their architecture owners. Remaining locking, precision, file policy and session mechanisms require their existing validation and approval gates. The [architecture index](../architecture/INDEX.md) retains the authoritative design.

## Phase 07 review of AER records

The original records use a direction column rather than separate titles. The direction text below preserves their exact labels. Status applies to the explicitly approved principle only. All mechanisms and operational adoption remain subject to review.

| Record and original direction | Review classification and approval evidence | Remaining decision |
|---|---|---|
| AER-001 Separate human approval and execution, supported by current project constraints | Aligned with approved human authority in the Phase 07 request | Technical Lead reviews operational roles in Phase 14 |
| AER-002 Concise root instructions with scoped exceptions, per Codex discovery | Aligned with project governance and progressive context | Exact files and agent discovery need Phase 14 validation |
| AER-003 Progressive context by domain and task, using existing indexes | Explicitly preserved by Section 5.3 | Routing implementation remains proposed |
| AER-004 Route skills by trigger and risk | Consistent with risk-based contracts and skill governance | Activation tests and skill selection need Technical Lead review |
| AER-005 Review and pin external sources before installation | Section 5.1 mandates supplemental research | Installation, pinning and permissions require security and Technical Lead review |
| AER-006 Five project workflows with linked sources | Earlier proposal superseded for evaluation by the eight-capability structure in Section 5.2 | Final consolidation and operational skill count remain open |
| AER-007 Reuse existing project memory | Explicitly preserved by Section 5.3 | Storage and handoff implementation remains proposed |
| AER-008 Risk-based harness with automated checks where available | Explicitly preserved by Section 5.3 | Automation and specific gates need Phase 14–15 validation |
| AER-009 Bounded loops with escalation | Explicitly preserved by Section 5.3 | Task budgets and escalation procedures need review |
| AER-010 Synchronize only authoritative owners | Consistent with repository-owned knowledge | Exact synchronization workflow remains proposed |
| AER-011 Explicit Git authorization and scoped staging | Explicit Git authorization and no automatic push preserved by Section 5.3 | Branching and operational checks remain subject to task authorization |
| AER-012 Least-privilege tool integration | Consistent with human authority and external skills constraints | New tool permissions require separate security and owner approval |

All twelve retain their proposal history. Approval of a principle does not approve each alternative, tool, script or implementation. No operational skill or permission is approved by this review. Existing evidence and trade-offs remain in the decision proposal table above.
