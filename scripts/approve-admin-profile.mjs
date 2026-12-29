import {
  configuration,
  readApproval,
  approved,
  saveApproval,
  question,
  safeFailure,
} from "./bootstrap-support.mjs";
import { inspectBootstrap } from "../src/server/permissions/bootstrap-service.mjs";
import {
  bootstrapProfile,
  profileDigest,
  makeApproval,
} from "../src/server/permissions/bootstrap-profile.mjs";

let config;
try {
  config = configuration();
  await inspectBootstrap(config.db, config.email);
  const existing = await readApproval();
  if (existing && !approved(existing, config))
    throw Error("INVALID_APPROVAL_FILE");
  if (existing) console.log("Matching owner approval already recorded.");
  else {
    console.log(
      "Local profile: " + bootstrapProfile.name + " for " + config.email,
    );
    for (const grant of bootstrapProfile.grants)
      console.log("Grant " + grant.permissionKey + " " + grant.scope);
    for (const grant of bootstrapProfile.delegations)
      console.log("Delegate " + grant.permissionKey + " " + grant.scope);
    const digest = profileDigest();
    if (
      (await question(
        "To approve this exact profile, type APPROVE " + digest + "\n",
      )) !==
      "APPROVE " + digest
    )
      throw Error("CANCELLED");
    await saveApproval(makeApproval(config.target, config.email));
    console.log("Local owner approval recorded.");
  }
} catch (error) {
  safeFailure(error);
} finally {
  await config?.db.$disconnect();
}
