"use client";

import { useEffect, useState } from "react";
import { usePreferences } from "@/components/providers";

const places = [
  { code: "de", en: "Germany", fa: "آلمان", lon: 13.4, lat: 52.5 },
  { code: "us", en: "United States", fa: "آمریکا", lon: -77, lat: 38.9 },
  { code: "ca", en: "Canada", fa: "کانادا", lon: -75.7, lat: 45.4 },
  { code: "mx", en: "Mexico", fa: "مکزیک", lon: -99.1, lat: 19.4 },
  { code: "br", en: "Brazil", fa: "برزیل", lon: -47.9, lat: -15.8 },
  { code: "za", en: "South Africa", fa: "آفریقای جنوبی", lon: 28.2, lat: -25.7 },
  { code: "ae", en: "United Arab Emirates", fa: "امارات", lon: 54.4, lat: 24.5 },
  { code: "ir", en: "Iran", fa: "ایران", lon: 51.4, lat: 35.7 },
  { code: "in", en: "India", fa: "هند", lon: 77.2, lat: 28.6 },
  { code: "th", en: "Thailand", fa: "تایلند", lon: 100.5, lat: 13.8 },
  { code: "cn", en: "China", fa: "چین", lon: 116.4, lat: 39.9 },
  { code: "ru", en: "Russia", fa: "روسیه", lon: 37.6, lat: 55.8 },
];

const points = places.map(place => ({ x: (place.lon + 180) * 2.5, y: (85 - place.lat) * 2.5 }));
const links = [[1, 0], [2, 1], [3, 1], [4, 3], [4, 5], [5, 6], [6, 7], [7, 0], [7, 8], [8, 9], [9, 10], [10, 11], [11, 0], [0, 10]];
const routes = links.map(([from, to]) => {
  const a = points[from], b = points[to];
  const bend = Math.min(95, Math.abs(a.x - b.x) * .23 + 15);
  return `M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${Math.min(a.y, b.y) - bend} ${b.x} ${b.y}`;
});

/** Decorative routes demonstrate connectivity and never represent live customer activity. */
export function AuthWorldMap() {
  const { locale } = usePreferences();
  const fa = locale === "fa-IR";
  const [active, setActive] = useState(0);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    function sync() {
      clearInterval(timer);
      if (!motion.matches && !document.hidden) timer = setInterval(() => setActive(i => (i + 1) % places.length), 3000);
    }
    sync();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => { clearInterval(timer); motion.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); };
  }, []);
  const place = places[active], point = points[active];
  return <aside className="auth-map" aria-hidden="true">
    <div className="auth-map-heading">{fa ? "شبکه ارتباطات" : "Global connections"}</div>
    <div className="auth-map-canvas" dir="ltr">
      <div className="auth-map-land" />
      <svg viewBox="0 0 900 390" className="auth-map-routes" preserveAspectRatio="none">
        {routes.map((path, i) => <g key={path}>
          <path d={path} className="map-route-base" />
          <path d={path} className="map-route-flow" style={{ animationDelay: `${-i * .37}s` }} />
        </g>)}
        {points.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={i === active ? 5 : 3} className="map-node" />)}
      </svg>
      <div key={place.code} className="map-tooltip" dir={fa ? "rtl" : "ltr"}
        style={{ left: `${point.x / 9}%`, top: `${point.y / 3.9}%` }}>
        <span className="map-flag" style={{ backgroundImage: `url(/auth/flag-${place.code}.svg)` }} />
        <span>{fa ? place.fa : place.en}</span>
      </div>
    </div>
    <div className="auth-map-caption">{fa ? "نمایش نمونه ارتباطات جهانی" : "Illustrative network activity"}</div>
  </aside>;
}
