/**
 * Central API configuration.
 *
 * The backend contract (verified against main.py of the FastAPI service):
 *   POST {API_BASE_URL}/simulate
 *   request:  { "sequence": "HP sequence of H/P characters" }
 *   response: { positions, animation, sequence, energy_classical,
 *               energy_quantum, energy_curve, time_classical, time_quantum }
 *   invalid input: HTTP 200 with body { "error": "Invalid sequence" }
 */

const RAW_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export const API_BASE_URL = RAW_BASE_URL.replace(/\/+$/, "");

export const API_ENDPOINTS = {
  simulate: "/simulate",
};

export const REQUEST_TIMEOUT_MS = 120000;

export const SEQUENCE_LIMITS = {
  maxLength: 64,
};
