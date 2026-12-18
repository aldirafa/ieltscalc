import { describe, expect, it } from "vitest";
import {
  RAW_MAX,
  RAW_TESTS,
  bandDescriptor,
  bandTone,
  conversionRanges,
  formatBand,
  marksToNextBand,
  normalizeBand,
  normalizeRaw,
  overallBand,
  rawToBand,
  type RawTest,
  type SkillScores,
} from "./ielts";

const scores = (listening: number, reading: number, writing: number, speaking: number): SkillScores => ({
  listening,
  reading,
  writing,
  speaking,
});

describe("normalizeBand", () => {
  it.each([
    [6.5, 6.5],
    [6.2, 6],
    [6.3, 6.5],
    [6.75, 7],
    [-1, 0],
    [12, 9],
    [Number.NaN, 0],
    [Number.POSITIVE_INFINITY, 0],
  ])("%s -> %s", (input, expected) => {
    expect(normalizeBand(input)).toBe(expected);
  });
});

describe("normalizeRaw", () => {
  it.each([
    [25, 25],
    [25.4, 25],
    [25.6, 26],
    [-3, 0],
    [41, 40],
    [Number.NaN, 0],
  ])("%s -> %s", (input, expected) => {
    expect(normalizeRaw(input)).toBe(expected);
  });
});

describe("overallBand", () => {
  it.each([
    // [L, R, W, S, average, band]
    [6.5, 6.5, 5, 7, 6.25, 6.5], // .25 rounds up to .5
    [6.5, 6.5, 6.5, 7.5, 6.75, 7], // .75 rounds up to the next whole band
    [4, 3.5, 4, 4, 3.875, 4],
    [6, 6, 6, 6.5, 6.125, 6], // .125 rounds down
    [6.5, 6.5, 6, 6.5, 6.375, 6.5], // .375 rounds up
    [7, 7, 7, 7.5, 7.125, 7],
    [9, 9, 9, 9, 9, 9],
    [0, 0, 0, 0, 0, 0],
  ])("%s/%s/%s/%s -> avg %s, band %s", (l, r, w, s, average, band) => {
    expect(overallBand(scores(l, r, w, s))).toEqual({ average, band });
  });

  it("always yields a half band between 0 and 9 for every combination", () => {
    const halves = Array.from({ length: 19 }, (_, i) => i / 2);
    for (const l of halves)
      for (const r of halves)
        for (const w of [0, 4.5, 9])
          for (const s of [0, 5, 8.5]) {
            const { average, band } = overallBand(scores(l, r, w, s));
            expect(band * 2).toBe(Math.round(band * 2));
            expect(Math.abs(band - average)).toBeLessThanOrEqual(0.25);
            expect(band).toBeGreaterThanOrEqual(0);
            expect(band).toBeLessThanOrEqual(9);
          }
  });
});

describe("rawToBand", () => {
  // Spot checks against the published band boundaries.
  const cases: Record<RawTest, [number, number][]> = {
    listening: [
      [40, 9], [39, 9], [38, 8.5], [37, 8.5], [35, 8], [34, 7.5], [32, 7.5], [31, 7], [30, 7],
      [29, 6.5], [26, 6.5], [25, 6], [23, 6], [22, 5.5], [18, 5.5], [17, 5], [16, 5],
      [15, 4.5], [13, 4.5], [12, 4], [10, 4], [0, 0],
    ],
    academic: [
      [40, 9], [39, 9], [38, 8.5], [37, 8.5], [36, 8], [35, 8], [34, 7.5], [33, 7.5], [32, 7], [30, 7],
      [29, 6.5], [27, 6.5], [26, 6], [23, 6], [22, 5.5], [19, 5.5], [18, 5], [15, 5],
      [14, 4.5], [13, 4.5], [12, 4], [10, 4], [0, 0],
    ],
    general: [
      [40, 9], [39, 8.5], [38, 8], [37, 8], [36, 7.5], [35, 7], [34, 7], [33, 6.5], [32, 6.5],
      [31, 6], [30, 6], [29, 5.5], [27, 5.5], [26, 5], [23, 5], [22, 4.5], [19, 4.5],
      [18, 4], [15, 4], [0, 0],
    ],
  };

  for (const test of RAW_TESTS) {
    it.each(cases[test.id])(`${test.id}: %s correct -> band %s`, (raw, band) => {
      expect(rawToBand(test.id, raw)).toBe(band);
    });
  }

  it("clamps and rounds out-of-range input", () => {
    expect(rawToBand("listening", 55)).toBe(9);
    expect(rawToBand("listening", -5)).toBe(0);
    expect(rawToBand("academic", 29.6)).toBe(7);
  });

  it.each(RAW_TESTS.map((t) => t.id))("%s: band never drops as the raw score rises", (test) => {
    let previous = -1;
    for (let raw = 0; raw <= RAW_MAX; raw++) {
      const band = rawToBand(test, raw);
      expect(band).toBeGreaterThanOrEqual(previous);
      previous = band;
    }
  });
});

describe("conversionRanges", () => {
  it.each(RAW_TESTS.map((t) => t.id))("%s: ranges cover 0 to 40 with no gaps or overlaps", (test) => {
    const ranges = conversionRanges(test);
    expect(ranges[0].to).toBe(RAW_MAX);
    expect(ranges[ranges.length - 1].from).toBe(0);
    for (let i = 0; i < ranges.length; i++) {
      expect(ranges[i].from).toBeLessThanOrEqual(ranges[i].to);
      if (i > 0) expect(ranges[i].to).toBe(ranges[i - 1].from - 1);
    }
  });

  it.each(RAW_TESTS.map((t) => t.id))("%s: every raw score in a range maps to that range's band", (test) => {
    for (const range of conversionRanges(test)) {
      for (let raw = range.from; raw <= range.to; raw++) {
        expect(rawToBand(test, raw)).toBe(range.band);
      }
    }
  });

  it.each(RAW_TESTS.map((t) => t.id))("%s: includes every half band from 1 to 9", (test) => {
    const bands = conversionRanges(test).map((r) => r.band);
    for (let band = 1; band <= 9; band += 0.5) expect(bands).toContain(band);
  });
});

describe("marksToNextBand", () => {
  it("counts the marks to the next band boundary", () => {
    expect(marksToNextBand("listening", 29)).toEqual({ band: 7, marks: 1 });
    expect(marksToNextBand("listening", 26)).toEqual({ band: 7, marks: 4 });
    expect(marksToNextBand("general", 38)).toEqual({ band: 8.5, marks: 1 });
    expect(marksToNextBand("academic", 0)).toEqual({ band: 1, marks: 1 });
  });

  it("returns null at the top band", () => {
    expect(marksToNextBand("listening", 39)).toBeNull();
    expect(marksToNextBand("academic", 40)).toBeNull();
    expect(marksToNextBand("general", 40)).toBeNull();
  });

  it.each(RAW_TESTS.map((t) => t.id))("%s: adding the marks reaches exactly the next band", (test) => {
    for (let raw = 0; raw <= RAW_MAX; raw++) {
      const next = marksToNextBand(test, raw);
      if (!next) continue;
      expect(rawToBand(test, raw + next.marks)).toBe(next.band);
      expect(rawToBand(test, raw + next.marks - 1)).toBe(rawToBand(test, raw));
    }
  });
});

describe("bandDescriptor", () => {
  it.each([
    [9, "Expert user"],
    [8.5, "Very good user"],
    [7, "Good user"],
    [6.5, "Competent user"],
    [5, "Modest user"],
    [4.5, "Limited user"],
    [3, "Extremely limited user"],
    [2, "Intermittent user"],
    [1.5, "Non-user"],
    [0, "Did not attempt the test"],
  ])("%s -> %s", (band, label) => {
    expect(bandDescriptor(band)).toBe(label);
  });
});

describe("formatting helpers", () => {
  it("formats bands with one decimal", () => {
    expect(formatBand(7)).toBe("7.0");
    expect(formatBand(6.5)).toBe("6.5");
  });

  it("picks a tone per band range", () => {
    expect(bandTone(8)).toBe("emerald");
    expect(bandTone(7.5)).toBe("teal");
    expect(bandTone(6)).toBe("sky");
    expect(bandTone(5.5)).toBe("amber");
    expect(bandTone(4.5)).toBe("rose");
  });
});
