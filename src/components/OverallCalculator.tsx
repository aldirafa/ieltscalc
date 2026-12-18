import type { CSSProperties } from "react";
import {
  BAND_MAX,
  BAND_MIN,
  BAND_STEP,
  SKILLS,
  bandDescriptor,
  formatBand,
  normalizeBand,
  overallBand,
  type Skill,
  type SkillScores,
} from "../lib/ielts";
import { BandPill, BandRing, Card, Icons, StepButton, toneFor } from "./ui";

type Props = {
  scores: SkillScores;
  onChange: (skill: Skill, band: number) => void;
  onReset: () => void;
};

export function OverallCalculator({ scores, onChange, onReset }: Props) {
  const { average, band } = overallBand(scores);
  const roundedNote =
    average === band ? "No rounding needed" : `Rounded ${band > average ? "up" : "down"} to nearest 0.5`;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_340px] gap-6">
      <Card className="flex flex-col p-2">
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Your skill bands</h2>
            <p className="text-sm text-slate-500">Each from 0 to 9, in steps of 0.5</p>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none"
          >
            <Icons.reset />
            Reset
          </button>
        </div>
        <div className="divide-y divide-slate-100">
          {SKILLS.map((s) => (
            <SkillRow key={s.id} skill={s.id} label={s.label} value={scores[s.id]} onChange={onChange} />
          ))}
        </div>
        <div className="m-3 mt-auto rounded-xl bg-slate-50 p-4 text-sm text-slate-500 ring-1 ring-slate-100">
          <span className="font-semibold text-slate-700">How rounding works: </span>
          the four bands are averaged, then rounded to the nearest half band. An average ending in .25 rounds up
          to .5, and one ending in .75 rounds up to the next whole band (6.25 → 6.5, 6.75 → 7.0, 6.125 → 6.0).
        </div>
      </Card>

      <Card className="relative overflow-hidden p-6" dark>
        <div className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-indigo-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 size-56 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="relative flex h-full flex-col items-center">
          <h2 className="self-start text-sm font-medium tracking-wide text-slate-300 uppercase">Overall band score</h2>
          <div className="my-6">
            <BandRing band={band} />
          </div>
          <div className={`text-lg font-semibold ${toneFor(band).onDark}`}>{bandDescriptor(band)}</div>

          <dl className="mt-auto w-full space-y-2 rounded-xl bg-white/5 p-4 text-sm ring-1 ring-white/10">
            <div className="flex justify-between">
              <dt className="text-slate-400">Sum of bands</dt>
              <dd className="font-medium tabular-nums">
                {formatBand(SKILLS.reduce((sum, s) => sum + scores[s.id], 0))}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-400">Average (÷ 4)</dt>
              <dd className="font-medium tabular-nums">{average.toFixed(3).replace(/\.?0+$/, "")}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-white/10 pt-2">
              <dt className="text-slate-400">{roundedNote}</dt>
              <dd className="font-semibold tabular-nums">{formatBand(band)}</dd>
            </div>
          </dl>
        </div>
      </Card>
    </div>
  );
}

function SkillRow({
  skill,
  label,
  value,
  onChange,
}: {
  skill: Skill;
  label: string;
  value: number;
  onChange: (skill: Skill, band: number) => void;
}) {
  const Icon = Icons[skill];
  const set = (v: number) => onChange(skill, normalizeBand(v));
  const fill = `${(value / BAND_MAX) * 100}%`;

  return (
    <div className="flex items-center gap-4 px-5 py-4">
      <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon />
      </div>
      <label htmlFor={`band-${skill}`} className="w-24 shrink-0 font-medium text-slate-800">
        {label}
      </label>
      <StepButton label={`Decrease ${label}`} onClick={() => set(value - BAND_STEP)} disabled={value <= BAND_MIN}>
        <Icons.minus />
      </StepButton>
      <input
        id={`band-${skill}`}
        type="range"
        min={BAND_MIN}
        max={BAND_MAX}
        step={BAND_STEP}
        value={value}
        onChange={(e) => set(Number(e.currentTarget.value))}
        className="range"
        style={{ "--fill": fill, "--accent": toneFor(value).stroke } as CSSProperties}
      />
      <StepButton label={`Increase ${label}`} onClick={() => set(value + BAND_STEP)} disabled={value >= BAND_MAX}>
        <Icons.plus />
      </StepButton>
      <BandPill band={value} />
    </div>
  );
}
