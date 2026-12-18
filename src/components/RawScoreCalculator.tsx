import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  APPROXIMATE_BELOW,
  RAW_MAX,
  RAW_TESTS,
  bandDescriptor,
  conversionRanges,
  formatBand,
  marksToNextBand,
  normalizeRaw,
  rawToBand,
  type RawTest,
  type Skill,
} from "../lib/ielts";
import { BandRing, Card, Icons, StepButton, toneFor } from "./ui";

type Props = {
  test: RawTest;
  raw: number;
  onTestChange: (test: RawTest) => void;
  onRawChange: (raw: number) => void;
  /** Copies the band into the overall calculator. */
  onUseBand: (skill: Skill, band: number) => void;
  /** The band the overall calculator holds now for this test's skill. */
  currentOverallBand: number;
};

export function RawScoreCalculator({ test, raw, onTestChange, onRawChange, onUseBand, currentOverallBand }: Props) {
  const meta = RAW_TESTS.find((t) => t.id === test)!;
  const band = rawToBand(test, raw);
  const next = marksToNextBand(test, raw);
  const ranges = conversionRanges(test);
  const fill = `${(raw / RAW_MAX) * 100}%`;
  const alreadyUsed = currentOverallBand === band;
  const skillLabel = meta.skill === "listening" ? "Listening" : "Reading";

  // While the field is being edited it may be empty; the last valid score stays in effect until a number is typed.
  const [draft, setDraft] = useState<string | null>(null);

  const activeRowRef = useRef<HTMLTableRowElement>(null);
  useEffect(() => {
    activeRowRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [band, test]);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_300px] gap-6">
      <div className="flex min-w-0 flex-col gap-6">
        <Card className="p-6">
          <h2 className="text-base font-semibold text-slate-900">Test</h2>
          <div role="radiogroup" aria-label="Test" className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
            {RAW_TESTS.map((t) => {
              const Icon = Icons[t.skill];
              const active = t.id === test;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onTestChange(t.id)}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none ${
                    active ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <Icon />
                  {t.short}
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex items-end justify-between">
            <div>
              <label htmlFor="raw-score" className="text-base font-semibold text-slate-900">
                Correct answers
              </label>
              <p className="text-sm text-slate-500">Out of {RAW_MAX} questions</p>
            </div>
            <div className="flex items-center gap-2">
              <StepButton label="One fewer correct answer" onClick={() => onRawChange(raw - 1)} disabled={raw <= 0}>
                <Icons.minus />
              </StepButton>
              <div className="flex items-baseline rounded-xl bg-slate-50 px-3 py-1 ring-1 ring-slate-200 focus-within:ring-2 focus-within:ring-indigo-400">
                <input
                  id="raw-score"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={RAW_MAX}
                  step={1}
                  value={draft ?? raw}
                  onFocus={(e) => e.currentTarget.select()}
                  onChange={(e) => {
                    const text = e.currentTarget.value;
                    if (text.trim() === "") {
                      setDraft("");
                      return;
                    }
                    setDraft(null);
                    onRawChange(normalizeRaw(e.currentTarget.valueAsNumber));
                  }}
                  onBlur={() => setDraft(null)}
                  className="w-14 bg-transparent text-right text-3xl font-bold text-slate-900 tabular-nums outline-none select-text"
                />
                <span className="ml-1 text-lg font-medium text-slate-400">/ {RAW_MAX}</span>
              </div>
              <StepButton label="One more correct answer" onClick={() => onRawChange(raw + 1)} disabled={raw >= RAW_MAX}>
                <Icons.plus />
              </StepButton>
            </div>
          </div>

          <input
            type="range"
            aria-label="Correct answers"
            min={0}
            max={RAW_MAX}
            step={1}
            value={raw}
            onChange={(e) => onRawChange(normalizeRaw(Number(e.currentTarget.value)))}
            className="range mt-6"
            style={{ "--fill": fill, "--accent": toneFor(band).stroke } as CSSProperties}
          />
          <div className="mt-1 flex justify-between px-0.5 text-xs text-slate-400 tabular-nums">
            {[0, 10, 20, 30, 40].map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
        </Card>

        <Card className="relative flex items-center gap-8 overflow-hidden p-6" dark>
          <div className="pointer-events-none absolute -top-24 -left-24 size-64 rounded-full bg-indigo-500/30 blur-3xl" />
          <div className="relative">
            <BandRing band={band} size={160} />
          </div>
          <div className="relative flex min-w-0 flex-1 flex-col gap-3">
            <h2 className="text-sm font-medium tracking-wide text-slate-300 uppercase">{meta.label} band</h2>
            <div className={`text-2xl font-semibold ${toneFor(band).onDark}`}>{bandDescriptor(band)}</div>
            <p className="text-sm text-slate-400">
              {next ? (
                <>
                  <span className="font-semibold text-white">
                    {next.marks} more correct {next.marks === 1 ? "answer" : "answers"}
                  </span>{" "}
                  to reach band {formatBand(next.band)}.
                </>
              ) : (
                "Top band reached. Brilliant!"
              )}
              {band < APPROXIMATE_BELOW && " Bands below 2.5 are approximate."}
            </p>
            <button
              type="button"
              onClick={() => onUseBand(meta.skill, band)}
              disabled={alreadyUsed}
              className="mt-1 inline-flex w-fit cursor-pointer items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-indigo-50 focus-visible:ring-2 focus-visible:ring-indigo-300 focus-visible:outline-none active:scale-[0.98] disabled:cursor-default disabled:bg-white/10 disabled:text-slate-300"
            >
              {alreadyUsed ? (
                <>
                  <Icons.check /> {skillLabel} band in Overall is {formatBand(band)}
                </>
              ) : (
                <>
                  Use as {skillLabel} band in Overall <Icons.arrow />
                </>
              )}
            </button>
          </div>
        </Card>
      </div>

      <Card className="flex h-0 min-h-full flex-col overflow-hidden">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-900">Conversion table</h2>
          <p className="text-sm text-slate-500">{meta.label}</p>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-white text-xs tracking-wide text-slate-400 uppercase">
              <tr>
                <th className="px-5 py-2 text-left font-medium">Correct</th>
                <th className="px-5 py-2 text-right font-medium">Band</th>
              </tr>
            </thead>
            <tbody>
              {ranges.map((r) => {
                const active = r.band === band;
                return (
                  <tr
                    key={r.band}
                    ref={active ? activeRowRef : undefined}
                    onClick={() => onRawChange(r.from)}
                    className={`cursor-pointer transition ${
                      active ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <td className={`px-5 py-1.5 tabular-nums ${active ? "font-semibold" : ""}`}>
                      {r.from === r.to ? r.from : `${r.from}–${r.to}`}
                      {r.band < APPROXIMATE_BELOW && r.band > 0 && <span className="text-slate-400">*</span>}
                    </td>
                    <td className={`px-5 py-1.5 text-right tabular-nums ${active ? "font-bold" : "font-medium"}`}>
                      {formatBand(r.band)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="border-t border-slate-100 px-5 py-2.5 text-xs text-slate-400">
          * Approximate. Click a row to jump to it.
        </p>
      </Card>
    </div>
  );
}
