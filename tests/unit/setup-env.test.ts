import { describe, it, expect, afterEach } from "vitest";
import { mkdtemp, writeFile, readFile, unlink, rmdir, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { parse } from "dotenv";

const execute = promisify(execFile);
const directories: string[] = [];
async function sandbox() {
  const dir = await mkdtemp(join(tmpdir(), "crm-env-test-"));
  directories.push(dir);
  return dir;
}
async function run(dir: string) {
  try {
    const result = await execute(process.execPath, [resolve("scripts/setup-env.mjs")], {
      cwd: dir, env: { ...process.env, NODE_ENV: "test" },
    });
    return { code: 0, ...result };
  } catch (error) {
    if (error instanceof Error && "code" in error && "stdout" in error && "stderr" in error &&
        typeof error.code === "number" && typeof error.stdout === "string" && typeof error.stderr === "string") {
      return { code: error.code, stdout: error.stdout, stderr: error.stderr };
    }
    throw error;
  }
}
afterEach(async () => {
  for (const dir of directories.splice(0)) {
    const file = join(dir, ".env");
    await unlink(file).catch(async (error: NodeJS.ErrnoException) => {
      if (error.code === "EISDIR" || error.code === "EPERM") await rmdir(file);
      else if (error.code !== "ENOENT") throw error;
    });
    await rmdir(dir);
  }
});
describe("local environment setup", () => {
  it("creates secrets without printing them and preserves existing values", async () => {
    const dir = await sandbox();
    const first = await run(dir);
    expect(first.code).toBe(0);
    const original = await readFile(join(dir, ".env"), "utf8");
    const values = parse(original);
    expect(values.BETTER_AUTH_SECRET.length).toBeGreaterThanOrEqual(32);
    expect(first.stdout + first.stderr).not.toContain(values.BETTER_AUTH_SECRET);
    const second = await run(dir);
    expect(second.code).toBe(0);
    expect(await readFile(join(dir, ".env"), "utf8")).toBe(original);
  });
  it("reports missing names without changing or disclosing values", async () => {
    const dir = await sandbox();
    const original = "POSTGRES_PASSWORD=private-test-value\n";
    await writeFile(join(dir, ".env"), original);
    const result = await run(dir);
    expect(result.code).toBe(1);
    expect(result.stderr).toContain("DATABASE_URL");
    expect(result.stdout + result.stderr).not.toContain("private-test-value");
    expect(await readFile(join(dir, ".env"), "utf8")).toBe(original);
  });
  it("handles concurrent exclusive creation", async () => {
    const dir = await sandbox();
    const results = await Promise.all([run(dir), run(dir)]);
    expect(results.map(r => r.code)).toEqual([0, 0]);
    expect(parse(await readFile(join(dir, ".env"), "utf8")).BETTER_AUTH_SECRET.length).toBeGreaterThanOrEqual(32);
  });
  it("surfaces filesystem errors", async () => {
    const dir = await sandbox();
    await mkdir(join(dir, ".env"));
    expect((await run(dir)).code).not.toBe(0);
  });
});
