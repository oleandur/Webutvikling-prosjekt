type DateInput = Date | string | number;

export function toIso(v: DateInput): string {
  const d = v instanceof Date ? v : new Date(v);
  return d.toISOString();
}

export function nowIso(): string {
  return new Date().toISOString();
}

export function pgToIso(v: DateInput): string | null {
  if (v === null || v === undefined) return null;
  if (v instanceof Date) return v.toISOString();
  const d = new Date(v);
  return isNaN(d.getTime()) ? null : d.toISOString();
}

export function parseIso(s?: string | null): Date | null {
  if (!s) return null;
  const d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

export function formatDateYMD(d: Date | string): string {
  const date = typeof d === "string" ? new Date(d) : d;
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
