"use client";

import Link from "next/link";
import { ArrowUpRight, ShieldCheck, UserRound } from "lucide-react";
import { usePreferences } from "@/components/providers";
import { Badge } from "@/components/ui/badge/badge";
import { Surface } from "@/components/ui/surface/surface";
import { CardGrid, PageContainer, PageHeader } from "@/components/templates/page";
import { formatDate } from "@/i18n/format";
import type { Session } from "@/lib/api-client";

export function WorkspaceOverview({ session, profile = false }: { session: Session; profile?: boolean }) {
  const { t, locale } = usePreferences();
  return <PageContainer>
    <PageHeader eyebrow={t.home} title={profile ? t.profile : t.welcome} description={t.intro} />
    <CardGrid>
      <Surface material="premium" className="content-card">
        <div className="widget-head"><span className="card-icon"><ShieldCheck size={20} /></span>
          <Badge tone="success">{t.session}</Badge></div>
        <h2>{t.session}</h2>
        <dl className="detail-list"><div><dt>{t.signedIn}</dt><dd><bdi>{session.user.email}</bdi></dd></div>
          <div><dt>{t.sessionExpires}</dt><dd>{formatDate(session.expiresAt, locale)}</dd></div></dl>
      </Surface>
      <Surface material="frosted" className="content-card">
        <span className="card-icon"><UserRound size={20} /></span><h2>{t.profile}</h2>
        <p><bdi>{session.user.name}</bdi></p>
        {!profile && <Link className="profile-link" href="/profile">{t.profile}<ArrowUpRight size={16} className="directional" /></Link>}
      </Surface>
    </CardGrid>
  </PageContainer>;
}
