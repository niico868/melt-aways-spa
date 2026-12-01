import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

type Props = {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  decimals?: number;
  /** flicker briefly then cushion into final value (great for hero counters) */
  flicker?: boolean;
};

// useLayoutEffect warns during server rendering, so fall back to useEffect there.
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function CountUp({ value, suffix = "", prefix = "", duration = 2.4, className, decimals = 0, flicker = false }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  // Start at the real value so the server-rendered page (search results, link
  // previews, slow or no-JS visitors) never shows 0. In the browser, reset to 0
  // before the first paint so the count-up animation still plays on scroll.
  const [n, setN] = useState(value);
  const [ready, setReady] = useState(false);

  useIsoLayoutEffect(() => {
    if (!reduce) setN(0);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !inView || reduce) return;
    const totalMs = duration * 1000;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      // rAF can hand us a frame time from just before `start`; clamp so the
      // number never dips below zero (it showed "-1+ Happy Clients").
      const p = Math.min(1, Math.max(0, (t - start) / totalMs));
      // ease-in-out cubic — smooth acceleration and long, gentle cushion
      const eased = p < 0.5
        ? 4 * p * p * p
        : 1 - Math.pow(-2 * p + 2, 3) / 2;
      let display = value * eased;
      if (flicker) {
        // Very subtle odometer-style jitter that fades out well before landing.
        if (p > 0.5 && p < 0.85) {
          const jitterRange = Math.max(0.5, value * 0.02 * (1 - p));
          display += (Math.random() - 0.5) * jitterRange;
          if (display < 0) display = 0;
          if (display > value) display = value;
        }
      }
      setN(display);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setN(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready, inView, value, duration, reduce, flicker]);

  const display = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString();
  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}