import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Atom, Cpu, Dna, FlaskConical } from "lucide-react";

/**
 * Indeterminate loading surface. Stage labels describe the known backend
 * pipeline (never a fake percentage — the API exposes no progress events).
 */
const STAGES = [
  { icon: Dna, text: "Encoding the HP lattice conformation…" },
  { icon: FlaskConical, text: "Running simulated annealing baseline…" },
  { icon: Cpu, text: "Building the QUBO cost Hamiltonian…" },
  { icon: Atom, text: "Optimizing with QAOA parameters…" },
];

export function SimulationLoader({ compact = false }) {
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setStageIndex((i) => (i + 1) % STAGES.length),
      2200,
    );
    return () => clearInterval(id);
  }, []);

  const StageIcon = STAGES[stageIndex].icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center gap-5 py-10"
      role="status"
      aria-live="polite"
    >
      <div className="relative flex h-24 w-24 items-center justify-center">
        <motion.span
          className="absolute inset-0 rounded-full border border-cyan-400/40"
          animate={{ scale: [1, 1.25, 1], opacity: [0.7, 0, 0.7] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.span
          className="absolute inset-3 rounded-full border border-violet-400/40"
          animate={{ scale: [1.15, 1, 1.15], opacity: [0, 0.7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
          className="text-cyan-300"
        >
          <Atom size={40} strokeWidth={1.4} />
        </motion.span>
      </div>

      <div className="h-5 overflow-hidden text-center">
        <motion.p
          key={stageIndex}
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="flex items-center justify-center gap-2 text-sm text-slate-300"
        >
          <StageIcon size={15} className="text-violet-300" />
          {STAGES[stageIndex].text}
        </motion.p>
      </div>

      {!compact ? (
        <div className="flex w-full max-w-2xl flex-col gap-2.5">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="glass-inset h-14 rounded-xl"
              animate={{ opacity: [0.35, 0.7, 0.35] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                delay: i * 0.22,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      ) : null}
    </motion.div>
  );
}

export function SkeletonCard({ delay = 0 }) {
  return (
    <motion.div
      className="glass-inset h-32 animate-pulse rounded-2xl"
      style={{ animationDelay: `${delay}ms` }}
    />
  );
}

export default SimulationLoader;
