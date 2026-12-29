"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Activity, ArrowUpRight, CircleDollarSign, Target, Zap, Columns3, MoreHorizontal } from "lucide-react";
import type { EChartsOption } from "echarts";
import { AppShell } from "@/components/layouts/app-shell";
import { usePreferences } from "@/components/providers";
import { Chart } from "@/components/ui/chart/chart";
import { DataTable, type TableColumn } from "@/components/ui/data-table/data-table";
import { FilterToolbar, emptyFilters, type RecordFilters } from "@/features/foundations/filter-toolbar/filter-toolbar";
import { notify, type FeedbackTone } from "@/components/ui/feedback/feedback";
import { DialogFrame } from "@/components/ui/dialog-frame/dialog-frame";
import { Dropdown, MenuItem, MenuLabel } from "@/components/ui/dropdown/dropdown";
import { Badge } from "@/components/ui/badge/badge";
import { Button } from "@/components/ui/button/button";
import { Surface } from "@/components/ui/surface/surface";
import { PageContainer, PageHeader } from "@/components/templates/page";
import { formatCurrency, formatNumber, formatPercent } from "@/i18n/format";

type RecordItem = { id: string; company: string; stage: string; amount: number; date: string };
const records: RecordItem[] = [
  { id: "A", company: "Atlas Studio", stage: "negotiation", amount: 24800, date: "2026-03-19" },
  { id: "N", company: "Northline Labs", stage: "proposal", amount: 18400, date: "2026-03-17" },
  { id: "V", company: "Vale Systems", stage: "discovery", amount: 12600, date: "2026-03-15" },
  { id: "M", company: "Meridian Works", stage: "negotiation", amount: 9800, date: "2026-03-12" },
  { id: "O", company: "Orbit Group", stage: "proposal", amount: 7200, date: "2026-03-08" },
];
const tones: FeedbackTone[] = ["success", "error", "warning", "info", "loading", "action-required", "partial"];
const gradient = (top: string, bottom: string) => ({ type: "linear" as const, x: 0, y: 0, x2: 0, y2: 1,
  colorStops: [{ offset: 0, color: top }, { offset: 1, color: bottom }] });
function Widget({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return <Surface material="premium" className="widget"><div className="widget-head"><div><h2>{title}</h2>
    {note && <p>{note}</p>}</div></div>{children}</Surface>;
}
function MiniTrend({ index }: { index: number }) {
  const paths = ["M1 22 L12 17 L23 20 L34 12 L45 15 L57 7 L69 10 L80 3",
    "M1 21 L12 19 L23 13 L34 16 L45 8 L57 11 L69 5 L80 7",
    "M1 19 L12 20 L23 14 L34 17 L45 11 L57 13 L69 6 L80 4",
    "M1 22 L12 16 L23 18 L34 13 L45 15 L57 8 L69 10 L80 4"];
  return <svg className="mini-trend" viewBox="0 0 82 26" aria-hidden="true">
    <path d={paths[index]} fill="none" stroke={`var(--chart-${index + 1})`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

/** All values and interactions on this route are isolated design fixtures. */
export function FoundationPreview() {
  const { t, locale } = usePreferences();
  const [period, setPeriod] = useState<"30" | "7">("30");
  const [filters, setFilters] = useState<RecordFilters>(emptyFilters);
  const [search, setSearch] = useState("");
  const [selection, setSelection] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<"company" | "amount">("amount");
  const [ascending, setAscending] = useState(false);
  const [showAmount, setShowAmount] = useState(true);
  const [page, setPage] = useState(0);
  const [detail, setDetail] = useState<RecordItem | null>(null);
  const number = (n: number) => formatNumber(n, locale);
  const deltaPercent = (n: number) => new Intl.NumberFormat(locale, {
    style: "percent", signDisplay: "always", maximumFractionDigits: 1,
  }).format(n);
  const stageLabel = (stage: string) => stage === "discovery" ? t.discovery : stage === "proposal" ? t.proposal : t.negotiation;
  const labels = useMemo(() => Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(2026, 2, period === "30" ? i * 4 + 1 : i + 19)))), [locale, period]);
  const trend = useMemo<EChartsOption>(() => ({
    grid: { left: 48, right: 18, top: 16, bottom: 30 }, xAxis: { type: "category", boundaryGap: false, data: labels },
    yAxis: { type: "value", splitNumber: 4, axisLabel: { formatter: (v: number) => formatNumber(v, locale) } },
    series: [
      { name: t.open, type: "line", smooth: true, symbolSize: 7, data: period === "30" ? [24, 35, 29, 48, 41, 58, 65] : [12, 19, 16, 25, 21, 29, 34],
        lineStyle: { width: 3, color: "var(--chart-1)" }, itemStyle: { color: "var(--chart-1)" },
        areaStyle: { color: gradient("rgba(89,143,248,.42)", "rgba(89,143,248,.01)") } },
      { name: t.closed, type: "line", smooth: true, symbolSize: 5, data: period === "30" ? [12, 19, 17, 26, 23, 33, 39] : [6, 9, 8, 13, 11, 16, 19],
        lineStyle: { width: 2, type: "dashed", color: "var(--chart-2)" }, itemStyle: { color: "var(--chart-2)" } },
    ],
  }), [labels, locale, t, period]);
  const bars = useMemo<EChartsOption>(() => ({
    grid: { left: 48, right: 18, top: 16, bottom: 30 }, xAxis: { type: "category", data: labels },
    yAxis: { type: "value", splitNumber: 4, axisLabel: { formatter: (v: number) => formatNumber(v, locale) } },
    series: [{ name: t.open, type: "bar", stack: "total", barMaxWidth: 28, data: period === "30" ? [14, 22, 18, 30, 24, 35, 32] : [7, 11, 9, 15, 12, 17, 16],
      itemStyle: { borderRadius: [4,4,0,0], color: gradient("var(--chart-2)", "var(--chart-1)") } },
      { name: t.closed, type: "bar", stack: "total", data: period === "30" ? [6, 9, 8, 12, 10, 13, 16] : [3, 4, 4, 6, 5, 6, 8],
      itemStyle: { borderRadius: [4,4,0,0], color: "var(--chart-3)" } }],
  }), [labels, locale, t, period]);
  const gauge = useMemo<EChartsOption>(() => ({
    tooltip: { show: false }, series: [{ type: "gauge", min: 0, max: 100, startAngle: 210, endAngle: -30,
      radius: "88%", center: ["50%", "56%"], progress: { show: true, width: 13, roundCap: true,
        itemStyle: { color: gradient("var(--chart-2)", "var(--chart-1)") } },
      axisLine: { roundCap: true, lineStyle: { width: 13, color: [[1, "var(--chart-grid)"]] } },
      pointer: { show: false }, axisTick: { show: false }, splitLine: { show: false }, axisLabel: { show: false },
      detail: { show: false }, data: [{ value: 68 }] }],
  }), []);
  const rows = useMemo(() => records.filter(r =>
    r.company.toLowerCase().includes(search.toLowerCase()) && (!filters.stage || r.stage === filters.stage) &&
    (!filters.from || r.date >= filters.from) && (!filters.to || r.date <= filters.to))
    .sort((a,b) => (ascending ? 1 : -1) * (sort === "amount" ? a.amount - b.amount : a.company.localeCompare(b.company))),
    [search, filters, sort, ascending]);
  const columns: TableColumn<RecordItem>[] = [
    { id: "company", title: t.company, sortKey: "company", cell: r => <span className="record-name"><span className="record-initial">{r.id}</span><bdi>{r.company}</bdi></span> },
    { id: "stage", title: t.stage, cell: r => <Badge tone={r.stage === "negotiation" ? "success" : r.stage === "proposal" ? "info" : "warning"}>{stageLabel(r.stage)}</Badge> },
    { id: "amount", title: t.amount, sortKey: "amount", cell: r => formatCurrency(r.amount, "USD", locale) },
  ];
  function updateFilters(value: RecordFilters) { setFilters(value); setPage(0); setSelection(new Set()); }
  const metrics = [
    { title: t.opportunities, value: number(period === "30" ? 128 : 64), icon: Activity, delta: deltaPercent(.12) },
    { title: t.revenue, value: formatCurrency(period === "30" ? 284000 : 142000, "USD", locale), icon: CircleDollarSign, delta: deltaPercent(.084) },
    { title: t.priority, value: number(period === "30" ? 24 : 12), icon: Zap, delta: formatNumber(3, locale, { signDisplay: "always" }) },
    { title: t.conversion, value: formatPercent(.68, locale), icon: Target, delta: deltaPercent(.04) },
  ];
  return <AppShell preview><PageContainer>
    <div id="overview"><PageHeader eyebrow={t.preview} title={t.dashboard} description={t.dashboardNote}
      actions={<div className="dashboard-toolbar"><span className="preview-label"><span className="workspace-indicator" />{t.previewNote}</span>
        <select className="ui-input period-select" aria-label={t.period} value={period} onChange={e => setPeriod(e.target.value as "30" | "7")}>
          <option value="30">{t.last30}</option><option value="7">{t.last7}</option>
        </select></div>} /></div>
    <div className="preview-metrics">{metrics.map(({ title, value, icon: Icon, delta }, i) =>
      <Surface key={title} material="premium" className="metric-card">
        <div className="metric-heading"><h2>{title}</h2><span className="card-icon"><Icon size={18} /></span></div>
        <div className="metric-value">{value}</div><div className="metric-bottom"><span className="metric-trend"><ArrowUpRight size={13} /> {delta}</span><MiniTrend index={i} /></div>
      </Surface>)}</div>
    <div id="charts" className="dashboard-grid">
      <Widget title={t.momentum} note={t.momentumNote}>
        <div className="chart-legend"><span><i className="legend-one" />{t.open}</span><span><i className="legend-two" />{t.closed}</span></div>
        <Chart option={trend} summary={t.momentumNote} />
      </Widget>
      <Widget title={t.conversion} note={t.previewNote}><div className="gauge-wrap"><Chart option={gauge} summary={t.conversion} />
        <strong className="gauge-value">{formatPercent(.68, locale)}</strong></div></Widget>
      <Widget title={t.distribution} note={t.momentumNote}><Chart option={bars} summary={t.distribution} /></Widget>
      <Widget title={t.geography} note={t.countries}><ul className="country-list">
        {[["DE", 38], ["JP", 27], ["CA", 20], ["ZZ", 15]].map(([name, value]) => <li className="country-row" key={name}>
          <bdi>{name === "ZZ" ? t.other : new Intl.DisplayNames(locale, { type: "region" }).of(String(name))}</bdi><span>{formatPercent(Number(value)/100, locale)}</span><div className="country-track"><span style={{ width: `${value}%` }} /></div>
        </li>)}</ul></Widget>
    </div>
    <Surface material="frosted" className="widget" >
      <div id="records" className="widget-head"><h2>{t.dealFlow}</h2>
        <Dropdown trigger={<Button variant="secondary"><Columns3 size={16} />{t.columns}</Button>}>
          <MenuLabel>{t.columns}</MenuLabel><MenuItem onSelect={() => setShowAmount(!showAmount)}>{t.amount} {showAmount ? "✓" : ""}</MenuItem>
        </Dropdown></div>
      <FilterToolbar value={filters} onChange={updateFilters} search={search} onSearch={v => { setSearch(v); setPage(0); setSelection(new Set()); }} />
      <DataTable rows={rows.slice(page * 3, page * 3 + 3)} columns={columns} rowId={r => r.id} selection={selection} onSelect={setSelection}
        label={t.dealFlow} visibleColumns={new Set(showAmount ? ["company", "stage", "amount"] : ["company", "stage"])}
        renderActions={r => <Button variant="quiet" onClick={() => setDetail(r)}>{t.details}</Button>}
        bulkActions={<><span role="status">{t.selected} {number(selection.size)}</span>
          <Button variant="quiet" onClick={() => setSelection(new Set())}>{t.clearSelection}</Button></>}
        sort={sort} sortDirection={ascending ? "ascending" : "descending"} onSort={key => {
          if (key === sort) setAscending(!ascending); else { setSort(key as "company" | "amount"); setAscending(true); }
        }} />
      <div className="page-toolbar"><Button variant="secondary" disabled={page === 0} onClick={() => setPage(page - 1)}>{t.previous}</Button>
        <Button variant="secondary" disabled={(page + 1) * 3 >= rows.length} onClick={() => setPage(page + 1)}>{t.next}</Button></div>
    </Surface>
    <DialogFrame title={t.details} open={!!detail} onOpenChange={open => { if (!open) setDetail(null); }}>
      {detail && <><strong><bdi>{detail.company}</bdi></strong><Badge>{stageLabel(detail.stage)}</Badge></>}
    </DialogFrame>
    <div className="dashboard-grid">
      <Widget title={t.priority} note={t.previewNote}><ul className="priority-list">
        {[t.followUp + " Atlas Studio", t.review + " · Northline Labs"].map((item, i) => <li className="priority-item" key={item}>
          <Badge tone={i ? "warning" : "error"}>{i ? t.warning : t.actionRequired}</Badge><strong><bdi>{item}</bdi></strong></li>)}</ul></Widget>
      <Widget title={t.feedback}><div className="page-toolbar">{tones.map(tone => <Button variant="secondary" key={tone}
        onClick={() => notify({ id: `preview-feedback-${tone}`, tone, message: `${t.previewFeedback} · ${tone === "action-required" ? t.actionRequired : tone === "partial" ? t.partial : tone === "error" ? t.failure : tone === "loading" ? t.progress : t[tone]}`,
          action: tone === "action-required" ? { label: t.details, onClick: () => notify({ id: "preview-details", tone: "info", message: t.previewNote }) } : undefined })}>
        {tone === "action-required" ? t.actionRequired : tone === "partial" ? t.partial : tone === "error" ? t.failure : tone === "loading" ? t.progress : t[tone]}</Button>)}
        <DialogFrame title={t.details} trigger={<Button variant="secondary"><MoreHorizontal size={16} />{t.openDialog}</Button>}>
          <p>{t.previewNote}</p></DialogFrame></div></Widget>
    </div>
  </PageContainer></AppShell>;
}
