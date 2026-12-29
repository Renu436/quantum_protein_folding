import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Tooltip from "./Tooltip";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );
}

function formatValue(value, digits = 4) {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  return Number(value).toFixed(digits);
}

function useCountUp(target, duration = 900) {
  const [display, setDisplay] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const targetValue = Number(target);
    if (!Number.isFinite(targetValue)) {
      setDisplay(target);
      return undefined;
    }

    if (prefersReducedMotion()) {
      setDisplay(targetValue);
      return undefined;
    }

    const start = performance.now();
    const from = 0;

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(from + (targetValue - from) * eased);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return Number.isFinite(Number(display)) ? display : target;
}

export default function MetricCard({
  label,
  value,
  unit,
  digits = 4,
  icon: Icon,
  accent = "cyan",
  tooltip,
  hint,
  delay = 0,
}) {
  const animated = useCountUp(typeof value === "number" ? value : null);
  const isNumeric = typeof value === "number" && Number.isFinite(value);
  const shown = isNumeric ? formatValue(animated, digits) : formatValue(value);

  const accents = {
    cyan: {
      ring: "hover:border-cyan-400/40",
      glow: "from-cyan-500/18",
      chip: "text-cyan-300 border-cyan-400/30 bg-cyan-500/10",
      icon: "text-cyan-300",
    },
    violet: {
      ring: "hover:border-violet-400/40",
      glow: "from-violet-500/18",
      chip: "text-violet-300 border-violet-400/30 bg-violet-500/10",
      icon: "text-violet-300",
    },
    emerald: {
      ring: "hover:border-emerald-400/40",
      glow: "from-emerald-500/16",
      chip: "text-emerald-300 border-emerald-400/30 bg-emerald-500/10",
      icon: "text-emerald-300",
    },
    amber: {
      ring: "hover:border-amber-400/40",
      glow: "from-amber-500/16",
      chip: "text-amber-300 border-amber-400/30 bg-amber-500/10",
      icon: "text-amber-300",
    },
  }[accent] || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.21, 0.7, 0.25, 1] }}
      whileHover={{ y: -4 }}
      className={`glass-panel relative overflow-hidden rounded-2xl p-5 transition-colors ${accents.ring}`}
    >
      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${accents.glow} to-transparent blur-2xl`}
      />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400">
            {label}
            {tooltip ? <Tooltip label={label}>{tooltip}</Tooltip> : null}
          </p>
          <p className="mt-2 font-display text-2xl font-semibold text-slate-50 tabular-nums sm:text-[1.7rem]">
            {shown}
            {unit && isNumeric ? (
              <span className="ml-1.5 text-sm font-normal text-slate-400">{unit}</span>
            ) : null}
          </p>
        </div>
        {Icon ? (
          <span className={`glass-inset rounded-xl p-2.5 ${accents.icon}`}>
            <Icon size={20} strokeWidth={1.8} />
          </span>
        ) : null}
      </div>

      {hint ? (
        <p className={`relative mt-3 inline-block rounded-full border px-2.5 py-1 text-[11px] ${accents.chip}`}>
          {hint}
        </p>
      ) : null}
    </motion.div>
  );
}
