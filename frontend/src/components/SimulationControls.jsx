import { motion } from "framer-motion";
import { Activity, Download, Loader2, Play, RotateCcw, Timer } from "lucide-react";
import { downloadResultsJson } from "../utils/exportResults";
import { formatSeconds } from "../utils/formatMetrics";
import { STATUS } from "../hooks/useSimulation";
import Tooltip from "./Tooltip";

const STATUS_STYLES = {
  idle: { label: "Idle", dot: "bg-slate-500", text: "text-slate-400" },
  running: { label: "Executing", dot: "bg-cyan-400", text: "text-cyan-200" },
  success: { label: "Completed", dot: "bg-emerald-400", text: "text-emerald-200" },
  error: { label: "Failed", dot: "bg-rose-400", text: "text-rose-200" },
};

export default function SimulationControls({
  status,
  data,
  canRun,
  onRun,
  onClear,
}) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.idle;
  const totalExecutionTime =
    data?.time_classical != null && data?.time_quantum != null
      ? data.time_classical + data.time_quantum
      : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="glass-inset flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex flex-wrap items-center gap-3">
        <motion.button
          type="button"
          disabled={!canRun}
          onClick={onRun}
          whileHover={canRun ? { scale: 1.03 } : undefined}
          whileTap={canRun ? { scale: 0.97 } : undefined}
          className={`focus-ring relative inline-flex items-center gap-2 overflow-hidden rounded-xl px-5 py-3 text-sm font-semibold transition-all ${
            canRun
              ? "bg-gradient-to-r from-cyan-500/90 via-indigo-500/90 to-violet-500/90 text-white shadow-[0_14px_36px_-14px_rgba(99,102,241,0.7)]"
              : "cursor-not-allowed bg-slate-700/40 text-slate-500"
          }`}
        >
          {status === STATUS.RUNNING ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Simulating…
            </>
          ) : (
            <>
              <Play size={16} />
              Run Simulation
            </>
          )}
        </motion.button>

        <button
          type="button"
          disabled={status !== STATUS.SUCCESS}
          onClick={() => downloadResultsJson(data)}
          className="focus-ring glass-panel inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-medium text-slate-300 transition-colors hover:text-cyan-200 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <Download size={14} />
          Download results (JSON)
        </button>

        <button
          type="button"
          disabled={status === STATUS.IDLE}
          onClick={onClear}
          className="focus-ring glass-panel inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-medium text-slate-400 transition-colors hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-45"
        >
          <RotateCcw size={14} />
          Clear results
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-600/40 bg-slate-900/50 px-3 py-1.5 text-[11px]">
          <span className={`h-1.5 w-1.5 rounded-full ${style.dot} ${status === STATUS.RUNNING ? "animate-pulse" : ""}`} />
          <span className={style.text}>{style.label}</span>
        </span>

        <span className="inline-flex items-center gap-2 rounded-full border border-slate-600/40 bg-slate-900/50 px-3 py-1.5 text-[11px] text-slate-400">
          <Activity size={12} className="text-cyan-300" />
          Backend request status
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-600/40 bg-slate-900/50 px-3 py-1.5 text-[11px] tabular-nums text-slate-300">
          <Timer size={12} className="text-violet-300" />
          <Tooltip label="Execution time">
            Total wall-clock solver time reported by the backend: classical annealing plus the
            quantum pipeline stage for this request.
          </Tooltip>
          {formatSeconds(totalExecutionTime)}
        </span>
      </div>
    </motion.div>
  );
}
