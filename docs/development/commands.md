# Developer command reference

Run commands from the repository root in PowerShell. Use Node.js 24 and the lockfile. Local environment values are private. See [backend setup](backend-local.md) for prerequisites and recovery.

| Command | Purpose and timing | Effects and safety |
| --- | --- | --- |
| npm ci | Install locked dependencies on setup or dependency changes | Replaces node_modules and runs package lifecycle scripts. Stop processes using that directory first. Use an isolated copy for clean-install verification. |
| npm run env:setup | Prepare local configuration once | Creates .env exclusively with random secrets. Existing complete files are preserved. Missing names produce exit 1 and manual remediation. Never share values. |
| docker --version / docker compose version | Inspect CLI versions | Read-only. If unavailable restart the editor terminal after Docker installation. |
| docker compose config --quiet | Validate Compose and environment | Read-only. Check required variable names without printing expanded config. |
| docker compose ps / npm run infra:status | Inspect project services | Read-only. Healthy services should show loopback ports. |
| npm run infra:up | Start local services when needed | Creates or starts containers and a named volume. Waits for health. May download pinned images. |
| npm run infra:stop | Stop project services | Preserves named volumes and data. Coordinate with other active users. |
| npm run db:generate | Generate Prisma Client after schema changes | Writes generated client under node_modules. Does not migrate data. |
| npm run db:migrate | Apply reviewed pending migrations | Mutates the configured database. Verify target and SQL first. Inspect migration status after failures. |
| npm run db:seed | Seed local catalog and synthetic profiles | Idempotent upserts; no passwords or permission grants. Do not run against production. |
| npx --no-install prisma studio | Inspect local records | Opens a privileged database editor. Avoid edits and exports during inspection. |
| npm run admin:bootstrap | Create the initial local administrator | Requires explicit approved grants and delegations and secure process environment credentials. Writes identity, role grants and audit. See backend-local.md. |
| npm run dev | Start the development app | Runs Next.js and writes .next. Requires local environment and services for backend operations. |
| npm run build | Compile production output | Writes .next. Run before HTTP smoke and release handoff. |
| npm run start | Serve the built app | Requires a successful build and configured environment. |
| npm run test:unit | Run deterministic unit and script tests | Uses temporary files for setup tests. Does not connect to development data. |
| npm run test:migrate | Prepare the isolated test database | Requires distinct local TEST_DATABASE_URL and DATABASE_URL. Creates the test database if missing and applies migrations. |
| npm run test:integration | Run real PostgreSQL integration tests | Uses tracked synthetic fixtures. Set CRM_TEST_SMTP=1 for Mailpit tests. Requires test migration first. |
| npm test | Run Vitest suite | Integration tests are skipped unless explicitly enabled. Prefer the separate integration command. |
| npm run test:smoke | Verify built HTTP flows | Requires build, migrated test database and local Mailpit. Starts and stops its own server on port 3138. Creates and removes tracked test fixtures. |
| npm run typecheck | Check TypeScript | No application data changes. |
| npm run lint | Check source conventions | Read-only lint. |
| npm run check:docs | Validate links, skills and API inventory | Read-only repository checks. |
| npm run check:local | Run unit, types, lint and docs | Local quality gate. Integration and build remain separate. |

For a schema change, review SQL generated with Prisma migrate dev --create-only against a disposable development target, then apply reviewed migrations with db:migrate. Check status with npx --no-install prisma migrate status. Investigate failed migrations before any repair; preserve backups and seek owner review. Never reset a shared database or remove volumes to resolve an error.

The test:secure-cookie command runs the built server with production cookie settings over a local HTTP transport and an HTTPS configured origin. It checks cookie attributes and the protected API using an explicit cookie header. It does not verify TLS termination or browser cookie behavior. Both HTTP smoke modes share provider rate-limit buckets with integration tests. If a repeat run returns 429, wait for the provider window to expire before rerunning. Do not clear rate-limit records or disable controls.

## Persistence verification commands

The [local development guide](backend-local.md#persistence-verification) provides the PowerShell here-string baseline and comparison, safe service stop and startup, and health checks. Use only in an agreed maintenance window. The owner completed the Phase 15.2 check. No repeat restart is required for closure. The commands preserve the named volume and do not apply migrations or seed data.
