import crypto from "crypto";

const copFormatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatCop(amountCop: number): string {
  return copFormatter.format(Math.round(amountCop));
}

export function normalizeColombianPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("57") && digits.length === 12) {
    return `+${digits}`;
  }
  if (digits.length === 10 && digits.startsWith("3")) {
    return `+57${digits}`;
  }
  return phone.trim();
}

export function hashForAudit(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex").slice(0, 32);
}

export function generateOrderNumber(): string {
  const year = new Date().getFullYear();
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `AB-${year}-${suffix}`;
}

export function parseBadgesCsv(badges: string): string[] {
  return badges
    .split(",")
    .map((b) => b.trim())
    .filter(Boolean);
}

/**
 * Sinónimos colombianos para el buscador de catálogo.
 */
export const COLOMBIAN_JEWELRY_SYNONYMS: Record<string, string[]> = {
  topos: ["aretes", "topo"],
  candongas: ["argollas", "aretes", "huggies"],
  manilla: ["pulsera", "esclava"],
  manillas: ["pulsera", "pulseras"],
  gargantilla: ["collar", "cadena"],
  argolla: ["anillo", "aretes", "argollas"],
  medalla: ["dije", "medallón"],
  chapa: ["dije"],
  brazalete: ["esclava", "pulsera"],
};

export function expandSearchTerms(query: string): string[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  const terms = new Set<string>([normalized]);
  for (const word of normalized.split(/\s+/)) {
    if (word.length >= 3) terms.add(word);
    const synonyms = COLOMBIAN_JEWELRY_SYNONYMS[word];
    if (synonyms) {
      for (const s of synonyms) terms.add(s);
    }
  }
  return Array.from(terms);
}
