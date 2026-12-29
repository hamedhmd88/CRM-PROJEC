"use client";

import { useEffect, useRef, useState } from "react";
import { usePreferences } from "@/components/providers";

const places = [
  { code: "de", en: "Germany", fa: "آلمان", lon: 13.4, lat: 52.5 },
  { code: "us", en: "United States", fa: "آمریکا", lon: -77, lat: 38.9 },
  { code: "ca", en: "Canada", fa: "کانادا", lon: -75.7, lat: 45.4 },
  { code: "mx", en: "Mexico", fa: "مکزیک", lon: -99.1, lat: 19.4 },
  { code: "br", en: "Brazil", fa: "برزیل", lon: -47.9, lat: -15.8 },
  {
    code: "za",
    en: "South Africa",
    fa: "آفریقای جنوبی",
    lon: 28.2,
    lat: -25.7,
  },
  {
    code: "ae",
    en: "United Arab Emirates",
    fa: "امارات",
    lon: 54.4,
    lat: 24.5,
  },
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

const points = places.map((place) => ({
  x: (place.lon + 180) * 2.5,
  y: (85 - place.lat) * 2.5,
}));
const journey = [
  1, 2, 15, 3, 4, 14, 5, 6, 7, 0, 17, 18, 19, 11, 10, 16, 9, 8, 12, 13,
];
const visitOrder = [...journey, ...journey.slice(1, -1).reverse(), journey[0]];
const routes = visitOrder.slice(1).map((to, i) => {
  const from = visitOrder[i];
  const a = points[from],
    b = points[to];
  const distance = Math.hypot(b.x - a.x, b.y - a.y);
  const bend = Math.min(78, distance * 0.22);
  const control = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - bend };
  return {
    from,
    to,
    a,
    b,
    control,
    path: `M${a.x} ${a.y} Q${control.x} ${control.y} ${b.x} ${b.y}`,
  };
});

/** Decorative routes demonstrate connectivity and never represent live customer activity. */
export function AuthWorldMap() {
  const { locale } = usePreferences();
  const fa = locale === "fa-IR";
  const [routeIndex, setRouteIndex] = useState(0);
  const [arrived, setArrived] = useState<number | null>(null);
  const packet = useRef<SVGCircleElement>(null);
  const activePath = useRef<SVGPathElement>(null);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const route = routes[routeIndex];
    let frame = 0;
    let next = 0;
    let started = 0;
    const duration = 3000;
    function tick(now: number) {
      if (!started) started = now;
      const progress = Math.min(1, (now - started) / duration);
      const inverse = 1 - progress;
      const x =
        inverse * inverse * route.a.x +
        2 * inverse * progress * route.control.x +
        progress * progress * route.b.x;
      const y =
        inverse * inverse * route.a.y +
        2 * inverse * progress * route.control.y +
        progress * progress * route.b.y;
      packet.current?.setAttribute("cx", x.toFixed(2));
      packet.current?.setAttribute("cy", y.toFixed(2));
      if (activePath.current)
        activePath.current.style.strokeDashoffset = String(1 - progress);
      if (progress < 1) frame = requestAnimationFrame(tick);
      else {
        setArrived(route.to);
        next = window.setTimeout(() => {
          setArrived(null);
          setRouteIndex((i) => (i + 1) % routes.length);
        }, 900);
      }
    }
    packet.current?.setAttribute("cx", String(route.a.x));
    packet.current?.setAttribute("cy", String(route.a.y));
    if (activePath.current) activePath.current.style.strokeDashoffset = "1";
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(next);
    };
  }, [routeIndex]);
  const place = arrived === null ? null : places[arrived];
  const point = arrived === null ? null : points[arrived];
  return (
    <aside className="auth-map" aria-hidden="true">
      <div className="auth-map-canvas" dir="ltr">
        <div className="auth-map-land" />
        <svg
          viewBox="0 0 900 390"
          className="auth-map-routes"
          preserveAspectRatio="none"
        >
          {routes.slice(0, journey.length - 1).map(({ path }) => (
            <path key={path} d={path} className="map-route-base" />
          ))}
          <path
            ref={activePath}
            d={routes[routeIndex].path}
            pathLength={1}
            className="map-route-active"
          />
          {points.map((p, i) => (
            <g key={i}>
              {i === arrived && (
                <circle cx={p.x} cy={p.y} r="8" className="map-node-ring" />
              )}
              <circle cx={p.x} cy={p.y} r="2.5" className="map-node" />
            </g>
          ))}
          <circle ref={packet} r="5" className="map-packet" />
        </svg>
        {place && point && (
          <div
            key={arrived}
            className="map-tooltip"
            dir={fa ? "rtl" : "ltr"}
            style={{
              left: `clamp(54px, ${point.x / 9}%, calc(100% - 54px))`,
              top: `${point.y / 3.9}%`,
            }}
          >
            <span
              className="map-flag"
              style={{ backgroundImage: `url(/auth/flag-${place.code}.svg)` }}
            />
            <span>{fa ? place.fa : place.en}</span>
          </div>
        )}
      </div>
    </aside>
  );
}
