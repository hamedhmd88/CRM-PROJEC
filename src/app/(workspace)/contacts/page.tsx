import { Suspense } from "react";
import { notFound } from "next/navigation";
import { requireWorkspaceSession } from "@/lib/server-session";
import { ContactsPage } from "@/features/contacts/contacts-page";

export default async function ContactsRoute() {
  const session = await requireWorkspaceSession();
  if (!session.permissions.includes("contacts.view")) notFound();
  return (
    <Suspense fallback={<p role="status">…</p>}>
      <ContactsPage session={session} />
    </Suspense>
  );
}
