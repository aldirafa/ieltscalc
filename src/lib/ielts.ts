export type Skill = "listening" | "reading" | "writing" | "speaking";

export type SkillScores = Record<Skill, number>;

export type RawTest = "listening" | "academic" | "general";

export const SKILLS: { id: Skill; label: string }[] = [
  { id: "listening", label: "Listening" },
  { id: "reading", label: "Reading" },
  { id: "writing", label: "Writing" },
  { id: "speaking", label: "Speaking" },
];

export const BAND_MIN = 0;
export const BAND_MAX = 9;
export const BAND_STEP = 0.5;
export const RAW_MAX = 40;

/** Clamp a band to 0–9 and snap it to the nearest 0.5. */
export function normalizeBand(value: number): number {
  if (!Number.isFinite(value)) return BAND_MIN;
  const clamped = Math.min(BAND_MAX, Math.max(BAND_MIN, value));
  return Math.round(clamped / BAND_STEP) * BAND_STEP;
}

/** Clamp a raw score to a whole number from 0 to 40. */
export function normalizeRaw(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(RAW_MAX, Math.max(0, Math.round(value)));
}

/**
 * The overall band is the mean of the four skill bands, rounded to the nearest 0.5.
 * An average ending in .25 rounds up to .5, and one ending in .75 rounds up to
 * the next whole band. The mean of four half-bands is always a multiple of
 * 0.125, so the arithmetic below is exact in floating point.
 */
export function overallBand(scores: SkillScores): { average: number; band: number } {
  const values = SKILLS.map((s) => scores[s.id]);
  const average = values.reduce((sum, v) => sum + v, 0) / values.length;
  const band = Math.floor(average * 2 + 0.5) / 2;
  return { average, band };
}

/** Each row: the lowest raw score that earns the band. Ordered from highest band down. */
type ConversionRow = { minRaw: number; band: number };

/*
 * Standard published conversion tables (Cambridge / British Council / IDP).
 * Raw scores at the very bottom are not published officially, so the rows
 * below band 2.5 are approximations, marked in the UI.
 */
const TABLES: Record<RawTest, ConversionRow[]> = {
  listening: [
    { minRaw: 39, band: 9 },
    { minRaw: 37, band: 8.5 },
    { minRaw: 35, band: 8 },
    { minRaw: 32, band: 7.5 },
    { minRaw: 30, band: 7 },
    { minRaw: 26, band: 6.5 },
    { minRaw: 23, band: 6 },
    { minRaw: 18, band: 5.5 },
    { minRaw: 16, band: 5 },
    { minRaw: 13, band: 4.5 },
    { minRaw: 10, band: 4 },
    { minRaw: 8, band: 3.5 },
    { minRaw: 6, band: 3 },
    { minRaw: 4, band: 2.5 },
    { minRaw: 3, band: 2 },
    { minRaw: 2, band: 1.5 },
    { minRaw: 1, band: 1 },
    { minRaw: 0, band: 0 },
  ],
  academic: [
    { minRaw: 39, band: 9 },
    { minRaw: 37, band: 8.5 },
    { minRaw: 35, band: 8 },
    { minRaw: 33, band: 7.5 },
    { minRaw: 30, band: 7 },
    { minRaw: 27, band: 6.5 },
    { minRaw: 23, band: 6 },
    { minRaw: 19, band: 5.5 },
    { minRaw: 15, band: 5 },
    { minRaw: 13, band: 4.5 },
    { minRaw: 10, band: 4 },
    { minRaw: 8, band: 3.5 },
    { minRaw: 6, band: 3 },
    { minRaw: 4, band: 2.5 },
    { minRaw: 3, band: 2 },
    { minRaw: 2, band: 1.5 },
    { minRaw: 1, band: 1 },
    { minRaw: 0, band: 0 },
  ],
  general: [
    { minRaw: 40, band: 9 },
    { minRaw: 39, band: 8.5 },
    { minRaw: 37, band: 8 },
    { minRaw: 36, band: 7.5 },
    { minRaw: 34, band: 7 },
    { minRaw: 32, band: 6.5 },
    { minRaw: 30, band: 6 },
    { minRaw: 27, band: 5.5 },
    { minRaw: 23, band: 5 },
    { minRaw: 19, band: 4.5 },
    { minRaw: 15, band: 4 },
    { minRaw: 12, band: 3.5 },
    { minRaw: 9, band: 3 },
    { minRaw: 6, band: 2.5 },
    { minRaw: 4, band: 2 },
    { minRaw: 2, band: 1.5 },
    { minRaw: 1, band: 1 },
    { minRaw: 0, band: 0 },
  ],
};

/** Bands below this come from approximate rows. */
export const APPROXIMATE_BELOW = 2.5;

export const RAW_TESTS: { id: RawTest; label: string; short: string; skill: Skill }[] = [
  { id: "listening", label: "Listening", short: "Listening", skill: "listening" },
  { id: "academic", label: "Reading (Academic)", short: "Academic Reading", skill: "reading" },
  { id: "general", label: "Reading (General Training)", short: "GT Reading", skill: "reading" },
];

export function rawToBand(test: RawTest, raw: number): number {
  const score = normalizeRaw(raw);
  const row = TABLES[test].find((r) => score >= r.minRaw);
  return row ? row.band : 0;
}

/** The conversion table as display rows: band with its inclusive raw-score range. */
export function conversionRanges(test: RawTest): { band: number; from: number; to: number }[] {
  const rows = TABLES[test];
  return rows.map((row, i) => ({
    band: row.band,
    from: row.minRaw,
    to: i === 0 ? RAW_MAX : rows[i - 1].minRaw - 1,
  }));
}

/** Raw marks still needed to reach the next band, or null at band 9. */
export function marksToNextBand(test: RawTest, raw: number): { band: number; marks: number } | null {
  const score = normalizeRaw(raw);
  const rows = TABLES[test];
  const idx = rows.findIndex((r) => score >= r.minRaw);
  if (idx <= 0) return null;
  const next = rows[idx - 1];
  return { band: next.band, marks: next.minRaw - score };
}

const DESCRIPTORS: { min: number; label: string }[] = [
  { min: 9, label: "Expert user" },
  { min: 8, label: "Very good user" },
  { min: 7, label: "Good user" },
  { min: 6, label: "Competent user" },
  { min: 5, label: "Modest user" },
  { min: 4, label: "Limited user" },
  { min: 3, label: "Extremely limited user" },
  { min: 2, label: "Intermittent user" },
  { min: 1, label: "Non-user" },
  { min: 0, label: "Did not attempt the test" },
];

/** The official band descriptor for the whole band at or below the score. */
export function bandDescriptor(band: number): string {
  return DESCRIPTORS.find((d) => band >= d.min)?.label ?? DESCRIPTORS[DESCRIPTORS.length - 1].label;
}

export function formatBand(band: number): string {
  return band.toFixed(1);
}

/** A colour tone per band range, used for badges and the result ring. */
export function bandTone(band: number): "emerald" | "teal" | "sky" | "amber" | "rose" {
  if (band >= 8) return "emerald";
  if (band >= 7) return "teal";
  if (band >= 6) return "sky";
  if (band >= 5) return "amber";
  return "rose";
}
