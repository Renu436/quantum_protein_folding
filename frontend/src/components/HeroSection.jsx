import { motion } from "framer-motion";
import { ArrowRight, Atom, Boxes, Sparkles } from "lucide-react";

export default function HeroSection({ onStart }) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] items-center justify-center px-4 pb-16 pt-28 sm:px-6"
    >
      <div className="pointer-events-none absolute left-1/2 top-24 h-72 w-[46rem] max-w-full -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/12 via-indigo-500/14 to-violet-500/12 blur-3xl" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-inset mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-cyan-200"
        >
          <Sparkles size={13} />
          Hybrid quantum-classical optimization
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-50 sm:text-6xl"
        >
          3D Quantum Protein
          <span className="block text-gradient">Folding Simulator</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18 }}
          className="mt-6 max-w-2xl text-[15px] font-medium leading-relaxed text-slate-300 sm:text-base"
        >
          Exploring protein folding through classical and quantum-inspired optimization.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-400 sm:text-base"
        >
          Encode a hydrophobic-polar residue sequence on a 3D lattice, then compare a
          classical simulated-annealing baseline against a QAOA-optimized quantum
          solution. Every energy, runtime, and conformation rendered below comes live
          from the FastAPI simulation service.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <motion.button
            type="button"
            onClick={onStart}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="focus-ring group relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500/90 via-indigo-500/90 to-violet-500/90 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_-16px_rgba(56,189,248,0.65)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start Simulation
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </motion.button>

          <a
            href="#about"
            className="focus-ring glass-inset rounded-2xl px-6 py-3.5 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-200"
          >
            How it works
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-14 grid w-full max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {[
            { icon: Atom, title: "QAOA cost circuits", text: "QUBO → Ising → Pauli Hamiltonian" },
            { icon: Boxes, title: "3D HP lattice", text: "Self-avoiding residue conformations" },
            { icon: Sparkles, title: "Live metrics", text: "Real backend energies and runtimes" },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="glass-panel rounded-2xl p-4 text-left">
              <Icon size={18} className="mb-2 text-violet-300" />
              <p className="font-display text-sm font-semibold text-slate-100">{title}</p>
              <p className="mt-1 text-xs text-slate-500">{text}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
