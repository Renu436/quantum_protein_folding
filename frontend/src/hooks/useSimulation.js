import { useCallback, useEffect, useRef, useState } from "react";
import {
  simulateProtein,
  ApiError,
  usesQaoaBranch,
} from "../services/projectIntegration";

export const STATUS = {
  IDLE: "idle",
  RUNNING: "running",
  SUCCESS: "success",
  ERROR: "error",
};

/**
 * Simulation execution state plus a session history built exclusively from
 * real backend responses (the backend itself keeps no history endpoint).
 */
export function useSimulation() {
  const [status, setStatus] = useState(STATUS.IDLE);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const abortRef = useRef(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
    };
  }, []);

  const run = useCallback(async (sequence) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus(STATUS.RUNNING);
    setError(null);
    setData(null);

    const startedAt = Date.now();

    try {
      const result = await simulateProtein(sequence, controller.signal);
      if (controller.signal.aborted || !mountedRef.current) return;

      setData(result);
      setStatus(STATUS.SUCCESS);
      setHistory((previous) =>
        [
          {
            id: `${startedAt}-${sequence}`,
            runAt: new Date().toISOString(),
            sequence,
            qaoaBranch: usesQaoaBranch(sequence),
            energy_classical: result.energy_classical,
            energy_quantum: result.energy_quantum,
            time_classical: result.time_classical,
            time_quantum: result.time_quantum,
          },
          ...previous,
        ].slice(0, 12),
      );
    } catch (err) {
      if (controller.signal.aborted || !mountedRef.current) return;
      const message =
        err instanceof ApiError
          ? err.message
          : "Unexpected error while running the simulation.";
      setError(message);
      setStatus(STATUS.ERROR);
    }
  }, []);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setData(null);
    setError(null);
    setStatus(STATUS.IDLE);
  }, []);

  const clearHistory = useCallback(() => setHistory([]), []);

  return {
    status,
    data,
    error,
    history,
    run,
    reset,
    clearHistory,
    isRunning: status === STATUS.RUNNING,
  };
}
