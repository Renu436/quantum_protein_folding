import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Copy,
  Dices,
  Eraser,
  TriangleAlert,
  XCircle,
} from "lucide-react";
import {
  countResidues,
  generateRandomSequence,
  normalizeSequenceInput,
  validateSequence,
} from "../utils/validation";
import { copySequenceToClipboard } from "../utils/exportResults";
import Tooltip from "./Tooltip";

/**
 * Sequence workspace: HP-model input with real-time validation and
 * sequence utilities. Execution lives in SimulationControls.
 */
export default function InputForm({ sequence, onChange, onCleared, children }) {
  const [copied, setCopied] = useState(false);

  const normalized = useMemo(() => normalizeSequenceInput(sequence), [sequence]);
  const validation = useMemo(() => validateSequence(normalized), [normalized]);
  const counts = useMemo(() => countResidues(normalized), [normalized]);

  const handleRandom = () => {
    onChange(generateRandomSequence());
    onCleared?.();
  };

  const handleClear = () => {
    onChange("");
    onCleared?.();
  };

  const handleCopy = async () => {
    const ok = await copySequenceToClipboard(normalized);
    setCopied(ok);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      className="flex flex-col gap-5"
    >
      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <label
            htmlFor="protein-sequence"
            className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-400"
          >
            Protein sequence
            <Tooltip label="Protein sequence">
              HP-model input: H marks hydrophobic residues, P marks polar residues.
              The backend folds this sequence on a 3D cubic lattice. This project uses
              the HP representation only; no other sequence alphabet is supported.
            </Tooltip>
          </label>
          <span className="text-[11px] tabular-nums text-slate-500">
            {counts.total} residues · {counts.hydrophobic} H · {counts.polar} P
          </span>
        </div>

        <motion.div
          initial={false}
          animate={{
            borderColor:
              validation.level === "error"
                ? "rgba(248,113,113,0.45)"
                : validation.level === "success"
                  ? "rgba(34,211,238,0.4)"
                  : "rgba(125,152,214,0.18)",
            boxShadow:
              validation.level === "error"
                ? "0 0 0 3px rgba(248,113,113,0.12)"
                : validation.level === "success"
                  ? "0 0 0 3px rgba(34,211,238,0.1)"
                  : "0 0 0 0px rgba(0,0,0,0)",
          }}
          className="glass-inset rounded-2xl p-1.5"
        >
          <textarea
            id="protein-sequence"
            value={sequence}
            onChange={(event) => onChange(event.target.value.toUpperCase())}
            spellCheck={false}
            autoComplete="off"
            placeholder="e.g. HHPHPPHHPH"
            rows={3}
            className="w-full resize-none rounded-xl bg-transparent px-4 py-3 font-mono text-base tracking-[0.22em] text-cyan-100 placeholder:tracking-normal placeholder:text-slate-600 focus:outline-none"
          />

          {normalized ? (
            <div className="flex flex-wrap gap-1.5 px-3 pb-3 pt-1">
              {normalized.split("").slice(0, 64).map((residue, index) => (
                <motion.span
                  key={`${index}-${residue}`}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.18, delay: Math.min(index * 0.012, 0.4) }}
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                    residue === "H"
                      ? "border border-cyan-400/30 bg-cyan-500/12 text-cyan-200"
                      : "border border-violet-400/30 bg-violet-500/12 text-violet-200"
                  }`}
                >
                  {residue}
                </motion.span>
              ))}
            </div>
          ) : null}
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={validation.message}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.22 }}
          className={`flex items-center gap-2 text-xs ${
            validation.level === "error"
              ? "text-rose-300"
              : validation.level === "success"
                ? "text-emerald-300"
                : "text-slate-500"
          }`}
          aria-live="polite"
        >
          {validation.level === "error" ? (
            <XCircle size={14} />
          ) : validation.level === "success" ? (
            <CheckCircle2 size={14} />
          ) : (
            <TriangleAlert size={14} className="text-slate-600" />
          )}
          {validation.message}
        </motion.p>
      </AnimatePresence>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleRandom}
          className="focus-ring glass-inset inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-200"
        >
          <Dices size={16} />
          Random sequence
        </button>

        <button
          type="button"
          onClick={handleCopy}
          disabled={!normalized}
          className="focus-ring glass-inset inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:text-violet-200 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
          {copied ? "Copied" : "Copy"}
        </button>

        <button
          type="button"
          onClick={handleClear}
          className="focus-ring glass-inset inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-400 transition-colors hover:text-rose-300"
        >
          <Eraser size={16} />
          Clear sequence
        </button>
      </div>

      {children ? <div>{children}</div> : null}
    </form>
  );
}
