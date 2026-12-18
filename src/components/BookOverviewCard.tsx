import React from "react";
import { BookOpen, Compass, Plus, Sparkles, X } from "lucide-react";
import {
  getBookOverview,
  StudyDepthMode,
} from "../data/bibleStudyCompanion";

interface BookOverviewCardProps {
  book: string;
  studyDepth: StudyDepthMode;
  onClose: () => void;
  onJumpToReference: (ref: string) => void;
  onSaveToScratchpad: (content: string, label: string) => void;
}

export const BookOverviewCard: React.FC<BookOverviewCardProps> = ({
  book,
  studyDepth,
  onClose,
  onJumpToReference,
  onSaveToScratchpad,
}) => {
  const info = getBookOverview(book);

  const handleSave = () => {
    const text = `[Book Overview · ${info.book}]\nGenre: ${info.genre} (${info.testament})\nAuthor & Setting: ${info.author} — ${info.setting}\nBig Picture: ${info.bigPicture}\nChrist Connection: ${info.christThread}\nKey Verse: ${info.keyVerse}\nStructure: ${info.outlineMovements.join(" → ")}`;
    onSaveToScratchpad(text, `${info.book} Overview`);
  };

  return (
    <div className="rounded-xl border border-amber-200/90 bg-gradient-to-br from-amber-50/80 via-white to-stone-50 p-4 shadow-2xs space-y-3 text-xs">
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-0.5 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <BookOpen className="w-3.5 h-3.5 text-amber-800 shrink-0" />
            <h4 className="font-display text-sm font-bold text-slate-900">
              {info.book} — Book Overview
            </h4>
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-100/80 text-amber-950 border border-amber-200/80">
              {info.genre}
            </span>
          </div>
          <p className="text-[11px] text-slate-500">
            {info.author} · {info.setting}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
          title="Collapse Book Overview"
          aria-label="Collapse Book Overview"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <p className="text-xs text-slate-700 leading-relaxed">
        <span className="font-semibold text-slate-900">Big Picture: </span>
        {info.bigPicture}
      </p>

      <div className="rounded-lg bg-white/90 border border-amber-200/70 px-3 py-2 flex items-start gap-2">
        <Sparkles className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
        <p className="text-xs text-slate-700 leading-relaxed">
          <span className="font-semibold text-amber-950">Christ Connection: </span>
          {info.christThread}
        </p>
      </div>

      {studyDepth === "deep" && info.outlineMovements.length > 0 && (
        <div className="space-y-1">
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Compass className="w-3 h-3" />
            <span>Book Structure</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {info.outlineMovements.map((mov, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200/80 text-[11px]"
              >
                {mov}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-2 flex-wrap pt-2 border-t border-amber-200/50">
        <button
          type="button"
          onClick={() => onJumpToReference(info.keyVerse)}
          className="text-xs font-semibold text-amber-800 hover:text-amber-950 hover:underline flex items-center gap-1"
          title={`Jump to ${info.keyVerse}`}
        >
          <span>Key Verse: {info.keyVerse} &rarr;</span>
        </button>

        <button
          type="button"
          onClick={handleSave}
          className="px-2.5 py-1 rounded-md bg-white hover:bg-amber-50 text-amber-900 border border-amber-200 text-[11px] font-semibold flex items-center gap-1 transition-colors"
        >
          <Plus className="w-3 h-3" />
          <span>Save to Scratchpad</span>
        </button>
      </div>
    </div>
  );
};
