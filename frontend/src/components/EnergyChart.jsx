import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Area,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import { LineChart as LineChartIcon, Thermometer } from "lucide-react";
import { STATUS } from "../hooks/useSimulation";

const MAX_POINTS = 220;

function downsampleCurve(curve) {
  if (!Array.isArray(curve) || curve.length <= MAX_POINTS) {
    return curve.map((energy, index) => ({
      iteration: index + 1,
      classical: energy,
    }));
  }

  const step = curve.length / MAX_POINTS;
  const points = [];
  for (let i = 0; i < MAX_POINTS; i += 1) {
    const startIdx = Math.floor(i * step);
    const endIdx = Math.min(curve.length, Math.floor((i + 1) * step));
    const slice = curve.slice(startIdx, Math.max(endIdx, startIdx + 1));
    points.push({
      iteration: Math.round((startIdx + endIdx) / 2) + 1,
      classical: Math.min(...slice),
    });
  }
  return points;
}

function ChartTooltip({ active, payload, quantumEnergy }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="glass-panel rounded-xl px-3.5 py-2.5 text-xs">
      <p className="mb-1 font-medium text-slate-300">
        Annealing iteration <span className="tabular-nums text-cyan-300">{point.iteration}</span>
      </p>
      <p className="tabular-nums text-emerald-300">
        Classical energy: {Number(point.classical).toFixed(2)}
      </p>
      {quantumEnergy != null ? (
        <p className="tabular-nums text-violet-300">
          QAOA final energy: {Number(quantumEnergy).toFixed(4)}
        </p>
      ) : null}
    </div>
  );
}

function LegendText({ value }) {
  return (
    <span className="text-xs text-slate-400">{value}</span>
  );
}

export default function EnergyChart({ status, data, error }) {
  const chartData = useMemo(() => {
    if (!data?.hasCurve) return [];
    const points = downsampleCurve(data.energyCurve).map((point) => ({
      ...point,
      quantum: data.energy_quantum ?? null,
    }));
    return points;
  }, [data]);

  const quantumEnergy = data?.energy_quantum ?? null;
  const classicalEnergy = data?.energy_classical ?? null;

  return (
    <section id="analysis" className="scroll-mt-24">
      <div className="mb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-violet-300/80">Energy analysis</p>
        <h2 className="mt-1.5 font-display text-2xl font-semibold text-slate-50">
          Quantum vs classical comparison
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
          The annealing line plots the backend-returned classical energy trajectory across simulated-annealing
          iterations. The dashed violet line marks the final QAOA quantum energy reported for the same sequence.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: [0.21, 0.7, 0.25, 1] }}
        className="glass-panel rounded-2xl p-4 sm:p-6"
      >
        {status === STATUS.RUNNING ? (
          <div className="flex h-72 items-center justify-center text-sm text-slate-500">
            Awaiting backend results…
          </div>
        ) : null}

        {status === STATUS.ERROR ? (
          <div className="flex h-72 flex-col items-center justify-center gap-2 text-center">
            <Thermometer size={24} className="text-rose-300" />
            <p className="text-sm text-slate-400">Chart unavailable: {error}</p>
          </div>
        ) : null}

        {status === STATUS.IDLE || (!data && status !== STATUS.RUNNING && status !== STATUS.ERROR) ? (
          <div className="flex h-72 flex-col items-center justify-center gap-3 text-center">
            <span className="glass-inset rounded-2xl p-3 text-slate-400">
              <LineChartIcon size={24} strokeWidth={1.5} />
            </span>
            <p className="font-display text-sm font-semibold text-slate-200">No energy data yet</p>
            <p className="max-w-sm text-xs text-slate-500">
              Run a simulation to plot the classical annealing trajectory returned by the backend.
            </p>
          </div>
        ) : null}

        {status === STATUS.SUCCESS && data && !data.hasCurve ? (
          <div className="flex h-72 flex-col items-center justify-center gap-2 text-center">
            <Thermometer size={24} className="text-amber-300" />
            <p className="max-w-md text-sm text-slate-400">
              The backend did not return an annealing history (energy_curve) for this run, so no iteration
              trajectory can be plotted without inventing data.
            </p>
          </div>
        ) : null}

        {status === STATUS.SUCCESS && data?.hasCurve ? (
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 12, right: 18, bottom: 14, left: 4 }}>
                <defs>
                  <linearGradient id="classicalStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#34d399" stopOpacity={0.95} />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.95} />
                  </linearGradient>
                  <linearGradient id="classicalFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="rgba(125,152,214,0.12)" strokeDasharray="4 6" vertical={false} />
                <XAxis
                  dataKey="iteration"
                  stroke="#64748b"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: "rgba(125,152,214,0.2)" }}
                  label={{
                    value: "Annealing iteration",
                    position: "insideBottom",
                    offset: -8,
                    fill: "#94a3b8",
                    fontSize: 11,
                  }}
                />
                <YAxis
                  stroke="#64748b"
                  tick={{ fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                  width={44}
                  label={{
                    value: "Energy (HP units)",
                    angle: -90,
                    position: "insideLeft",
                    fill: "#94a3b8",
                    fontSize: 11,
                  }}
                />
                <RechartsTooltip
                  content={<ChartTooltip quantumEnergy={quantumEnergy} />}
                  cursor={{ stroke: "rgba(34,211,238,0.35)", strokeWidth: 1 }}
                />
                <Legend formatter={(value) => <LegendText value={value} />} iconType="plainline" />

                <Area
                  type="monotone"
                  dataKey="classical"
                  name="Classical annealing energy"
                  stroke="none"
                  fill="url(#classicalFill)"
                  isAnimationActive
                  animationDuration={900}
                />
                <Line
                  type="monotone"
                  dataKey="classical"
                  name="Classical annealing energy"
                  stroke="url(#classicalStroke)"
                  strokeWidth={2.2}
                  dot={false}
                  isAnimationActive
                  animationDuration={1100}
                />
                <Line
                  type="monotone"
                  dataKey="quantum"
                  name="QAOA final energy"
                  stroke="#a78bfa"
                  strokeWidth={1.8}
                  strokeDasharray="7 6"
                  dot={false}
                  isAnimationActive
                  animationDuration={1100}
                />

                {quantumEnergy != null ? (
                  <ReferenceLine
                    y={quantumEnergy}
                    stroke="rgba(167,139,250,0.55)"
                    strokeDasharray="2 6"
                    label={{
                      value: "QAOA energy",
                      fill: "#c4b5fd",
                      fontSize: 10,
                      position: "insideTopRight",
                    }}
                  />
                ) : null}
                {classicalEnergy != null ? (
                  <ReferenceLine
                    y={classicalEnergy}
                    stroke="rgba(52,211,153,0.45)"
                    strokeDasharray="2 6"
                  />
                ) : null}
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : null}
      </motion.div>
    </section>
  );
}
