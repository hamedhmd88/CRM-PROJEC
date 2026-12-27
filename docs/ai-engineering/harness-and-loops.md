# Harness and execution loops

## Preflight and boundaries

Inspect repository status, applicable instructions, approved scope, relevant ADRs, known blockers and required approvals. Identify allowed files and commands. Network, dependency changes, databases, secrets, external tools and Git operations require their applicable authorization. Preserve unrelated edits. Documentation describes controls. Future CI, import rules, sandbox permissions and tests enforce the controls where available.

Keep module writes with their owners, use public interfaces and preserve server/client isolation. Evaluate current grants at every server boundary. Redact sensitive data, protect caches and use safe error responses. Do not disable tests, weaken type settings or remove security checks to pass a gate. Justify any suppression and review changed acceptance criteria.

## Validation by risk

| Task | Expected evidence |
|---|---|
| Documentation | Links, identifiers, whitespace and scoped diff |
| Styling | Targeted lint or type check as applicable, rendered comparison where available |
| Components and forms | Interaction, accessibility, field validation and locale checks |
| API | Contract validation, authorization and error tests |
| Database | PostgreSQL integration, migration review, constraints and rollback plan |
| Security | Policy review, negative access, session and cache isolation tests |
| Finance | Exact deterministic fixtures, historical snapshots and concurrency checks |
| Jobs | Crash recovery, deduplication, retry and permission tests |
| Major phase | Requirements, architecture, security, quality, UI and documentation gates with recorded evidence |

Unavailable checks remain unexecuted with a reason and responsible follow-up. A failed gate requires correction or a scoped deferral with authority. No success claim without relevant evidence.

## Standard loop

Understand, inspect, load context, plan, implement, validate, review, fix, revalidate, synchronize documentation, report and commit when authorized. Enter only with a defined scope. Exit after acceptance evidence or an explicit blocker. Retry when new evidence suggests a remedy. Stop on repeated failure, scope expansion, unsafe actions or missing policy authority. Use task-appropriate budgets and preserve a safe rollback path.

| Variant | Entry and required evidence | Stop or escalation |
|---|---|---|
| Implementation | Approved feature and contracts, targeted tests and reviewed diff | Missing behavior or authority |
| Bug fix | Reproduction, cause, focused fix and regression result | Unreproducible defect or unsafe workaround |
| UI/UX | Approved design, rendered comparisons, responsive and accessibility checks | Missing design authority or unresolved mismatch |
| Security | Threat model, approved policy and negative tests | Unapproved privilege or incomplete policy |
| Financial | Reviewed fixtures, decimal and concurrency tests, snapshot checks | Unresolved rounding or tax policy |
| Refactoring | Dependency analysis and behavior-preserving regression evidence | Unintended behavior change |
| Documentation | Identify source owner, update references and validate links | Conflicting approval or stale source |

Review the final diff and report failures, unexecuted checks and remaining risk. Revert only authorized task changes when a safe rollback is required.

## Additional validation dimensions

For localization changes verify message keys, canonical values, Persian and English direction and date fixtures. For accessibility changes inspect keyboard focus, semantics and reduced motion. For visual changes compare approved references at relevant breakpoints and themes. For major phases record each gate separately. Record a failed check with its actual result and a blocked check with its dependency. A documentation check cannot establish runtime or security correctness.
