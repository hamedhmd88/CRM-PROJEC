import type { ReactNode } from "react";
import { PreferenceControls } from "@/components/preference-controls";

export function PageContainer({ children }: { children: ReactNode }) {
  return <div className="page-container">{children}</div>;
}
export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description?: string; actions?: ReactNode }) {
  return <header className="page-header"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}
    <h1>{title}</h1>{description && <p>{description}</p>}</div>{actions && <div className="page-actions">{actions}</div>}</header>;
}
export function CardGrid({ children }: { children: ReactNode }) { return <div className="card-grid">{children}</div>; }
export function ContentCard({ title, children }: { title: string; children: ReactNode }) {
  return <section className="surface surface--solid content-card"><h2>{title}</h2>{children}</section>;
}
export function MetricCard({ title, value, icon }: { title: string; value: string; icon: ReactNode }) {
  return <section className="surface surface--frosted metric-card">
    <div className="metric-heading"><h2>{title}</h2><span className="card-icon" aria-hidden="true">{icon}</span></div>
    <div className="metric-value">{value}</div>
  </section>;
}
export function PageToolbar({ children }: { children: ReactNode }) {
  return <div className="page-toolbar">{children}</div>;
}
export function FormLayout({ children, actions }: { children: ReactNode; actions: ReactNode }) {
  return <div className="form-layout"><div>{children}</div><div className="page-toolbar">{actions}</div></div>;
}
export function DetailLayout({ children }: { children: ReactNode }) {
  return <dl className="detail-list">{children}</dl>;
}
export function AuthLayout({ children }: { children: ReactNode }) {
  return <main className="auth-layout"><div className="auth-card surface surface--premium">
    <div className="auth-top"><div className="brand"><span className="brand-mark" aria-hidden="true">C</span><span>CRM Project</span></div>
      <PreferenceControls /></div>{children}</div></main>;
}
