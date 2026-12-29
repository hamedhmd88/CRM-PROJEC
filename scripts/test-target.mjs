function parseTarget(value) {
  try {
    if (!value) throw Error();
    const url = new URL(value);
    if (
      !["postgres:", "postgresql:"].includes(url.protocol) ||
      !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname) ||
      [...url.searchParams].some(
        ([key, val]) => key !== "schema" || val !== "public",
      ) ||
      url.hash ||
      !url.username
    )
      throw Error();
    return url;
  } catch {
    throw Error("A valid local PostgreSQL target is required");
  }
}
export function validateTestTarget(env) {
  if (env.NODE_ENV === "production")
    throw Error("Test commands are disabled in production");
  const dev = parseTarget(env.DATABASE_URL);
  const test = parseTarget(env.TEST_DATABASE_URL);
  if (
    !/^\/crm_(test|phase15_test)$/.test(test.pathname) ||
    test.pathname === dev.pathname
  ) {
    throw Error("Test database must be a distinct approved local database");
  }
  return test;
}
