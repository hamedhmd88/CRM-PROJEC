import type { ReactNode } from "react";

/** Collection, detail and settings pages share spacing while retaining their own semantics. */
export function CollectionLayout({
  toolbar,
  filters,
  children,
}: {
  toolbar?: ReactNode;
  filters?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="collection-layout">
      {toolbar && <div className="page-toolbar">{toolbar}</div>}
      {filters && (
        <div className="surface surface--solid filter-region">{filters}</div>
      )}
      {children}
    </section>
  );
}
export function SettingsLayout({
  navigation,
  children,
}: {
  navigation: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="settings-layout">
      <div>{navigation}</div>
      <div>{children}</div>
    </div>
  );
}
export function ChartCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="surface surface--frosted content-card">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
