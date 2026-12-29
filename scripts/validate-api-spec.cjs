/* eslint-disable @typescript-eslint/no-require-imports -- Offline Node specification checks. */
const fs = require("node:fs");
const cp = require("node:child_process");
const assert = require("node:assert/strict");
const read = (p) => fs.readFileSync(p, "utf8");
cp.execFileSync(
  process.execPath,
  ["scripts/generate-api-inventory.cjs", "--check"],
  { stdio: "pipe" },
);
const inventory = read("docs/architecture/api-inventory.md");
const ids = new Set(),
  routes = new Set(),
  features = new Set();
for (const m of inventory.matchAll(
  /^\| ((?:API|INT)-[^| ]+) \| [^|]+ \| ([^|]+) \|/gm,
)) {
  assert.ok(!ids.has(m[1]), "Duplicate ID " + m[1]);
  ids.add(m[1]);
  if (/^(GET|POST|PATCH) /.test(m[2])) {
    assert.ok(!routes.has(m[2]), "Duplicate route " + m[2]);
    routes.add(m[2]);
  }
}
for (const m of inventory.matchAll(/^\| (F-\d\d-\d\d) \|/gm)) {
  assert.ok(!features.has(m[1]));
  features.add(m[1]);
}
const source = read("docs/product/requirements/traceability-matrix.md");
const sourceFeatures = new Set(
  [...source.matchAll(/^\| (F-\d\d-\d\d) \|/gm)].map((m) => m[1]),
);
assert.deepEqual(features, sourceFeatures);
const spec = JSON.parse(read("docs/architecture/api-examples.openapi.json"));
assert.equal(spec.openapi, "3.1.0");
function validate(schema, value) {
  if (schema.$ref) {
    assert.ok(schema.$ref.startsWith("#/"));
    return validate(
      schema.$ref
        .slice(2)
        .split("/")
        .reduce((o, k) => o[k], spec),
      value,
    );
  }
  const types = Array.isArray(schema.type) ? schema.type : [schema.type];
  const type =
    value === null
      ? "null"
      : Array.isArray(value)
        ? "array"
        : Number.isInteger(value)
          ? "integer"
          : typeof value;
  assert.ok(types.includes(type), "Expected " + types + " got " + type);
  if (type === "object") {
    for (const key of schema.required || [])
      assert.ok(Object.hasOwn(value, key), "Missing " + key);
    for (const [key, v] of Object.entries(value)) {
      if (schema.properties?.[key]) validate(schema.properties[key], v);
      else
        assert.notEqual(
          schema.additionalProperties,
          false,
          "Unexpected " + key,
        );
    }
  }
  if (type === "array") for (const item of value) validate(schema.items, item);
  if (type === "string" && schema.minLength)
    assert.ok(value.length >= schema.minLength);
  if (type === "integer" && schema.minimum !== undefined)
    assert.ok(value >= schema.minimum);
}
const operations = new Set();
for (const path of Object.values(spec.paths))
  for (const method of ["get", "post", "patch", "delete"]) {
    const op = path[method];
    if (!op) continue;
    assert.ok(ids.has(op.operationId), "Unknown operation " + op.operationId);
    assert.ok(!operations.has(op.operationId));
    operations.add(op.operationId);
    assert.ok(op.responses["200"]);
    for (const media of Object.values(op.requestBody?.content || {}))
      if (media.example) validate(media.schema, media.example);
    for (const response of Object.values(op.responses))
      for (const media of Object.values(response.content || {}))
        if (media.example) validate(media.schema, media.example);
  }
assert.throws(() =>
  validate(
    { $ref: "#/components/schemas/ContactPatch" },
    { expectedVersion: 0, displayName: "x" },
  ),
);
assert.throws(() =>
  validate(
    { $ref: "#/components/schemas/ContactPatch" },
    { expectedVersion: 1, displayName: "x", role: "admin" },
  ),
);
const reqDir = "docs/product/requirements";
const sources =
  fs
    .readdirSync(reqDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => read(reqDir + "/" + f))
    .join("\n") +
  "\n" +
  read("docs/domain/logical-data-model.md") +
  "\n" +
  read("docs/domain/data-integrity-and-lifecycle.md");
const definitions = new Set(
  [...sources.matchAll(/^#{2,4} ((?:FR|AC|BR|ENT|INV)-\d+)/gm)].map(
    (m) => m[1],
  ),
);
const references = new Set(
  [...source.matchAll(/\b(?:FR|AC|BR|ENT|INV)-\d+\b/g)].map((m) => m[0]),
);
for (const id of references)
  assert.ok(definitions.has(id), "Missing source definition " + id);
const moduleRows = [...inventory.matchAll(/^\| (MOD-\d\d) \|/gm)];
assert.equal(moduleRows.length, 22);
assert.equal(new Set(moduleRows.map((m) => m[1])).size, 22);
console.log(
  "Specification checks passed: " +
    ids.size +
    " operations, " +
    routes.size +
    " HTTP routes, " +
    features.size +
    " features, " +
    operations.size +
    " OpenAPI examples.",
);
