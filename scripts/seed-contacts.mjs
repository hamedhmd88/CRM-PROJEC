// Synthetic records use fixed identifiers and never update existing business data.
export async function seedContacts(db, profile = "development") {
  const sizes = { development: 40, demo: 250, stress: 10000 };
  if (!Object.hasOwn(sizes, profile))
    throw Error("Unknown contacts seed profile");
  const owner = await db.crmUser.findUniqueOrThrow({
    where: { authUserId: "seed-phase15-0" },
  });
  if (owner.organizationId !== "primary" || owner.status !== "ACTIVE")
    throw Error("Active synthetic owner required");
  const authId = "seed-phase17-owner";
  const existing = await db.user.findUnique({ where: { id: authId } });
  if (existing && existing.email !== authId + "@example.test")
    throw Error("Seed identifier collision");
  await db.user.upsert({
    where: { id: authId },
    create: {
      id: authId,
      email: authId + "@example.test",
      name: "Synthetic Contact Owner",
      emailVerified: false,
    },
    update: {},
  });
  const other = await db.crmUser.upsert({
    where: { authUserId: authId },
    create: { authUserId: authId, organizationId: "primary", status: "ACTIVE" },
    update: {},
  });
  if (other.organizationId !== "primary" || other.status !== "ACTIVE")
    throw Error("Seed owner mismatch");
  const companyId = "seed-phase17-company";
  const company = await db.company.findUnique({ where: { id: companyId } });
  if (
    company &&
    (company.organizationId !== "primary" ||
      company.displayName !== "Synthetic Atlas")
  )
    throw Error("Seed company collision");
  await db.company.upsert({
    where: { id: companyId },
    create: {
      id: companyId,
      organizationId: "primary",
      displayName: "Synthetic Atlas",
      ownerId: owner.id,
    },
    update: {},
  });
  const names = [
    "سارا احمدی",
    "Alex Morgan",
    "نیما رضایی",
    "Taylor نوری",
    "Jordan Lee",
    "مریم محمدی",
  ];
  for (let start = 0; start < sizes[profile]; start += 250) {
    const rows = Array.from(
      { length: Math.min(250, sizes[profile] - start) },
      (_, offset) => {
        const i = start + offset;
        const displayName =
          i === 9
            ? "مریم محمدی / Maryam Mohammadi — Synthetic Extended Contact Name"
            : i % 17 === 0
              ? names[i % names.length]
              : names[i % names.length] + " " + (i + 1);
        const email = i % 5 ? "contact-" + i + "@example.test" : null;
        return {
          id: "seed-phase17-contact-" + i,
          organizationId: "primary",
          displayName,
          nameKey: displayName
            .normalize("NFKC")
            .toLowerCase()
            .replace(/ي|ى/g, "ی")
            .replace(/ك/g, "ک"),
          email,
          emailKey: email,
          phone: i % 4 ? null : "0912000" + String(i).padStart(4, "0"),
          phoneKey: i % 4 ? null : "0912000" + String(i).padStart(4, "0"),
          ownerId: i % 2 ? owner.id : other.id,
          assignedUserId: i % 3 ? null : owner.id,
          state: i % 7 ? "ACTIVE" : "ARCHIVED",
          country: i % 2 ? "Iran" : "Canada",
        };
      },
    );
    const present = await db.contact.findMany({
      where: { id: { in: rows.map((r) => r.id) } },
      select: { id: true, organizationId: true, displayName: true },
    });
    if (
      present.some(
        (p) =>
          p.organizationId !== "primary" ||
          rows.find((r) => r.id === p.id)?.displayName !== p.displayName,
      )
    )
      throw Error("Seed contact collision");
    await db.contact.createMany({ data: rows, skipDuplicates: true });
    const links = rows
      .filter((_, n) => (start + n) % 3 === 0)
      .map((r) => ({
        id: r.id + "-company",
        organizationId: "primary",
        contactId: r.id,
        companyId,
        primary: true,
      }));
    if (links.length)
      await db.contactCompanyLink.createMany({
        data: links,
        skipDuplicates: true,
      });
  }
  console.log("Synthetic contacts seed completed for " + profile + ".");
}
