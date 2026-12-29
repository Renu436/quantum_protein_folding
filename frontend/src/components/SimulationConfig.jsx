import { motion } from "framer-motion";
import { Lock, ServerCog, SlidersHorizontal } from "lucide-react";
import { BACKEND_CAPABILITIES } from "../services/projectIntegration";
import Tooltip from "./Tooltip";

function ParamRow({ label, value, tooltip }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-slate-700/25 py-2.5 last:border-b-0">
      <span className="flex items-center gap-1.5 text-xs text-slate-400">
        {label}
        {tooltip ? <Tooltip label={label}>{tooltip}</Tooltip> : null}
      </span>
      <span className="font-mono text-xs tabular-nums text-cyan-200">{value}</span>
    </div>
  );
}

export default function SimulationConfig() {
  const classical = BACKEND_CAPABILITIES.classicalSolver;
  const quantum = BACKEND_CAPABILITIES.quantumSolver;

  return (
    <motion.section
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.21, 0.7, 0.25, 1] }}
      className="glass-panel rounded-2xl p-5 sm:p-6"
      aria-labelledby="simulation-config-heading"
    >
      <div className="mb-1 flex items-center gap-2">
        <span className="glass-inset rounded-xl p-2 text-violet-300">
          <SlidersHorizontal size={18} strokeWidth={1.8} />
        </span>
        <h3 id="simulation-config-heading" className="font-display text-base font-semibold text-slate-100">
          Simulation configuration
        </h3>
      </div>
      <p className="mb-4 mt-2 flex items-start gap-2 rounded-xl border border-amber-400/25 bg-amber-500/8 px-3 py-2.5 text-[11px] leading-relaxed text-amber-200/90">
        <Lock size={13} className="mt-0.5 shrink-0" />
        The <span className="font-mono">/simulate</span> endpoint accepts only the protein sequence.
        Solver parameters below are fixed inside the existing backend, so they are shown as read-only
        pipeline facts rather than controls that would silently change nothing.
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="glass-inset rounded-xl p-4">
          <p className="mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-300/90">
            <ServerCog size={13} />
            Classical baseline
          </p>
          <ParamRow
            label="Method"
            value={classical.name}
            tooltip="Randomized self-avoiding walks on the 3D lattice accepted or rejected by the Metropolis criterion."
          />
          <ParamRow
            label="Annealing iterations"
            value={classical.iterations}
            tooltip="Number of accepted/rejected proposals executed server-side per request. The returned energy curve has one point per iteration."
          />
          <ParamRow
            label="Initial temperature"
            value={classical.initialTemperature}
            tooltip="Metropolis acceptance temperature at iteration zero."
          />
          <ParamRow
            label="Cooling factor"
            value={`×${classical.coolingFactor}/iteration`}
            tooltip="Geometric temperature decay applied after every annealing step."
          />
          <p className="mt-2 text-[10px] text-slate-500">{classical.source}</p>
        </div>

        <div className="glass-inset rounded-xl p-4">
          <p className="mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-violet-300/90">
            <ServerCog size={13} />
            Quantum pipeline
          </p>
          <ParamRow
            label="Method"
            value={quantum.name}
            tooltip="QAOA executed on a Qiskit simulator with a classically optimized parameter circuit."
          />
          <ParamRow
            label="QAOA layers (reps)"
            value={quantum.reps}
            tooltip="Number of alternating cost/mixer circuit layers in the QAOA ansatz."
          />
          <ParamRow
            label="Classical optimizer"
            value={`${quantum.optimizer} (${quantum.optimizerMaxIterations} iters)`}
            tooltip="Cobyla parameter optimizer driving the QAOA angle search."
          />
          <ParamRow
            label="QAOA residue limit"
            value={`≤ ${quantum.qaoaResidueLimit} residues`}
            tooltip={quantum.fallback}
          />
          <p className="mt-2 text-[10px] leading-relaxed text-slate-500">
            Pipeline: {quantum.pipeline.join(" → ")}. {quantum.fallback}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
