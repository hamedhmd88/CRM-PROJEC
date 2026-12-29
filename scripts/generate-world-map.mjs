import { readFile, mkdir, writeFile } from "node:fs/promises";

// Convert Natural Earth land polygons to a small, locally served decorative map.
const source = process.argv[2];
if (!source)
  throw new Error("Pass the Natural Earth ne_110m_land.geojson path");
const data = JSON.parse(await readFile(source, "utf8"));
const project = ([lon, lat]) => [(lon + 180) * 2.5, (85 - lat) * 2.5];
const paths = [];
for (const feature of data.features) {
  const polygons =
    feature.geometry.type === "MultiPolygon"
      ? feature.geometry.coordinates
      : [feature.geometry.coordinates];
  for (const polygon of polygons) {
    if (polygon[0].every(([, lat]) => lat < -60)) continue;
    for (const ring of polygon) {
      const points = ring.map(project);
      const kept = [points[0]];
      for (const point of points.slice(1, -1)) {
        const last = kept[kept.length - 1];
        if (Math.hypot(point[0] - last[0], point[1] - last[1]) >= 0.8)
          kept.push(point);
      }
      if (kept.length < 3) continue;
      paths.push(
        kept
          .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
          .join("") + "Z",
      );
    }
  }
}
await mkdir("public/auth", { recursive: true });
await writeFile(
  "public/auth/world-land.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 390"><path fill="white" fill-rule="evenodd" d="${paths.join("")}"/></svg>\n`,
);
