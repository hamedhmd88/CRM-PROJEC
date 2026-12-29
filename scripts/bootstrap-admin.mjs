import {
  configuration,
  readApproval,
  approved,
  secretPrompt,
  question,
  safeFailure,
} from "./bootstrap-support.mjs";
import {
  inspectBootstrap,
  provisionBootstrap,
} from "../src/server/permissions/bootstrap-service.mjs";
import { passwordAllowed } from "../src/server/auth/password-policy.mjs";

let config;
try {
  if (!process.argv.includes("--confirm-bootstrap")) throw Error("CANCELLED");
  config = configuration();
  await inspectBootstrap(config.db, config.email);
  const approval = await readApproval();
  if (!approved(approval, config)) throw Error("PROFILE_APPROVAL_REQUIRED");
  const password = await secretPrompt("Administrator password (hidden): ");
  if (!passwordAllowed(password, config.email)) throw Error("PASSWORD_POLICY");
  const confirmation = await secretPrompt("Confirm password (hidden): ");
  if (password !== confirmation) throw Error("PASSWORD_POLICY");
  if (
    (await question(
      "Type CREATE " + config.email + " to provision the local account: ",
    )) !==
    "CREATE " + config.email
  )
    throw Error("CANCELLED");
  await provisionBootstrap(config.db, {
    email: config.email,
    password,
    target: config.target,
    approval,
  });
  console.log(
    "Initial local administrator created. Start the app and sign in.",
  );
} catch (error) {
  safeFailure(error);
} finally {
  await config?.db.$disconnect();
}
