import React, { useEffect, useState } from "react";
import { BookOpen, Check, CheckCircle2, RotateCcw } from "lucide-react";
import { BIBLE_BOOK_CHAPTERS } from "../data/bibleData";
import {
  DEFAULT_READING_PLANS,
  ReadingPlanStep,
} from "../data/bibleStudyCompanion";

const PLANS_STORAGE_KEY = "pulpitflow_reading_plans_progress_v1";

interface SavedPlansState {
  activePlanId: string;
  completedStepIds: Record<string, boolean>;
  customBook: string;
  customCompletedChapters: Record<string, boolean>;
}

interface StudyPlansPanelProps {
  currentBook: string;
  currentChapter: number;
  onOpenChapter: (book: string, chapter: number) => void;
  onNotify: (msg: string) => void;
}

const ALL_BOOKS = Object.keys(BIBLE_BOOK_CHAPTERS);

export const StudyPlansPanel: React.FC<StudyPlansPanelProps> = ({
  currentBook,
  currentChapter,
  onOpenChapter,
  onNotify,
}) => {
  const [state, setState] = useState<SavedPlansState>(() => {
    try {
      const raw = localStorage.getItem(PLANS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          activePlanId: parsed.activePlanId || "john-21",
          completedStepIds: parsed.completedStepIds || {},
          customBook: parsed.customBook || "Romans",
          customCompletedChapters: parsed.customCompletedChapters || {},
        };
      }
    } catch {}
    return {
      activePlanId: "john-21",
      completedStepIds: {},
      customBook: currentBook || "Romans",
      customCompletedChapters: {},
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(PLANS_STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  const isCustomBookMode = state.activePlanId === "custom-book";
  const selectedPlan =
    DEFAULT_READING_PLANS.find((p) => p.id === state.activePlanId) ||
    DEFAULT_READING_PLANS[0];

  const customTotalChapters = BIBLE_BOOK_CHAPTERS[state.customBook] || 1;
  const customSteps: ReadingPlanStep[] = Array.from(
    { length: customTotalChapters },
    (_, idx) => {
      const ch = idx + 1;
      return {
        id: `custom-${state.customBook}-${ch}`,
        label: `${state.customBook} ${ch}`,
        book: state.customBook,
        chapter: ch,
        summary: `Chapter ${ch} of ${customTotalChapters}`,
      };
    }
  );

  const activeSteps = isCustomBookMode ? customSteps : selectedPlan.steps;
  const completedCount = activeSteps.filter((step) =>
    isCustomBookMode
      ? Boolean(state.customCompletedChapters[step.id])
      : Boolean(state.completedStepIds[step.id])
  ).length;
  const percentComplete =
    activeSteps.length > 0
      ? Math.round((completedCount / activeSteps.length) * 100)
      : 0;

  const toggleStep = (stepId: string) => {
    if (isCustomBookMode) {
      setState((prev) => ({
        ...prev,
        customCompletedChapters: {
          ...prev.customCompletedChapters,
          [stepId]: !prev.customCompletedChapters[stepId],
        },
      }));
    } else {
      setState((prev) => ({
        ...prev,
        completedStepIds: {
          ...prev.completedStepIds,
          [stepId]: !prev.completedStepIds[stepId],
        },
      }));
    }
  };

  const resetActivePlan = () => {
    if (isCustomBookMode) {
      setState((prev) => {
        const next = { ...prev.customCompletedChapters };
        customSteps.forEach((s) => delete next[s.id]);
        return { ...prev, customCompletedChapters: next };
      });
      onNotify(`Reset chapter progress for ${state.customBook}`);
    } else {
      setState((prev) => {
        const next = { ...prev.completedStepIds };
        selectedPlan.steps.forEach((s) => delete next[s.id]);
        return { ...prev, completedStepIds: next };
      });
      onNotify(`Reset progress for "${selectedPlan.title}"`);
    }
  };

  return (
    <div className="space-y-4">
      {/* Plan Selector Chips */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {DEFAULT_READING_PLANS.map((plan) => (
          <button
            key={plan.id}
            type="button"
            onClick={() =>
              setState((prev) => ({ ...prev, activePlanId: plan.id }))
            }
            className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors ${
              state.activePlanId === plan.id
                ? "bg-amber-800 text-white border-amber-800 font-semibold"
                : "bg-slate-50 hover:bg-amber-50 text-slate-700 border-slate-200"
            }`}
          >
            {plan.id === "john-21"
              ? "Gospel of John (21d)"
              : plan.id === "foundations-10"
              ? "Foundations (10ch)"
              : "Psalms of Peace"}
          </button>
        ))}
        <button
          type="button"
          onClick={() =>
            setState((prev) => ({ ...prev, activePlanId: "custom-book" }))
          }
          className={`px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors ${
            isCustomBookMode
              ? "bg-amber-800 text-white border-amber-800 font-semibold"
              : "bg-slate-50 hover:bg-amber-50 text-slate-700 border-slate-200"
          }`}
        >
          Book-by-Book Tracker
        </button>
      </div>

      {/* Active Plan Header + Progress Bar */}
      <div className="p-3.5 rounded-xl bg-amber-50/50 border border-amber-200/80 space-y-2.5">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div className="space-y-0.5 min-w-0 flex-1">
            {isCustomBookMode ? (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-slate-900">
                  Track Book Study:
                </span>
                <select
                  value={state.customBook}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      customBook: e.target.value,
                    }))
                  }
                  className="text-xs font-semibold bg-white border border-amber-300 rounded-md px-2 py-1 text-slate-800 focus:outline-none focus:border-amber-700"
                >
                  {ALL_BOOKS.map((b) => (
                    <option key={b} value={b}>
                      {b} ({BIBLE_BOOK_CHAPTERS[b]} ch.)
                    </option>
                  ))}
                </select>
                {currentBook !== state.customBook && (
                  <button
                    type="button"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        customBook: currentBook,
                      }))
                    }
                    className="text-[11px] font-semibold text-amber-800 hover:underline"
                  >
                    Track {currentBook}
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="font-display text-sm font-bold text-slate-900">
                    {selectedPlan.title}
                  </h4>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-200">
                    {selectedPlan.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {selectedPlan.description}
                </p>
              </>
            )}
          </div>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={resetActivePlan}
              className="text-[11px] text-slate-500 hover:text-rose-700 flex items-center gap-1 px-1.5 py-0.5 rounded"
              title="Reset checkmarks for this plan"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] font-semibold text-amber-950">
            <span>
              {completedCount} of {activeSteps.length}{" "}
              {isCustomBookMode ? "chapters" : "readings"} completed
            </span>
            <span className="font-mono">{percentComplete}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-amber-200/70 overflow-hidden">
            <div
              className="h-full bg-amber-700 rounded-full transition-all duration-300"
              style={{ width: `${percentComplete}%` }}
            />
          </div>
        </div>
      </div>

      {/* Checklist Rows or Compact Chapter Grid */}
      {isCustomBookMode ? (
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {customSteps.map((step) => {
            const done = Boolean(state.customCompletedChapters[step.id]);
            const isCurrent =
              step.book === currentBook && step.chapter === currentChapter;
            return (
              <div
                key={step.id}
                className={`rounded-lg border p-2 flex items-center justify-between gap-1 transition-colors ${
                  done
                    ? "bg-emerald-50/70 border-emerald-200 text-emerald-950"
                    : isCurrent
                    ? "bg-amber-50 border-amber-300 text-amber-950"
                    : "bg-slate-50/70 border-slate-200 text-slate-700"
                }`}
              >
                <button
                  type="button"
                  onClick={() => onOpenChapter(step.book, step.chapter)}
                  className="text-xs font-mono font-semibold hover:underline text-left truncate"
                  title={`Open ${step.book} ${step.chapter} in Bible Reader`}
                >
                  Ch. {step.chapter}
                </button>
                <button
                  type="button"
                  onClick={() => toggleStep(step.id)}
                  className={`w-5 h-5 rounded flex items-center justify-center border transition-colors shrink-0 ${
                    done
                      ? "bg-emerald-600 border-emerald-600 text-white"
                      : "bg-white border-slate-300 text-transparent hover:border-amber-600"
                  }`}
                  title={done ? "Mark unread" : "Mark chapter studied"}
                  aria-label={`Mark ${step.book} ${step.chapter} studied`}
                >
                  <Check className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-2 max-h-[420px] overflow-y-auto pr-0.5">
          {activeSteps.map((step) => {
            const done = Boolean(state.completedStepIds[step.id]);
            const isCurrent =
              step.book === currentBook && step.chapter === currentChapter;
            return (
              <div
                key={step.id}
                className={`p-2.5 rounded-xl border flex items-center justify-between gap-2.5 transition-colors ${
                  done
                    ? "bg-emerald-50/50 border-emerald-200/80"
                    : isCurrent
                    ? "bg-amber-50/70 border-amber-300"
                    : "bg-slate-50/70 hover:bg-amber-50/30 border-slate-200/90"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => toggleStep(step.id)}
                    className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors shrink-0 ${
                      done
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "bg-white border-slate-300 text-transparent hover:border-amber-600"
                    }`}
                    title={done ? "Mark incomplete" : "Mark completed"}
                  >
                    <Check className="w-3 h-3" />
                  </button>
                  <div className="min-w-0">
                    <div
                      className={`text-xs font-semibold truncate ${
                        done ? "line-through text-slate-400" : "text-slate-900"
                      }`}
                    >
                      {step.label}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {step.summary}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenChapter(step.book, step.chapter)}
                  className="px-2.5 py-1 rounded-md bg-white hover:bg-amber-100 text-amber-900 border border-slate-200 text-[11px] font-semibold flex items-center gap-1 shrink-0 transition-colors"
                >
                  {done ? (
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  ) : (
                    <BookOpen className="w-3 h-3 text-amber-700" />
                  )}
                  <span>Read</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
