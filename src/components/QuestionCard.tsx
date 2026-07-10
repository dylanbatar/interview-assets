import type { Question } from "../types";
import { categoryMap } from "../data/categories";
import { questionMap } from "../data/questions";

interface QuestionCardProps {
  question: Question;
  index: number;
  showAnswers: boolean;
  /** Nesting depth: 0 = top level, >0 = follow-up. */
  depth?: number;
}

function CategoryPills({ ids }: { ids: Question["categories"] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {ids.map((id) => {
        const cat = categoryMap[id];
        if (!cat) return null;
        return (
          <span
            key={id}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/5 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-300"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: cat.color }}
            />
            {cat.label}
          </span>
        );
      })}
    </div>
  );
}

function AnswerBlock({ question }: { question: Question }) {
  if (question.answer) {
    return (
      <div className="mt-4 rounded-xl border border-white/5 bg-slate-950/40 p-4 text-sm leading-relaxed text-slate-300">
        {question.answer}
      </div>
    );
  }
  return (
    <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-400/15 bg-amber-400/5 px-4 py-3 text-sm text-amber-300/90">
      <svg
        className="h-4 w-4 shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 9v4M12 17h.01" />
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      </svg>
      Respuesta en desarrollo — se agregará en una próxima iteración.
    </div>
  );
}

export function QuestionCard({
  question,
  index,
  showAnswers,
  depth = 0,
}: QuestionCardProps) {
  const followUps = (question.followUps ?? [])
    .map((id) => questionMap[id])
    .filter(Boolean);

  const isFollowUp = depth > 0;

  return (
    <div
      className={
        isFollowUp
          ? "mt-3 rounded-xl border-l-2 border-indigo-400/40 bg-white/[0.02] pl-4"
          : "group animate-fade-in-up rounded-2xl border border-white/5 bg-slate-900/60 p-5 shadow-lg shadow-black/20 backdrop-blur-sm transition-colors hover:border-white/10 hover:bg-slate-900/80 sm:p-6"
      }
    >
      <div className="flex items-start gap-3">
        {!isFollowUp && (
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-xs font-semibold text-indigo-300 ring-1 ring-inset ring-indigo-400/20">
            {index}
          </span>
        )}
        {isFollowUp && (
          <span className="mt-1 shrink-0 text-[11px] font-semibold uppercase tracking-wide text-indigo-300/80">
            Follow up
          </span>
        )}
        <div className="min-w-0 flex-1">
          <p
            className={
              isFollowUp
                ? "text-[15px] font-medium leading-relaxed text-slate-200"
                : "text-base font-semibold leading-relaxed text-slate-100 sm:text-[17px]"
            }
          >
            {question.text}
          </p>

          {!isFollowUp && (
            <div className="mt-3">
              <CategoryPills ids={question.categories} />
            </div>
          )}

          {showAnswers && <AnswerBlock question={question} />}

          {followUps.length > 0 && (
            <div className="mt-4 space-y-0">
              {followUps.map((fu) => (
                <QuestionCard
                  key={fu.id}
                  question={fu}
                  index={index}
                  showAnswers={showAnswers}
                  depth={depth + 1}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
