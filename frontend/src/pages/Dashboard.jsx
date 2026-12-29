import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import HeroSection from "../components/HeroSection";
import Simulation from "./Simulation";
import Visualization from "./Visualization";
import Analysis from "./Analysis";
import { useSimulation } from "../hooks/useSimulation";

const DEFAULT_SEQUENCE = "HHPHPPHHPPHHPH";

function AboutSection() {
  const blocks = [
    {
      title: "HP lattice model",
      text: "Proteins are abstracted to hydrophobic (H) and polar (P) residues placed on a 3D cubic lattice. Valid conformations are self-avoiding walks, and the objective maximizes non-adjacent H-H contacts, which lowers the energy.",
    },
    {
      title: "Quantum formulation",
      text: "The folding problem is encoded as a QUBO over lattice placements, converted to an Ising Hamiltonian, and lifted to a Pauli operator. QAOA then searches the conformation space with parameterized cost and mixer circuit layers.",
    },
    {
      title: "Hybrid evaluation",
      text: "A classical simulated-annealing baseline runs alongside the quantum pipeline so energies and runtimes can be compared on the same sequence. The dashboard reports whatever the backend returns for each run.",
    },
  ];

  return (
    <section id="about" className="scroll-mt-24">
      <div className="mb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-slate-400">About project</p>
        <h2 className="mt-1.5 font-display text-2xl font-semibold text-slate-50">
          Methodology behind the simulator
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {blocks.map((block, index) => (
          <motion.article
            key={block.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glass-panel rounded-2xl p-5"
          >
            <h3 className="font-display text-sm font-semibold text-cyan-200">{block.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">{block.text}</p>
          </motion.article>
        ))}
      </div>

      <p className="mt-6 text-xs leading-relaxed text-slate-500">
        Energies shown are HP-model lattice energies, not physical kcal/mol free energies. QAOA results are
        simulator-based optimization experiments, not claims of quantum advantage or biological accuracy.
      </p>
    </section>
  );
}

export default function Dashboard() {
  const [sequence, setSequence] = useState(DEFAULT_SEQUENCE);
  const simulation = useSimulation();
  const heroRef = useRef(null);

  const scrollToWorkspace = useCallback(() => {
    document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-24 px-4 pb-24 sm:px-6">
      <div ref={heroRef}>
        <HeroSection onStart={scrollToWorkspace} />
      </div>

      <Simulation sequence={sequence} setSequence={setSequence} simulation={simulation} />

      <Visualization data={simulation.data} status={simulation.status} />

      <Analysis status={simulation.status} data={simulation.data} error={simulation.error} />

      <AboutSection />
    </main>
  );
}
