import { useMemo, useRef } from "react";
import { motion } from "framer-motion";
import InputForm from "../components/InputForm";
import SimulationConfig from "../components/SimulationConfig";
import SimulationControls from "../components/SimulationControls";
import ResultsPanel from "../components/ResultsPanel";
import { validateSequence } from "../utils/validation";

/**
 * Protein folding workspace: sequence input, server-fixed configuration,
 * execution controls, and the results produced by the backend.
 */
export default function Simulation({ sequence, setSequence, simulation }) {
  const { status, data, error, history, run, reset, clearHistory } = simulation;
  const workspaceRef = useRef(null);

  const validation = useMemo(
    () => validateSequence(sequence.toUpperCase().replace(/\s+/g, "")),
    [sequence],
  );

  return (
    <section id="workspace" ref={workspaceRef} className="scroll-mt-24">
      <div className="mb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-cyan-300/80">
          Protein folding workspace
        </p>
        <h2 className="mt-1.5 font-display text-2xl font-semibold text-slate-50">
          Configure and run a folding experiment
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
          Sequences use the HP representation supported by this project. Every metric
          below comes from the live backend response for the current run.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: [0.21, 0.7, 0.25, 1] }}
            className="glass-panel rounded-2xl p-5 sm:p-6 lg:col-span-3"
          >
            <InputForm
              sequence={sequence}
              onChange={setSequence}
              onCleared={() => {
                if (status !== "idle") reset();
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.21, 0.7, 0.25, 1] }}
            className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 sm:p-6 lg:col-span-2"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-violet-300/80">
                Pipeline status
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-slate-100">
                {status === "idle" && "Idle — awaiting a sequence"}
                {status === "running" && "Backend pipeline executing"}
                {status === "success" && "Results received from backend"}
                {status === "error" && "Last request failed"}
              </p>
            </div>

            <div className="glass-inset flex flex-col gap-2.5 rounded-xl p-4">
              {[
                { step: "1", label: "HP sequence validation", detail: "H/P characters only" },
                { step: "2", label: "Classical baseline", detail: "Simulated annealing on the 3D lattice" },
                { step: "3", label: "Quantum optimization", detail: "QUBO → Ising → QAOA (≤ 18 residues)" },
                { step: "4", label: "Evaluation", detail: "Energies, runtimes, conformation" },
              ].map(({ step, label, detail }) => (
                <div key={step} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 font-mono text-[11px] text-cyan-200">
                    {step}
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-200">{label}</p>
                    <p className="text-[11px] text-slate-500">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <SimulationConfig />

        <SimulationControls
          status={status}
          data={data}
          canRun={validation.valid && status !== "running"}
          onRun={() => run(sequence.toUpperCase().replace(/\s+/g, ""))}
          onClear={reset}
        />

        <ResultsPanel
          status={status}
          data={data}
          error={error}
          history={history}
          clearHistory={clearHistory}
        />
      </div>
    </section>
  );
}
