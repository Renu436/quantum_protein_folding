import { SEQUENCE_LIMITS } from "../config/apiConfig";

/** Uppercase and strip whitespace/newlines; invalid characters are kept visible so validation can react to them. */
export function normalizeSequenceInput(raw) {
  return String(raw ?? "")
    .toUpperCase()
    .replace(/[\s]+/g, "");
}

/** Backend rules: non-empty, every character is H or P. Client guard also caps length for render sanity. */
export function validateSequence(sequence) {
  if (!sequence) {
    return {
      valid: false,
      level: "idle",
      message: "Enter an HP-model sequence using only H (hydrophobic) and P (polar) residues.",
    };
  }

  const invalidChars = sequence
    .split("")
    .filter((c) => c !== "H" && c !== "P");

  if (invalidChars.length > 0) {
    const unique = [...new Set(invalidChars)].join(" ");
    return {
      valid: false,
      level: "error",
      message: `Invalid characters detected: ${unique}. Only H and P are allowed.`,
    };
  }

  if (sequence.length > SEQUENCE_LIMITS.maxLength) {
    return {
      valid: false,
      level: "error",
      message: `Sequence exceeds ${SEQUENCE_LIMITS.maxLength} residues supported by this dashboard.`,
    };
  }

  return {
    valid: true,
    level: "success",
    message: "Valid HP sequence ready for simulation.",
  };
}

export function generateRandomSequence(minLength = 8, maxLength = 14) {
  const length =
    minLength + Math.floor(Math.random() * (maxLength - minLength + 1));
  let sequence = "";
  for (let i = 0; i < length; i += 1) {
    sequence += Math.random() < 0.5 ? "H" : "P";
  }
  return sequence;
}

export function countResidues(sequence) {
  const seq = String(sequence ?? "").toUpperCase();
  return {
    total: seq.length,
    hydrophobic: (seq.match(/H/g) || []).length,
    polar: (seq.match(/P/g) || []).length,
  };
}
