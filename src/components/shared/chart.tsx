"use client";

import { useEffect, useRef, useState } from "react";
import type { EChartsOption, ECharts } from "echarts";
import { usePreferences } from "@/components/providers";

/** Resolve registry colors at render time so canvas graphics follow the active theme. */
function resolveColors(value: unknown, css: CSSStyleDeclaration): unknown {
  if (typeof value === "string" && /^var\(--chart-(?:\d|grid)\)$/.test(value)) {
    return css.getPropertyValue(value.slice(4, -1)).trim();
  }
  if (Array.isArray(value))
    return value.map((item) => resolveColors(item, css));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        resolveColors(item, css),
      ]),
    );
  }
  return value;
}

/** Each mounted host owns one renderer. Resize and media listeners are removed on disposal. */
export function Chart({
  option,
  summary,
}: {
  option: EChartsOption;
  summary: string;
}) {
  const element = useRef<HTMLDivElement>(null);
  const { theme, locale, t } = usePreferences();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const node = element.current;
    if (!node) return;
    let cancelled = false;
    let chart: ECharts | undefined;
    let observer: ResizeObserver | undefined;
    const appearance = matchMedia("(prefers-color-scheme: dark)");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const refresh = () => {
      if (!chart) return;
      const css = getComputedStyle(node);
      const muted = css.getPropertyValue("--muted").trim();
      const grid = css.getPropertyValue("--chart-grid").trim();
      const resolved = resolveColors(option, css) as EChartsOption;
      const axis = {
        axisLabel: { color: muted, fontSize: 11 },
        axisLine: { lineStyle: { color: grid } },
      };
      chart.setOption(
        {
          color: Array.from({ length: 8 }, (_, i) =>
            css.getPropertyValue(`--chart-${i + 1}`).trim(),
          ),
          textStyle: { color: muted, fontFamily: css.fontFamily },
          tooltip: {
            trigger: "axis",
            renderMode: "richText",
            confine: true,
            backgroundColor: css.getPropertyValue("--elevated").trim(),
            borderColor: grid,
            textStyle: { color: css.getPropertyValue("--foreground").trim() },
          },
          ...resolved,
          ...(resolved.xAxis && !Array.isArray(resolved.xAxis)
            ? {
                xAxis: {
                  ...axis,
                  ...resolved.xAxis,
                  axisLabel: { ...axis.axisLabel, ...resolved.xAxis.axisLabel },
                },
              }
            : {}),
          ...(resolved.yAxis && !Array.isArray(resolved.yAxis)
            ? {
                yAxis: {
                  ...axis,
                  splitLine: { lineStyle: { color: grid, type: "dashed" } },
                  ...resolved.yAxis,
                  axisLabel: { ...axis.axisLabel, ...resolved.yAxis.axisLabel },
                },
              }
            : {}),
          animation: !motion.matches,
          animationDuration: 350,
        },
        true,
      );
    };
    async function mount() {
      try {
        const [core, charts, components, renderer] = await Promise.all([
          import("echarts/core"),
          import("echarts/charts"),
          import("echarts/components"),
          import("echarts/renderers"),
        ]);
        if (cancelled || !node) return;
        core.use([
          charts.LineChart,
          charts.BarChart,
          charts.PieChart,
          charts.GaugeChart,
          charts.FunnelChart,
          components.GridComponent,
          components.TooltipComponent,
          components.LegendComponent,
          renderer.CanvasRenderer,
        ]);
        chart = core.init(node);
        observer = new ResizeObserver(() => chart?.resize());
        observer.observe(node);
        refresh();
      } catch {
        if (!cancelled) setFailed(true);
      }
    }
    appearance.addEventListener("change", refresh);
    motion.addEventListener("change", refresh);
    void mount();
    return () => {
      cancelled = true;
      appearance.removeEventListener("change", refresh);
      motion.removeEventListener("change", refresh);
      observer?.disconnect();
      chart?.dispose();
    };
  }, [option, theme, locale]);
  return (
    <figure className="chart-host">
      <div ref={element} className="chart-canvas" aria-hidden="true" />
      <figcaption>{failed ? t.error : summary}</figcaption>
    </figure>
  );
}
