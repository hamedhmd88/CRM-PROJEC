"use client";

import { useEffect, useRef, useState } from "react";
import type { EChartsOption, ECharts } from "echarts";
import { usePreferences } from "@/components/providers";

/** Load the chart renderer only when a chart is mounted and dispose it on unmount. */
export function Chart({ option, summary }: { option: EChartsOption; summary: string }) {
  const element = useRef<HTMLDivElement>(null);
  const instance = useRef<ECharts | null>(null);
  const { theme, locale, t } = usePreferences();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const node = element.current;
    if (!node) return;
    let cancelled = false;
    let observer: ResizeObserver | undefined;
    const appearance = matchMedia("(prefers-color-scheme: dark)");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const refresh = () => requestAnimationFrame(() => {
      if (instance.current && node) applyOptions(instance.current, node);
    });
    appearance.addEventListener("change", refresh);
    motion.addEventListener("change", refresh);
    async function mount() {
      try {
        const [core, charts, components, renderer] = await Promise.all([
          import("echarts/core"), import("echarts/charts"), import("echarts/components"), import("echarts/renderers"),
        ]);
        if (cancelled || !node) return;
        core.use([charts.LineChart, charts.BarChart, charts.PieChart, components.GridComponent,
          components.TooltipComponent, components.LegendComponent, renderer.CanvasRenderer]);
        const chart = core.init(node);
        instance.current = chart;
        observer = new ResizeObserver(() => chart.resize());
        observer.observe(node);
        applyOptions(chart, node);
      } catch { if (!cancelled) setFailed(true); }
    }
    function applyOptions(chart: ECharts, target: HTMLDivElement) {
      const css = getComputedStyle(target);
      const muted = css.getPropertyValue("--muted").trim();
      const border = css.getPropertyValue("--border").trim();
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      chart.setOption({ color: [1, 2, 3].map(n => css.getPropertyValue(`--chart-${n}`).trim()),
        textStyle: { color: muted },
        ...(option.xAxis ? { xAxis: { axisLabel: { color: muted }, axisLine: { lineStyle: { color: border } } } } : {}),
        ...(option.yAxis ? { yAxis: { axisLabel: { color: muted }, splitLine: { lineStyle: { color: border } } } } : {}),
      }, true);
      chart.setOption({ ...option, animation: !reduced });
      chart.setOption({
        ...(option.xAxis ? { xAxis: { axisLabel: { color: muted } } } : {}),
        ...(option.yAxis ? { yAxis: { axisLabel: { color: muted } } } : {}),
      });
      // Chart options may define axes independently. Apply shared grid styling to the host defaults.
      target.style.setProperty("--chart-grid", border);
    }
    void mount();
    return () => {
      cancelled = true;
      appearance.removeEventListener("change", refresh);
      motion.removeEventListener("change", refresh);
      observer?.disconnect(); instance.current?.dispose(); instance.current = null;
    };
  }, [option, theme, locale]);
  return <figure className="chart-host"><div ref={element} className="chart-canvas" aria-hidden="true" />
    <figcaption>{failed ? t.error : summary}</figcaption></figure>;
}
