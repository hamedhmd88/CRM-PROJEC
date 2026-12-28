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
  { code: "au", en: "Australia", fa: "استرالیا", lon: 149.1, lat: -35.3 },
  { code: "nz", en: "New Zealand", fa: "نیوزیلند", lon: 174.8, lat: -41.3 },
  { code: "ar", en: "Argentina", fa: "آرژانتین", lon: -58.4, lat: -34.6 },
  { code: "us", en: "Alaska", fa: "آلاسکا", lon: -149.9, lat: 61.2 },
  { code: "jp", en: "Japan", fa: "ژاپن", lon: 139.7, lat: 35.7 },
  { code: "ch", en: "Switzerland", fa: "سوئیس", lon: 7.4, lat: 46.9 },
  { code: "at", en: "Austria", fa: "اتریش", lon: 16.4, lat: 48.2 },
  { code: "it", en: "Italy", fa: "ایتالیا", lon: 12.5, lat: 41.9 },
];

const points = places.map(place => ({ x: (place.lon + 180) * 2.5, y: (85 - place.lat) * 2.5 }));
const links = [[1, 0], [2, 1], [3, 1], [4, 14], [14, 5], [5, 6], [6, 7], [7, 0],
  [7, 8], [8, 9], [9, 10], [10, 16], [16, 12], [12, 13], [15, 2],
  [0, 17], [17, 18], [18, 19], [19, 7], [11, 16], [0, 10]];
const routes = links.map(([from, to], index) => {
  const a = points[from], b = points[to];
  const distance = Math.hypot(b.x - a.x, b.y - a.y);
  const bend = Math.min(78, distance * .22);
  const path = `M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${Math.min(a.y, b.y) - bend} ${b.x} ${b.y}`;
  return { path, from, to, duration: 2.8 + distance / 140, delay: -(index % 7) * .53 };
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
      if (!motion.matches && !document.hidden) timer = setInterval(() => setActive(i => (i + 1) % places.length), 3200);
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
        <defs>
          <linearGradient id="map-route-gradient" x1="0" y1="0" x2="900" y2="390" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#54c8fa" /><stop offset=".5" stopColor="#769dff" /><stop offset="1" stopColor="#b78aff" />
          </linearGradient>
          <radialGradient id="map-packet-glow"><stop offset="0" stopColor="#fff" />
            <stop offset=".3" stopColor="#92d9ff" /><stop offset="1" stopColor="#62a7ff" stopOpacity="0" /></radialGradient>
        </defs>
        {routes.map(({ path, from, to, duration, delay }, i) => <g key={path}
          className={from === active || to === active ? "map-route-active" : undefined}>
          <path d={path} className="map-route-halo" />
          <path d={path} className="map-route-base" />
          <path d={path} className="map-route-flow" style={{ animationDelay: `${delay}s` }} />
          {i % 3 === 0 && <circle r="8" fill="url(#map-packet-glow)" className="map-packet">
            <animateMotion dur={`${duration}s`} begin={`${delay}s`} repeatCount="indefinite" path={path} />
          </circle>}
        </g>)}
        {points.map((p, i) => <g key={i}>
          {i === active && <circle cx={p.x} cy={p.y} r="9" className="map-node-ring" />}
          <circle cx={p.x} cy={p.y} r={i === active ? 4.5 : 2.5} className="map-node" />
        </g>)}
      </svg>
      <div key={active} className="map-tooltip" dir={fa ? "rtl" : "ltr"}
        style={{ left: `clamp(54px, ${point.x / 9}%, calc(100% - 54px))`, top: `${point.y / 3.9}%` }}>
        <span className="map-flag" style={{ backgroundImage: `url(/auth/flag-${place.code}.svg)` }} />
        <span>{fa ? place.fa : place.en}</span>
      </div>
    </div>
    <div className="auth-map-caption">{fa ? "نمایش نمونه ارتباطات جهانی" : "Illustrative network activity"}</div>
  </aside>;
}
