import { deriveMetrics } from "./formatMetrics";

/**
 * Exports the raw backend response plus client-side derived metrics.
 * No fields are invented: everything traces back to the /simulate payload.
 */

function triggerDownload(filename, blob) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadResultsJson(data) {
  if (!data) return;

  const payload = {
    exported_at: new Date().toISOString(),
    source: "POST /simulate",
    sequence: data.sequence ?? null,
    metrics: deriveMetrics(data),
    raw_response: data,
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const safeSeq = (data.sequence || "sequence").replace(/[^HP]/gi, "") || "sequence";
  triggerDownload(`quantum-folding-${safeSeq}.json`, blob);
}

export async function copySequenceToClipboard(sequence) {
  try {
    await navigator.clipboard.writeText(sequence);
    return true;
  } catch {
    return false;
  }
}
