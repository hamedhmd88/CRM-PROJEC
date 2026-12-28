import { notFound } from "next/navigation";
import { FoundationPreview } from "@/features/foundations/preview";

/** Development-only fixture surface. It never loads protected CRM data. */
export default function FoundationsPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <FoundationPreview />;
}
