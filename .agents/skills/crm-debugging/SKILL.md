---
name: crm-debugging
description: Diagnose a CRM frontend, backend, build or test defect and fix its verified root cause with a scoped regression check.
---

Read docs/INDEX.md, docs/architecture/testing-strategy.md and docs/development/commands.md. Reproduce the failure with the smallest safe command. Distinguish application defects from environment, test data and tool failures. Read the active owner and trace request, authorization, service, data and UI boundaries as applicable. Preserve local and shared data. Fix the root cause within its owner, add a meaningful regression check when practical and rerun affected gates. Record actual evidence and remaining limits. Never bypass authorization, reset shared databases or suppress diagnostics to make a check green.
