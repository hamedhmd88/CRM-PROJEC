import "dotenv/config";
import { validateTestTarget } from "../scripts/test-target.mjs";
if (process.env.CRM_INTEGRATION === "1") {
  validateTestTarget(process.env);
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
}
