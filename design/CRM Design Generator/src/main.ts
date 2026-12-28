import { api } from "./api";
import { resetUI } from "./reset";
import { buildSystem, validateSystem } from "./system-runner";
import { runWithDiagnostics, runtimeVersion } from "./runtime";

const command = api.command ?? "system";
if (command === "system") {
  runWithDiagnostics(buildSystem).catch(error => {
    console.error(runtimeVersion, error);
    api.notify(runtimeVersion + " could not open diagnostics.", { error: true });
    api.closePlugin();
  });
} else {
  const task = command === "reset" ? resetUI : command === "validate" ? validateSystem : null;
  if (!task) {
    api.notify(runtimeVersion + " unknown command.", { error: true });
    api.closePlugin();
  } else {
    task().catch(error => {
      console.error(runtimeVersion, error);
      api.notify(runtimeVersion + " stopped: " + String(error), { error: true, timeout: 10000 });
      api.closePlugin();
    });
  }
}
