import {
  configuration,
  readApproval,
  approved,
  safeFailure,
} from "./bootstrap-support.mjs";
import { bootstrapProfile } from "../src/server/permissions/bootstrap-profile.mjs";
import { hasRecoveryAuthority } from "../src/server/recovery-policy.mjs";

let config;
try {
  config = configuration();
  const approval = await readApproval();
  if (!approved(approval, config)) throw Error("PROFILE_APPROVAL_REQUIRED");
  const user = await config.db.crmUser.findFirst({
    where: {
      organizationId: "primary",
      status: "ACTIVE",
      authUser: {
        email: config.email,
        accounts: {
          some: { providerId: "credential", password: { not: null } },
        },
      },
    },
    include: {
      roles: {
        include: { role: { include: { grants: true, delegations: true } } },
      },
    },
  });
  const role = user?.roles
    .map((r) => r.role)
    .find(
      (r) =>
        r.organizationId === "primary" &&
        r.key === "super_admin" &&
        r.protected,
    );
  const event =
    user &&
    (await config.db.auditEvent.findFirst({
      where: { actorId: user.id, action: "bootstrap", outcome: "success" },
    }));
  const contains = (actual, expected) =>
    expected.every((g) =>
      actual.some(
        (a) => a.permissionKey === g.permissionKey && a.scope === g.scope,
      ),
    );
  if (
    !role ||
    !event ||
    event.metadata?.digest !== approval.digest ||
    role.grants.length !== bootstrapProfile.grants.length ||
    role.delegations.length !== bootstrapProfile.delegations.length ||
    !contains(role.grants, bootstrapProfile.grants) ||
    !contains(role.delegations, bootstrapProfile.delegations) ||
    !hasRecoveryAuthority(role.grants, role.delegations)
  )
    throw Error("VERIFICATION_FAILED");
  console.log(
    "Local administrator, protected role, approved profile, recovery authority and audit verified.",
  );
} catch (error) {
  safeFailure(error);
} finally {
  await config?.db.$disconnect();
}
