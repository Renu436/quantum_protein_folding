import {
  API_BASE_URL,
  API_ENDPOINTS,
  REQUEST_TIMEOUT_MS,
} from "../config/apiConfig";

/**
 * Integration layer for the existing Quantum Protein Folding backend.
 *
 * Discovered contract (verified against main.py and a live uvicorn instance):
 *   POST {API_BASE_URL}/simulate
 *   request:  { "sequence": "<H/P sequence>" }
 *   response: { positions, animation, sequence, energy_classical,
 *               energy_quantum, energy_curve, time_classical, time_quantum }
 *   rejected input: HTTP 200 with { "error": "Invalid sequence" }
 *
 * The endpoint accepts the sequence only. Solver parameters are fixed
 * server-side, so the UI exposes them as read-only information, never as
 * controls that would silently do nothing.
 */

export const BACKEND_CAPABILITIES = {
  endpoint: `${API_BASE_URL}${API_ENDPOINTS.simulate}`,
  requestBodyFields: ["sequence"],
  responseFields: [
    "positions",
    "animation",
    "sequence",
    "energy_classical",
    "energy_quantum",
    "energy_curve",
    "time_classical",
    "time_quantum",
  ],
  sequenceAlphabet: ["H", "P"],
  classicalSolver: {
    name: "Simulated annealing",
    iterations: 300,
    initialTemperature: 8,
    coolingFactor: 0.995,
    source: "classical/simulated_annealing.py defaults",
  },
  quantumSolver: {
    name: "QAOA (Qiskit)",
    reps: 1,
    optimizer: "COBYLA",
    optimizerMaxIterations: 15,
    pipeline: ["QUBO", "Ising (h, J)", "SparsePauliOp Hamiltonian", "QAOA"],
    qaoaResidueLimit: 18,
    fallback:
      "Sequences longer than 18 residues take a backend fast path that returns a classical-surrogate quantum value.",
    source: "main.py / quantum/qaoa_advanced.py",
  },
};

/** True when the backend runs the QAOA branch for this sequence length. */
export function usesQaoaBranch(sequence) {
  return String(sequence ?? "").length <= BACKEND_CAPABILITIES.quantumSolver.qaoaResidueLimit;
}

export class ApiError extends Error {
  constructor(message, details = {}) {
    super(message);
    this.name = "ApiError";
    this.kind = details.kind || "error";
    this.status = details.status ?? null;
  }
}

function toPointList(entry) {
  if (!Array.isArray(entry)) return null;
  const points = [];
  for (const raw of entry) {
    if (
      Array.isArray(raw) &&
      raw.length >= 3 &&
      raw.slice(0, 3).every((n) => Number.isFinite(Number(n)))
    ) {
      points.push([Number(raw[0]), Number(raw[1]), Number(raw[2])]);
    }
  }
  return points;
}

function toNumberList(entry) {
  if (!Array.isArray(entry)) return null;
  const values = entry.map((v) => Number(v));
  if (values.some((v) => !Number.isFinite(v))) return null;
  return values;
}

/**
 * Normalizes the backend payload for the UI. Optional data that the backend
 * did not return is surfaced as null flags so components render honest
 * empty states instead of fabricated values.
 */
export function normalizeSimulationResponse(payload) {
  if (!payload || typeof payload !== "object") {
    throw new ApiError("The backend returned a malformed response.", {
      kind: "malformed",
    });
  }

  if (payload.error) {
    throw new ApiError(
      String(payload.error) === "Invalid sequence"
        ? "The backend rejected this sequence. Use only H and P residues."
        : `Simulation failed: ${String(payload.error)}`,
      { kind: "rejected", status: 200 },
    );
  }

  const energyClassical = Number(payload.energy_classical);
  const energyQuantum = Number(payload.energy_quantum);

  if (!Number.isFinite(energyClassical) || !Number.isFinite(energyQuantum)) {
    throw new ApiError(
      "The backend response is missing energy results (energy_classical / energy_quantum).",
      { kind: "malformed" },
    );
  }

  const positions = toPointList(payload.positions);
  const animationFrames = Array.isArray(payload.animation)
    ? payload.animation.map((frame) => toPointList(frame)).filter(Boolean)
    : [];
  const energyCurve = toNumberList(payload.energy_curve);
  const sequence =
    typeof payload.sequence === "string" ? payload.sequence.toUpperCase() : "";

  return {
    sequence: sequence || null,
    positions: positions && positions.length > 0 ? positions : null,
    animation: animationFrames.length > 0 ? animationFrames : null,
    energyCurve,
    energy_classical: energyClassical,
    energy_quantum: energyQuantum,
    time_classical: Number.isFinite(Number(payload.time_classical))
      ? Number(payload.time_classical)
      : null,
    time_quantum: Number.isFinite(Number(payload.time_quantum))
      ? Number(payload.time_quantum)
      : null,
    qaoaBranch: usesQaoaBranch(sequence || ""),
    hasStructure: Boolean(positions && positions.length >= 2),
    hasCurve: Boolean(energyCurve && energyCurve.length >= 2),
  };
}

/** POST /simulate — async fetch against the existing FastAPI backend. */
export async function simulateProtein(sequence, externalSignal) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const onExternalAbort = () => controller.abort();
  externalSignal?.addEventListener("abort", onExternalAbort);

  try {
    let response;
    try {
      response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.simulate}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sequence }),
        signal: controller.signal,
      });
    } catch (err) {
      if (err?.name === "AbortError") {
        throw new ApiError("The simulation request timed out or was cancelled.", {
          kind: "timeout",
        });
      }
      throw new ApiError(
        `Could not reach the backend at ${API_BASE_URL}. Is uvicorn running?`,
        { kind: "network" },
      );
    }

    if (!response.ok) {
      throw new ApiError(
        `Backend error (HTTP ${response.status}). Check the server logs.`,
        { kind: "http", status: response.status },
      );
    }

    let payload;
    try {
      payload = await response.json();
    } catch {
      throw new ApiError("The backend returned a non-JSON response.", {
        kind: "malformed",
      });
    }

    return normalizeSimulationResponse(payload);
  } finally {
    clearTimeout(timeoutId);
    externalSignal?.removeEventListener("abort", onExternalAbort);
  }
}
