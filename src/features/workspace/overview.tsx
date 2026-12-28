"use client";

import { ShieldCheck, Layers3, UserRound } from "lucide-react";
import { usePreferences } from "@/components/providers";
import { Badge, Surface } from "@/components/ui/primitives";
import { CardGrid, ContentCard, PageContainer, PageHeader } from "@/components/templates/page";
import { formatDate } from "@/i18n/format";
import type { Session } from "@/lib/api-client";

export function WorkspaceOverview({ session, profile = false }: { session: Session; profile?: boolean }) {
  const { t, locale } = usePreferences();
  return <PageContainer>
    <PageHeader eyebrow={t.workspace} title={profile ? t.profile : t.welcome} description={t.intro} />
    {!profile && <Surface material="ambient" className="workspace-hero">
      <div className="hero-art" aria-hidden="true"><span /><span /><span /></div>
      <div className="hero-content"><span className="hero-icon"><Layers3 size={24} /></span>
        <div className="eyebrow">{t.home}</div><h2>{t.workspace}</h2><p>{t.intro}</p></div>
    </Surface>}
    <CardGrid>
      <ContentCard title={t.session}><div className="card-icon"><ShieldCheck size={21} /></div>
        <dl className="detail-list"><div><dt>{t.signedIn}</dt><dd><bdi>{session.user.email}</bdi></dd></div>
        <div><dt>{t.sessionExpires}</dt><dd>{formatDate(session.expiresAt, locale)}</dd></div></dl></ContentCard>
      <ContentCard title={t.profile}><div className="card-icon"><UserRound size={21} /></div>
        <p><bdi>{session.user.name}</bdi></p><Badge tone="success"><ShieldCheck size={14} />{t.session}</Badge></ContentCard>
    </CardGrid>
  </PageContainer>;
}
