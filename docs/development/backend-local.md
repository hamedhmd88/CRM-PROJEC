# Local backend development

## Setup

Use Node.js 24 and npm with Docker Desktop running. From the repository root in PowerShell

```powershell
npm ci
npm run env:setup
npm run infra:up
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

The environment script creates an ignored .env with random local secrets and refuses to overwrite an existing file. For an existing .env, review .env.example and supply the required values securely. The Compose services bind to loopback. Mailpit is available at http://localhost:8025 and SMTP at 127.0.0.1:1025. PostgreSQL listens on 127.0.0.1:5432. The named volume persists database data.

```powershell
npm run infra:status
npm run infra:stop
# Resume later
npm run infra:up
```

Stopping preserves the volume. Avoid volume removal and database reset commands on existing data.

## Database and tests

```powershell
npm run db:migrate
npx --no-install prisma studio
npm run test:unit
npm run test:migrate
npm run test:integration
npm run typecheck
npm run lint
npm run build
npm run check:docs
```

Prisma Studio grants direct database access. Inspect only the intended local database and avoid exporting credentials or tokens. TEST_DATABASE_URL must point to a separate local crm_test database. The test scripts reject unexpected hosts and database names. The test:migrate command creates crm_test if absent using the configured local database account. Tests append uniquely identified fixtures to this isolated database. They do not clean existing records. Set CRM_TEST_SMTP to 1 to include the Mailpit recovery test with test:integration, then remove the variable from the shell afterward. The standard npm test runs unit tests and skips database tests unless CRM_INTEGRATION is explicitly enabled.

Create migrations against a disposable development database with prisma migrate dev --create-only, review the SQL, then apply with db:migrate. Never use db push or reset for shared data.

## Initial local administrator

The seed creates fixed role names and synthetic profiles without credentials or grants. Obtain explicit owner approval for the initial permissions. Set CRM_BOOTSTRAP_EMAIL, CRM_BOOTSTRAP_PASSWORD and CRM_BOOTSTRAP_GRANTS in the current process environment through a secure method. The grants value is a comma-separated list of approved role permission keys. Grants receive organization scope. Set CRM_BOOTSTRAP_DELEGATIONS separately to the explicitly approved subset of grants that may be delegated. It defaults to empty. Then run

```powershell
npm run admin:bootstrap
Remove-Item Env:CRM_BOOTSTRAP_PASSWORD -ErrorAction SilentlyContinue
Remove-Item Env:CRM_BOOTSTRAP_EMAIL -ErrorAction SilentlyContinue
Remove-Item Env:CRM_BOOTSTRAP_GRANTS -ErrorAction SilentlyContinue
Remove-Item Env:CRM_BOOTSTRAP_DELEGATIONS -ErrorAction SilentlyContinue
```

Bootstrap is local-only, requires a compliant password, and refuses a second successful bootstrap. A provider signup followed by a database failure can leave an unlinked, ineligible identity. Investigate it with an authorized operator before retrying. Never put passwords in command history or email. Production bootstrap needs a separately approved operational procedure.

## Integration boundaries

Authentication uses /api/auth/sign-in/email, /api/auth/sign-out, /api/auth/request-password-reset, /api/auth/reset-password, /api/auth/list-sessions and /api/auth/revoke-sessions. POST requests require a trusted Origin and JSON. Session projection is GET /api/v1/session. Reset email links target /reset-password with the token in the URL fragment. The future frontend must extract and remove the fragment before submitting token and newPassword. The reset page is deferred.

Administrative commands are POST /api/v1/users/{id}/actions/assign-roles, change-status and revoke-sessions. Supply an Idempotency-Key containing 16–128 ASCII letters, digits, underscores or hyphens. Bodies contain expectedVersion and respectively roleIds, status or selection set to all. Role assignment replaces the full list. Repeating the same command and key returns the stored result. Changed input with the same key returns a conflict. Protected accounts and self-modification are blocked by these commands.

## Windows runtime and troubleshooting

The owner verified Docker Desktop with WSL 2, four CPUs and approximately 4 GB of engine memory. The agent independently observed healthy PostgreSQL and Mailpit containers, loopback ports and the named PostgreSQL volume through the Docker CLI. Use the existing Docker Desktop installation. If the editor cannot find docker after installation, restart the editor and terminal. If the CLI reports named-pipe permission denial, check the execution context and Docker Desktop access. The owner previously resolved Docker proxy connectivity and reports no proxy configured. Inspect Docker Desktop status with the owner before changing any network settings.

The environment setup command preserves an existing complete .env and exits successfully. An incomplete file reports missing variable names and exits nonzero. Add the missing values manually using .env.example. An earlier EEXIST failure was caused by exclusive creation without handling an existing file. Exclusive creation remains in place and concurrent creation is handled.

For a daily session, start Docker Desktop if needed, run npm run infra:up and npm run dev. Stop the app with Ctrl+C. Run npm run infra:stop only when other users of these project services agree. The named volume is preserved.

## Persistence verification

Phase 15.2 records the owner's successful check of the observed record counts across a PostgreSQL restart. Role remained 7, Permission 188 and CrmUser 3. PostgreSQL and Mailpit were reported healthy, with loopback-only ports and the named volume preserved. No intervening migration or seed was reported. This evidence does not establish full content integrity, backup or disaster recovery.

For a future repeat, coordinate downtime with the owner and confirm no one is using the project. Verify the configured user without printing credentials

```powershell
docker compose exec -T postgres printenv POSTGRES_USER
docker compose ps
```

The expected user is crm. Record the baseline with PowerShell standard input

```powershell
@'
SELECT COUNT(*) AS role_count FROM public."Role";
SELECT COUNT(*) AS permission_count FROM public."Permission";
SELECT COUNT(*) AS crm_user_count FROM public."CrmUser";
'@ | docker compose exec -T postgres psql -U crm -d crm_dev -v ON_ERROR_STOP=1
```

Passing quoted PostgreSQL identifiers through psql -c can lose the identifier quotes in PowerShell argument handling. The here-string and standard input preserve them. Check the command exit code before proceeding.

Only during an agreed maintenance window, stop and start the project PostgreSQL service

```powershell
docker compose stop postgres
docker compose up -d --wait postgres
docker compose ps
```

Check each command succeeds and PostgreSQL is healthy. Repeat the read-only SQL block above and compare all three counts with the baseline. The owner observed 7, 188 and 3 before and after the Phase 15.2 check. Future counts may differ with legitimate data changes.

Preserve the named volume. Do not remove volumes, prune Docker data, reset the database or run migrations or seeds as part of this verification. Stop and investigate any unexpected count or health change.

## Test and migration safety

See the [command reference](commands.md) and [testing strategy](../architecture/testing-strategy.md). Set CRM_TEST_SMTP to 1 in the current PowerShell session to include real Mailpit delivery tests, then remove the variable. Run test:migrate before test:integration. Build before test:smoke. These commands require the distinct local test database configured in .env. The test scripts use synthetic accounts and remove only tracked fixtures. Synthetic Mailpit messages may remain in the local mailbox.

Inspect migration status with npx --no-install prisma migrate status. Review generated SQL before applying migrations. On failure, inspect migration history and preserve a backup before seeking an authorized repair. Do not use migrate reset or db push to repair shared data. Bootstrap requires explicit approved recovery grants and delegations for users.change_status, users.assign_roles and roles.assign. The local bootstrap rejects incomplete recovery authority.
