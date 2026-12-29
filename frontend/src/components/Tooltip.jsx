import { useState, useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HelpCircle } from "lucide-react";

/**
 * Accessible explainer tooltip for scientific metrics.
 */
export default function Tooltip({ label, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        aria-label={label ? `About ${label}` : "More information"}
        aria-describedby={open ? id : undefined}
        className="focus-ring rounded-full p-1 text-slate-400 transition-colors hover:text-cyan-300"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
      >
        <HelpCircle size={14} strokeWidth={2} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.span
            id={id}
            role="tooltip"
            initial={{ opacity: 0, y: 4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="glass-panel absolute bottom-full left-1/2 z-40 mb-2 w-60 -translate-x-1/2 rounded-xl px-3.5 py-2.5 text-left text-xs font-normal leading-relaxed text-slate-200"
          >
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
