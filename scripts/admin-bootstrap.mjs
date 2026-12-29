import {
  configuration,
  readApproval,
  approved,
  safeFailure,
} from "./bootstrap-support.mjs";
import { inspectBootstrap } from "../src/server/permissions/bootstrap-service.mjs";
import {
  bootstrapProfile,
  profileDigest,
} from "../src/server/permissions/bootstrap-profile.mjs";

let config;
try {
  config = configuration();
  await inspectBootstrap(config.db, config.email);
  const approval = await readApproval();
  console.log("Local bootstrap preflight passed.");
  console.log("Email: " + config.email);
  console.log("Profile: " + bootstrapProfile.name);
  console.log("Digest: " + profileDigest());
  console.log(
    "Grants:",
    bootstrapProfile.grants
      .map((g) => g.permissionKey + "@" + g.scope)
      .join(", "),
  );
  console.log(
    "Delegations:",
    bootstrapProfile.delegations
      .map((g) => g.permissionKey + "@" + g.scope)
      .join(", "),
  );
  console.log(
    approved(approval, config)
      ? "Owner approval recorded."
      : "Owner approval required. Run npm run admin:approve.",
  );
} catch (error) {
  safeFailure(error);
} finally {
  await config?.db.$disconnect();
}
