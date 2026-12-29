import { motion } from "framer-motion";
import {
  Atom as AtomIcon,
  FlaskConical as FlaskConicalIcon,
  LineChart as ChartIcon,
  Sparkles as SparkIcon,
} from "lucide-react";
import EnergyChart from "../components/EnergyChart";
import { deriveMetrics, formatEnergy, metricsSummarySentence } from "../utils/formatMetrics";
import { STATUS } from "../hooks/useSimulation";

function MethodCard({ eyebrow, title, icon: Icon, accent, children }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.21, 0.7, 0.25, 1] }}
      className="glass-panel rounded-2xl p-5 sm:p-6"
    >
      <p className={`text-[11px] font-medium uppercase tracking-[0.24em] ${accent}`}>{eyebrow}</p>
      <h3 className="mt-1.5 flex items-center gap-2 font-display text-lg font-semibold text-slate-50">
        <Icon size={18} strokeWidth={1.8} className="text-slate-300" />
        {title}
      </h3>
      <div className="mt-3 flex flex-col gap-2.5 text-xs leading-relaxed text-slate-400">{children}</div>
    </motion.article>
  );
}

function RunFacts({ metrics }) {
  if (!metrics) return null;
  const items = [
    { label: "Classical baseline energy", value: `${formatEnergy(metrics.energy_classical)} HP units` },
    { label: "Quantum pipeline energy", value: `${formatEnergy(metrics.energy_quantum)} HP units` },
    { label: "Energy difference", value: `${formatEnergy(metrics.energy_difference)} HP units` },
    { label: "Annealing trajectory", value: `${metrics.initial_energy != null ? formatEnergy(metrics.initial_energy, 2) : "—"} → ${metrics.best_curve_energy != null ? formatEnergy(metrics.best_curve_energy, 2) : "—"} HP units` },
    { label: "Total solver time", value: metrics.total_execution_time != null ? `${metrics.total_execution_time.toFixed(4)} s` : "—" },
  ];

  return (
    <div className="glass-inset grid grid-cols-1 gap-2.5 rounded-xl p-4 sm:grid-cols-2">
      {items.map(({ label, value }) => (
        <div key={label} className="flex items-center justify-between gap-3 border-b border-slate-700/25 pb-2 last:border-b-0 sm:border-b-0 sm:pb-0">
          <span className="text-[11px] text-slate-500">{label}</span>
          <span className="font-mono text-xs tabular-nums text-cyan-200">{value}</span>
        </div>
      ))}
    </div>
  );
}

export default function Analysis({ status, data, error }) {
  const metrics = status === STATUS.SUCCESS && data ? deriveMetrics(data) : null;

  return (
    <>
      <section id="classical" className="scroll-mt-24">
        <div className="mb-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-emerald-300/80">
            Classical optimization
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-semibold text-slate-50">
            Simulated annealing baseline
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
            The classical solver builds randomized self-avoiding walks on the 3D cubic lattice and
            accepts or rejects each candidate conformation with a Metropolis criterion under a
            geometrically decaying temperature. Its accepted-energy trajectory is exactly the curve
            plotted in the energy analysis below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <MethodCard
            eyebrow="Implementation"
            title="How the baseline folds"
            icon={FlaskConicalIcon}
            accent="text-emerald-300/90"
          >
            <p>
              Candidate folds are generated as self-avoiding walks with unit lattice steps, so no two
              residues occupy the same lattice site and consecutive residues remain bonded neighbors.
            </p>
            <p>
              The HP energy counts non-adjacent hydrophobic contacts: every H-H pair on neighboring
              lattice sites that is not directly bonded along the chain lowers the energy by one.
            </p>
            <p>
              Annealing runs the server-fixed number of iterations with the Metropolis acceptance
              probability exp((E_current − E_candidate)/T) and a ×0.995 per-iteration cooling schedule.
            </p>
          </MethodCard>

          <MethodCard
            eyebrow="This run"
            title="Classical results"
            icon={ChartIcon}
            accent="text-emerald-300/90"
          >
            {metrics ? (
              <>
                <RunFacts metrics={metrics} />
                <p className="text-[11px] text-slate-500">
                  Values above are the backend response for the current sequence, not modeled or
                  interpolated data.
                </p>
              </>
            ) : (
              <p>
                Run a simulation to populate the classical facts for the active sequence. Until then
                this panel intentionally stays empty rather than showing example numbers.
              </p>
            )}
          </MethodCard>
        </div>
      </section>

      <section id="quantum" className="scroll-mt-24">
        <div className="mb-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-violet-300/80">
            Quantum optimization
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-semibold text-slate-50">
            QUBO to QAOA pipeline
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
            The quantum stage encodes the lattice folding problem as a QUBO, converts it to an Ising
            model (local fields h and couplings J with a constant offset), lifts it to a SparsePauliOp
            Hamiltonian, and runs QAOA with a classically optimized parameter circuit.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <MethodCard
            eyebrow="Implementation"
            title="How the quantum stage works"
            icon={AtomIcon}
            accent="text-violet-300/90"
          >
            <p>
              The QUBO penalizes invalid lattice placements; its Ising translation defines the cost
              Hamiltonian that the parameterized QAOA circuit attempts to minimize.
            </p>
            <p>
              The circuit uses one cost/mixer layer repetition, and a COBYLA optimizer tunes the
              circuit angles over a bounded number of iterations on the Qiskit simulator.
            </p>
            <p>
              Sequences of up to 18 residues take this QAOA path. Longer sequences take a backend fast
              path returning a classical-surrogate quantum value, and this dashboard labels those runs
              accordingly instead of presenting them as executed QAOA results.
            </p>
            <p className="text-[11px] text-slate-500">
              These are simulator-based optimization experiments. The project claims no quantum
              advantage; comparative energies are reported per run exactly as the backend returns them.
            </p>
          </MethodCard>

          <MethodCard
            eyebrow="This run"
            title="Quantum results"
            icon={SparkIcon}
            accent="text-violet-300/90"
          >
            {metrics ? (
              <>
                <RunFacts metrics={metrics} />
                <p className="text-[11px] text-slate-500">
                  {metricsSummarySentence(metrics)}
                </p>
              </>
            ) : (
              <p>
                Run a simulation to populate the quantum facts for the active sequence. No placeholder
                QAOA parameters or energies are shown without a real backend response.
              </p>
            )}
          </MethodCard>
        </div>
      </section>

      <EnergyChart status={status} data={data} error={error} />
    </>
  );
}
