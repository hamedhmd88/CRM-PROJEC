import type { ReactNode } from "react";
import { PreferenceControls } from "@/components/preference-controls";
import { ParticleBackground } from "@/features/auth/components/particle-background/particle-background";
import { LoginFeedback } from "@/features/auth/components/login-feedback/login-feedback";
import { AuthWorldMap } from "@/features/auth/components/auth-world-map/auth-world-map";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="auth-layout">
      <LoginFeedback />
      <ParticleBackground />
      <div className="auth-utility">
        <PreferenceControls direct />
      </div>
      <div className="auth-content">
        <section className="auth-entry">
          <div className="auth-card">{children}</div>
        </section>
        <AuthWorldMap />
      </div>
    </main>
  );
}
