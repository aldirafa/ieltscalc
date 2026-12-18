import { useEffect, useState } from "react";
import { OverallCalculator } from "./components/OverallCalculator";
import { RawScoreCalculator } from "./components/RawScoreCalculator";
import { normalizeBand, normalizeRaw, RAW_TESTS, type RawTest, type Skill, type SkillScores } from "./lib/ielts";

type Tab = "overall" | "raw";

const DEFAULT_SCORES: SkillScores = { listening: 6.5, reading: 6.5, writing: 6, speaking: 6.5 };

type Saved = { tab: Tab; scores: SkillScores; test: RawTest; raw: number };

const STORAGE_KEY = "ieltscalc:v1";

function load(): Saved {
  const fallback: Saved = { tab: "overall", scores: DEFAULT_SCORES, test: "listening", raw: 30 };
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!data) return fallback;
    const scores = { ...DEFAULT_SCORES };
    for (const k of Object.keys(scores) as Skill[]) {
      if (typeof data.scores?.[k] === "number") scores[k] = normalizeBand(data.scores[k]);
    }
    return {
      tab: data.tab === "raw" ? "raw" : "overall",
      scores,
      test: RAW_TESTS.some((t) => t.id === data.test) ? data.test : fallback.test,
      raw: typeof data.raw === "number" ? normalizeRaw(data.raw) : fallback.raw,
    };
  } catch {
    return fallback;
  }
}

const TABS: { id: Tab; label: string; hint: string }[] = [
  { id: "overall", label: "Overall Band", hint: "From your four skill bands" },
  { id: "raw", label: "Listening & Reading", hint: "From correct answers" },
];

export default function App() {
  const [initial] = useState(load);
  const [tab, setTab] = useState<Tab>(initial.tab);
  const [scores, setScores] = useState<SkillScores>(initial.scores);
  const [test, setTest] = useState<RawTest>(initial.test);
  const [raw, setRaw] = useState(initial.raw);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ tab, scores, test, raw } satisfies Saved));
  }, [tab, scores, test, raw]);

  const setSkill = (skill: Skill, band: number) => setScores((s) => ({ ...s, [skill]: band }));
  const currentSkill = RAW_TESTS.find((t) => t.id === test)!.skill;

  return (
    <div className="flex h-full flex-col bg-[radial-gradient(ellipse_at_top,var(--color-indigo-100),transparent_60%)]">
      <header className="flex items-center justify-between gap-6 px-8 pt-7 pb-6">
        <div className="flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-lg font-bold text-white shadow-md shadow-indigo-500/30">
            9
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">IELTS Band Calculator</h1>
            <p className="text-sm text-slate-500">Work out your band scores the way IELTS does</p>
          </div>
        </div>

        <nav role="tablist" className="flex gap-1 rounded-xl bg-white/80 p-1 shadow-sm ring-1 ring-slate-200 backdrop-blur">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={`cursor-pointer rounded-lg px-4 py-2 text-left transition focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:outline-none ${
                  active ? "bg-slate-900 text-white shadow" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <div className="text-sm font-semibold">{t.label}</div>
                <div className={`text-xs ${active ? "text-slate-300" : "text-slate-400"}`}>{t.hint}</div>
              </button>
            );
          })}
        </nav>
      </header>

      <main className="min-h-0 flex-1 overflow-y-auto px-8 pb-8">
        {tab === "overall" ? (
          <OverallCalculator scores={scores} onChange={setSkill} onReset={() => setScores(DEFAULT_SCORES)} />
        ) : (
          <RawScoreCalculator
            test={test}
            raw={raw}
            onTestChange={setTest}
            onRawChange={(r) => setRaw(normalizeRaw(r))}
            onUseBand={(skill, band) => {
              setSkill(skill, band);
              setTab("overall");
            }}
            currentOverallBand={scores[currentSkill]}
          />
        )}
      </main>
    </div>
  );
}
