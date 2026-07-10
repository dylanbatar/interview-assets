import { useMemo, useState } from "react";
import type { CategoryId } from "./types";
import { categories } from "./data/categories";
import { questions } from "./data/questions";
import { QuestionCard } from "./components/QuestionCard";

type Filter = CategoryId | "all";

/** Ids that are referenced as a follow-up of some other question. */
const followUpIds = new Set(
  questions.flatMap((q) => q.followUps ?? [])
);

/** Questions rendered at the top level (their follow-ups are nested). */
const topLevelQuestions = questions.filter((q) => !followUpIds.has(q.id));

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function App() {
  const [filter, setFilter] = useState<Filter>("all");
  const [showAnswers, setShowAnswers] = useState(false);
  const [search, setSearch] = useState("");

  const countByCategory = useMemo(() => {
    const counts: Record<string, number> = { all: topLevelQuestions.length };
    for (const cat of categories) {
      counts[cat.id] = topLevelQuestions.filter((q) =>
        q.categories.includes(cat.id)
      ).length;
    }
    return counts;
  }, []);

  const visibleQuestions = useMemo(() => {
    const term = normalize(search.trim());
    return topLevelQuestions.filter((q) => {
      const matchesCategory =
        filter === "all" || q.categories.includes(filter);
      if (!matchesCategory) return false;
      if (!term) return true;
      // Match the question text or any of its follow-up texts.
      const haystacks = [q.text, ...(q.followUps ?? []).map((id) => {
        const fu = questions.find((x) => x.id === id);
        return fu?.text ?? "";
      })];
      return haystacks.some((h) => normalize(h).includes(term));
    });
  }, [filter, search]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16">
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Guía de estudio · Entrevistas
          </div>
          <h1 className="bg-gradient-to-b from-white to-slate-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
            Interview Visor
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-slate-400">
            Tus preguntas de entrevista agrupadas y a la mano. Filtra por
            categoría, busca al instante y repasa sin abrir el cuaderno.
          </p>
        </header>

        {/* Controls */}
        <div className="sticky top-4 z-10 mb-8 space-y-4 rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-xl shadow-black/30 backdrop-blur-md">
          {/* Search + answer toggle */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <svg
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar una pregunta…"
                className="w-full rounded-xl border border-white/10 bg-slate-950/60 py-2.5 pl-10 pr-9 text-sm text-slate-100 outline-none transition-colors placeholder:text-slate-500 focus:border-indigo-400/50 focus:ring-2 focus:ring-indigo-500/20"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition-colors hover:text-slate-300"
                  aria-label="Limpiar búsqueda"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            <button
              onClick={() => setShowAnswers((v) => !v)}
              className={
                "flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors " +
                (showAnswers
                  ? "border-indigo-400/40 bg-indigo-500/15 text-indigo-200"
                  : "border-white/10 bg-slate-950/60 text-slate-300 hover:border-white/20 hover:text-white")
              }
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {showAnswers ? (
                  <>
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </>
                ) : (
                  <>
                    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                    <path d="m2 2 20 20" />
                  </>
                )}
              </svg>
              {showAnswers ? "Ocultando respuestas" : "Ver respuestas"}
            </button>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            <FilterChip
              label="Todas"
              active={filter === "all"}
              count={countByCategory.all}
              onClick={() => setFilter("all")}
            />
            {categories.map((cat) => (
              <FilterChip
                key={cat.id}
                label={cat.label}
                color={cat.color}
                active={filter === cat.id}
                count={countByCategory[cat.id]}
                onClick={() => setFilter(cat.id)}
              />
            ))}
          </div>
        </div>

        {/* Result meta */}
        <div className="mb-4 flex items-center justify-between px-1 text-xs text-slate-500">
          <span>
            {visibleQuestions.length}{" "}
            {visibleQuestions.length === 1 ? "pregunta" : "preguntas"}
          </span>
          {!showAnswers && <span>Mostrando solo preguntas</span>}
        </div>

        {/* Question list */}
        {visibleQuestions.length > 0 ? (
          <div className="space-y-4">
            {visibleQuestions.map((q, i) => (
              <QuestionCard
                key={q.id}
                question={q}
                index={i + 1}
                showAnswers={showAnswers}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/40 py-16 text-center">
            <p className="text-sm text-slate-400">
              No hay preguntas que coincidan con tu búsqueda.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setFilter("all");
              }}
              className="mt-3 text-sm font-medium text-indigo-400 hover:text-indigo-300"
            >
              Limpiar filtros
            </button>
          </div>
        )}

        <footer className="mt-16 text-center text-xs text-slate-600">
          Interview Visor · guía de estudio personal
        </footer>
      </div>
    </div>
  );
}

interface FilterChipProps {
  label: string;
  count?: number;
  color?: string;
  active: boolean;
  onClick: () => void;
}

function FilterChip({ label, count, color, active, onClick }: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      className={
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-medium transition-all " +
        (active
          ? "border-transparent bg-white text-slate-900 shadow-sm"
          : "border-white/10 bg-white/5 text-slate-300 hover:border-white/20 hover:text-white")
      }
    >
      {color && (
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: color }}
        />
      )}
      {label}
      {typeof count === "number" && (
        <span
          className={
            "rounded-full px-1.5 text-[11px] tabular-nums " +
            (active ? "bg-slate-900/10 text-slate-600" : "bg-white/5 text-slate-400")
          }
        >
          {count}
        </span>
      )}
    </button>
  );
}
