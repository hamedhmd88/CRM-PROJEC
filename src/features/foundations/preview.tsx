"use client";

import { useMemo } from "react";
import {
  Activity,
  BarChart3,
  Layers3,
  LayoutDashboard,
  Target,
  Zap,
} from "lucide-react";
import type { EChartsOption } from "echarts";
import { usePreferences } from "@/components/providers";
import { PreferenceControls } from "@/components/preference-controls";
import { Chart } from "@/components/shared/chart";
import { DataTable, type TableColumn } from "@/components/shared/data-table";
import { notify } from "@/components/shared/feedback";
import { DialogFrame } from "@/components/ui/overlays";
import {
  Badge,
  Button,
  Field,
  Input,
  Surface,
} from "@/components/ui/primitives";
import {
  CardGrid,
  ContentCard,
  MetricCard,
  PageContainer,
  PageHeader,
} from "@/components/templates/page";
import { DataProviders } from "@/components/data-providers";

const fixture = [12, 19, 15, 26, 22, 32];
/** Synthetic values are restricted to this development review surface. */
export function FoundationPreview() {
  const { t, locale } = usePreferences();
  const labels = useMemo(
    () => fixture.map((_, i) => new Intl.NumberFormat(locale).format(i + 1)),
    [locale],
  );
  const options = useMemo<EChartsOption>(
    () => ({
      grid: { left: 36, right: 20, top: 24, bottom: 30 },
      xAxis: { type: "category", data: labels, axisLine: { show: false } },
      yAxis: {
        type: "value",
        splitLine: { lineStyle: { type: "dashed", opacity: 0.25 } },
      },
      series: [
        {
          type: "line",
          data: fixture,
          smooth: true,
          symbolSize: 7,
          lineStyle: { width: 3, color: "#83b4ff" },
          areaStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: "rgba(105,101,255,.55)" },
                { offset: 1, color: "rgba(67,137,249,.02)" },
              ],
            },
          },
        },
      ],
    }),
    [labels],
  );
  const bars = useMemo<EChartsOption>(
    () => ({
      grid: { left: 36, right: 20, top: 24, bottom: 30 },
      xAxis: { type: "category", data: labels },
      yAxis: { type: "value", splitLine: { lineStyle: { opacity: 0.2 } } },
      series: [
        {
          type: "bar",
          data: fixture,
          barMaxWidth: 32,
          itemStyle: {
            borderRadius: [6, 6, 0, 0],
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: "#a568f5" },
                { offset: 1, color: "#4389f9" },
              ],
            },
          },
        },
      ],
    }),
    [labels],
  );
  const donut = useMemo<EChartsOption>(
    () => ({
      series: [
        {
          type: "pie",
          radius: ["48%", "76%"],
          label: { show: false },
          data: fixture.map((value, i) => ({ value, name: labels[i] })),
        },
      ],
    }),
    [labels],
  );
  const sparkline = useMemo<EChartsOption>(
    () => ({
      grid: { left: 8, right: 8, top: 16, bottom: 8 },
      xAxis: { type: "category", show: false, data: labels },
      yAxis: { type: "value", show: false },
      series: [
        {
          type: "line",
          data: fixture,
          smooth: true,
          symbol: "none",
          lineStyle: { width: 3 },
        },
      ],
    }),
    [labels],
  );
  const rows = useMemo(
    () => fixture.map((value, index) => ({ id: labels[index], value })),
    [labels],
  );
  const columns = useMemo<TableColumn<(typeof rows)[number]>[]>(
    () => [
      { id: "period", title: t.period, cell: (row) => row.id },
      {
        id: "value",
        title: t.value,
        cell: (row) => new Intl.NumberFormat(locale).format(row.value),
      },
    ],
    [t, locale],
  );
  return (
    <DataProviders>
      <div className="app-shell preview-shell">
        <aside className="sidebar">
          <div className="brand">
            <span className="brand-mark">
              <Activity size={21} />
            </span>
            {t.brand}
          </div>
          <nav className="side-nav" aria-label={t.navigation}>
            <div className="nav-heading">{t.navigation}</div>
            <a className="nav-link active" href="#overview">
              <LayoutDashboard size={20} />
              {t.overview}
            </a>
            <a className="nav-link" href="#charts">
              <BarChart3 size={20} />
              {t.chart}
            </a>
            <a className="nav-link" href="#controls">
              <Layers3 size={20} />
              {t.controls}
            </a>
          </nav>
        </aside>
        <div className="workspace">
          <header className="app-header">
            <span className="header-title">{t.preview}</span>
            <PreferenceControls />
          </header>
          <main className="workspace-content" id="overview">
            <PageContainer>
              <PageHeader
                eyebrow={t.workspace}
                title={t.preview}
                description={t.previewNote}
              />
              <div className="preview-metrics">
                {[
                  { title: t.sampleActivity, value: 128, icon: Activity },
                  { title: t.sampleVolume, value: 284, icon: BarChart3 },
                  { title: t.sampleActions, value: 24, icon: Zap },
                  { title: t.sampleRate, value: 18, icon: Target },
                ].map(({ title, value, icon: Icon }) => (
                  <MetricCard
                    key={title}
                    title={title}
                    value={new Intl.NumberFormat(locale).format(value)}
                    icon={<Icon size={20} />}
                  />
                ))}
              </div>
              <div id="charts" className="preview-charts">
                <Surface material="frosted" className="content-card">
                  <h2>{t.chart}</h2>
                  <Chart option={options} summary={t.chartSummary} />
                </Surface>
                <Surface material="frosted" className="content-card">
                  <h2>{t.distribution}</h2>
                  <Chart option={bars} summary={t.chartSummary} />
                </Surface>
                <Surface material="frosted" className="content-card">
                  <h2>{t.share}</h2>
                  <Chart option={donut} summary={t.shareSummary} />
                </Surface>
                <Surface material="frosted" className="content-card">
                  <h2>{t.sparkline}</h2>
                  <Chart option={sparkline} summary={t.chartSummary} />
                </Surface>
              </div>
              <CardGrid>
                <ContentCard title={t.sample}>
                  <DataTable rows={rows} columns={columns} rowId={rowId} />
                </ContentCard>
                <ContentCard title={t.controls}>
                  <div id="controls" className="control-preview">
                    <Badge tone="success">{t.saved}</Badge>
                    <Field id="sample" label={t.sample}>
                      <Input id="sample" />
                    </Field>
                    <DialogFrame
                      title={t.openDialog}
                      trigger={<Button>{t.openDialog}</Button>}
                    >
                      <p>{t.previewNote}</p>
                      <Button
                        onClick={() =>
                          notify({
                            id: "preview",
                            tone: "info",
                            message: t.previewNote,
                          })
                        }
                      >
                        {t.confirm}
                      </Button>
                    </DialogFrame>
                  </div>
                </ContentCard>
              </CardGrid>
            </PageContainer>
          </main>
        </div>
      </div>
    </DataProviders>
  );
}
function rowId(row: { id: string }) {
  return row.id;
}
