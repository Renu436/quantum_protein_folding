import { AnimatePresence, motion } from "framer-motion";
import {
  Atom,
  CircuitBoard,
  FlaskConical,
  Gauge,
  History,
  ListOrdered,
  Thermometer,
  Timer,
  TrendingDown,
  TrendingUp,
  WifiOff,
} from "lucide-react";
import SimulationLoader from "./Loader";
import MetricCard from "./MetricCard";
import Tooltip from "./Tooltip";
import {
  deriveMetrics,
  formatEnergy,
  metricsSummarySentence,
} from "../utils/formatMetrics";
import { STATUS } from "../hooks/useSimulation";

function HistoryTable({ history, onClearHistory }) {
  if (!history.length) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.45 }}
      className="glass-panel rounded-2xl p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
          <History size={13} className="text-cyan-300" />
          Session history · real backend responses
          <Tooltip label="Session history">
            Runs executed in this browser session. The backend keeps no history
            endpoint, so this list stores only responses actually returned by
            <span className="font-mono"> /simulate</span>.
          </Tooltip>
        </p>
        <button
          type="button"
          onClick={onClearHistory}
          className="focus-ring glass-inset rounded-lg px-2.5 py-1.5 text-[11px] text-slate-400 transition-colors hover:text-rose-300"
        >
          Clear history
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-xs">
          <thead>
            <tr className="text-[10px] uppercase tracking-[0.14em] text-slate-500">
              <th className="pb-2 pr-4 font-medium">Sequence</th>
              <th className="pb-2 pr-4 font-medium">Classical</th>
              <th className="pb-2 pr-4 font-medium">Quantum</th>
              <th className="pb-2 pr-4 font-medium">Δ</th>
              <th className="pb-2 pr-4 font-medium">Time</th>
              <th className="pb-2 font-medium">Pipeline</th>
            </tr>
          </thead>
          <tbody className="tabular-nums text-slate-300">
            {history.map((row) => {
              const delta =
                row.energy_quantum != null && row.energy_classical != null
                  ? row.energy_quantum - row.energy_classical
                  : null;
              const time =
                row.time_classical != null && row.time_quantum != null
                  ? row.time_classical + row.time_quantum
                  : null;
              return (
                <tr key={row.id} className="border-t border-slate-700/25">
                  <td className="py-2 pr-4 font-mono tracking-[0.14em] text-cyan-200">
                    {row.sequence}
                  </td>
                  <td className="py-2 pr-4">{formatEnergy(row.energy_classical)}</td>
                  <td className="py-2 pr-4">{formatEnergy(row.energy_quantum)}</td>
                  <td
                    className={`py-2 pr-4 ${
                      delta != null && delta < 0 ? "text-emerald-300" : "text-amber-300"
                    }`}
                  >
                    {delta != null ? formatEnergy(delta) : "—"}
                  </td>
                  <td className="py-2 pr-4">
                    {time != null ? `${time.toFixed(4)} s` : "—"}
                  </td>
                  <td className="py-2">
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] ${
                        row.qaoaBranch
                          ? "border-violet-400/30 bg-violet-500/10 text-violet-200"
                          : "border-amber-400/30 bg-amber-500/10 text-amber-200"
                      }`}
                    >
                      {row.qaoaBranch ? "QAOA" : "Surrogate"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export default function ResultsPanel({ status, data, error, history, clearHistory }) {
  const metrics = data ? deriveMetrics(data) : null;
  const summary = metrics ? metricsSummarySentence(metrics) : null;

  return (
    <section id="results" className="scroll-mt-24">
      <AnimatePresence mode="wait">
        {status === STATUS.RUNNING ? (
          <motion.div key="loading" exit={{ opacity: 0 }}>
            <SimulationLoader />
          </motion.div>
        ) : null}

        {status === STATUS.ERROR ? (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="glass-panel flex flex-col items-start gap-3 rounded-2xl border-rose-400/25 p-6"
          >
            <span className="glass-inset rounded-xl p-2.5 text-rose-300">
              <WifiOff size={20} />
            </span>
            <div>
              <p className="font-display text-base font-semibold text-rose-200">
                Results could not be retrieved
              </p>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-400">{error}</p>
            </div>
          </motion.div>
        ) : null}

        {status === STATUS.IDLE ? (
          <motion.div
            key="idle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="glass-panel flex flex-col items-center gap-3 rounded-2xl p-10 text-center"
          >
            <span className="glass-inset rounded-2xl p-3 text-slate-400">
              <Gauge size={26} strokeWidth={1.5} />
            </span>
            <p className="font-display text-base font-semibold text-slate-200">
              No simulation results yet
            </p>
            <p className="max-w-md text-sm text-slate-500">
              Enter a valid HP sequence above and run the simulation to populate classical
              and quantum metrics from the backend.
            </p>
          </motion.div>
        ) : null}

        {status === STATUS.SUCCESS && metrics ? (
          <motion.div key="success" className="flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <MetricCard
                label="Classical energy"
                value={metrics.energy_classical}
                unit="HP units"
                icon={FlaskConical}
                accent="emerald"
                tooltip="Best hydrophobic-contact energy found by the simulated-annealing classical baseline returned by the backend."
                hint="Simulated annealing baseline"
              />
              <MetricCard
                label="Quantum energy"
                value={metrics.energy_quantum}
                unit="HP units"
                icon={Atom}
                accent="violet"
                tooltip="Final energy reported by the backend quantum pipeline for this sequence."
                hint={metrics.qaoa_branch ? "QAOA pipeline executed" : "Classical surrogate (long sequence)"}
              />
              <MetricCard
                label="Energy difference"
                value={metrics.energy_difference}
                unit="HP units"
                icon={
                  metrics.energy_difference != null && metrics.energy_difference < 0
                    ? TrendingDown
                    : TrendingUp
                }
                accent={
                  metrics.energy_difference != null && metrics.energy_difference < 0
                    ? "cyan"
                    : "amber"
                }
                tooltip="Quantum energy minus classical energy. Negative values mean the quantum pipeline reached a lower-energy conformation than the classical baseline."
                hint={summary}
              />
              <MetricCard
                label="Execution time"
                value={metrics.total_execution_time}
                unit="s"
                digits={4}
                icon={Timer}
                accent="cyan"
                tooltip="Sum of the backend-reported classical and quantum solver runtimes for this request."
                hint={`Classical ${formatEnergy(metrics.time_classical, 4)} s · Quantum ${formatEnergy(metrics.time_quantum, 4)} s`}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <MetricCard
                label="Initial annealing energy"
                value={metrics.initial_energy}
                unit="HP units"
                icon={Thermometer}
                accent="cyan"
                tooltip="First value of the backend annealing curve: the conformation quality before optimization pressure accumulates."
                hint="energy_curve[0]"
              />
              <MetricCard
                label="Best annealing energy"
                value={metrics.best_curve_energy}
                unit="HP units"
                icon={TrendingDown}
                accent="emerald"
                tooltip="Lowest energy observed anywhere along the annealing trajectory returned by the backend."
                hint="min(energy_curve)"
              />
              <MetricCard
                label="Annealing iterations"
                value={metrics.iterations}
                digits={0}
                icon={ListOrdered}
                accent="violet"
                tooltip="Number of annealing iterations executed server-side, one per point in the returned energy curve."
                hint="len(energy_curve)"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.45 }}
              className="glass-panel flex flex-wrap items-center gap-2.5 rounded-2xl p-5"
            >
              <span className="glass-inset inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono tracking-[0.18em] text-cyan-200">
                <CircuitBoard size={13} />
                {data.sequence ?? "—"}
              </span>
              <span className="glass-inset rounded-full px-3 py-1.5 text-[11px] text-slate-400">
                {metrics.lattice_residues > 0
                  ? `${metrics.lattice_residues} lattice residues`
                  : "No lattice coordinates returned"}
              </span>
              <span className="glass-inset rounded-full px-3 py-1.5 text-[11px] text-slate-400">
                {data.hasCurve
                  ? `${data.energyCurve.length}-point annealing curve`
                  : "Annealing curve unavailable"}
              </span>
              <span
                className={`rounded-full border px-3 py-1.5 text-[11px] ${
                  metrics.qaoa_branch
                    ? "border-violet-400/30 bg-violet-500/10 text-violet-200"
                    : "border-amber-400/30 bg-amber-500/10 text-amber-200"
                }`}
              >
                {metrics.qaoa_branch
                  ? "Sequence ≤ 18 residues — QUBO → Ising → QAOA path"
                  : "Sequence > 18 residues — backend surrogate quantum value"}
              </span>
            </motion.div>

            <HistoryTable history={history} onClearHistory={clearHistory} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
