import type { ReactNode } from "react";
import { PreferenceControls } from "@/components/preference-controls";
import { ParticleBackground } from "@/components/shared/particle-background";
import { LoginFeedback } from "@/components/shared/login-feedback";
import { AuthPreview } from "@/components/shared/auth-preview";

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
  return <main className="auth-layout">
    <LoginFeedback />
    <ParticleBackground />
    <div className="auth-utility"><PreferenceControls direct /></div>
    <div className="auth-content">
      <AuthPreview />
      <section className="auth-entry" aria-label="CRM Project">
        <div className="auth-brand"><svg className="auth-logo" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="m11 31 12-17 14 18M11 31l26 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="23" cy="14" r="5" fill="currentColor"/><circle cx="11" cy="31" r="5" fill="currentColor"/><circle cx="37" cy="32" r="5" fill="currentColor"/>
        </svg><span>CRM Project</span></div>
        <div className="auth-card">{children}</div>
      </section>
    </div>
  </main>;
}
