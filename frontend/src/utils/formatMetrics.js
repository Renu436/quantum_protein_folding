/**
 * Formatting and derivation helpers. Every derived value traces back to the
 * /simulate response; nothing here invents optimization data.
 */

export function formatEnergy(value, digits = 4) {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  return Number(value).toFixed(digits);
}

export function formatSeconds(value, digits = 4) {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  return `${Number(value).toFixed(digits)} s`;
}

export function formatCount(value) {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  return String(Math.round(value));
}

/**
 * Metrics derived from a normalized backend response.
 *   initial_energy  — first value of the annealing curve (curve[0])
 *   best_curve_energy — lowest energy observed along the annealing curve
 *   iterations      — number of annealing iterations the backend executed
 */
export function deriveMetrics(data) {
  const curve = Array.isArray(data?.energyCurve) ? data.energyCurve : [];
  const classical = data?.energy_classical ?? null;
  const quantum = data?.energy_quantum ?? null;

  const timeClassical = data?.time_classical ?? null;
  const timeQuantum = data?.time_quantum ?? null;

  return {
    energy_classical: classical,
    energy_quantum: quantum,
    energy_difference:
      classical !== null && quantum !== null ? quantum - classical : null,
    initial_energy: curve.length > 0 ? curve[0] : null,
    best_curve_energy:
      curve.length > 0 ? Math.min(...curve.map((v) => Number(v))) : null,
    iterations: curve.length > 0 ? curve.length : null,
    time_classical: timeClassical,
    time_quantum: timeQuantum,
    total_execution_time:
      timeClassical !== null && timeQuantum !== null
        ? timeClassical + timeQuantum
        : null,
    lattice_residues: Array.isArray(data?.positions) ? data.positions.length : 0,
    qaoa_branch: Boolean(data?.qaoaBranch),
  };
}

export function metricsSummarySentence(metrics) {
  if (!metrics) return null;
  const quantumLower =
    metrics.energy_difference !== null && metrics.energy_difference < 0;
  if (metrics.energy_difference === null) return null;
  return quantumLower
    ? "The QAOA pipeline reached a lower HP energy than the annealing baseline for this run."
    : "The annealing baseline matched or beat the quantum pipeline energy for this run.";
}
