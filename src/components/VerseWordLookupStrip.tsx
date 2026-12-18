import React, { useMemo, useState } from "react";
import { BookOpen, X } from "lucide-react";
import {
  BibleWordEntry,
  findGlossaryTermsInText,
  StudyDepthMode,
} from "../data/bibleStudyCompanion";

interface VerseWordLookupStripProps {
  verseText: string;
  studyDepth: StudyDepthMode;
  onJumpToReference: (ref: string) => void;
}

export const VerseWordLookupStrip: React.FC<VerseWordLookupStripProps> = ({
  verseText,
  studyDepth,
  onJumpToReference,
}) => {
  const matchedTerms = useMemo(
    () => findGlossaryTermsInText(verseText),
    [verseText]
  );
  const [activeTermId, setActiveTermId] = useState<string | null>(null);

  if (matchedTerms.length === 0) return null;

  const activeEntry: BibleWordEntry | undefined = matchedTerms.find(
    (t) => t.id === activeTermId
  );

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1">
          <BookOpen className="w-3 h-3 text-amber-700" />
          <span>Key Words:</span>
        </span>
        {matchedTerms.map((entry) => {
          const isSelected = activeTermId === entry.id;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() =>
                setActiveTermId((prev) =>
                  prev === entry.id ? null : entry.id
                )
              }
              className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border transition-colors ${
                isSelected
                  ? "bg-amber-800 text-white border-amber-800"
                  : "bg-amber-50/80 hover:bg-amber-100 text-amber-950 border-amber-200/80"
              }`}
              title={`Tap to see plain meaning & ${entry.language} root for ${entry.term}`}
            >
              {entry.term}
            </button>
          );
        })}
      </div>

      {activeEntry && (
        <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-2.5 space-y-1.5 text-xs">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-slate-900">
                {activeEntry.term}
              </span>
              <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white border border-amber-200 text-amber-950">
                {activeEntry.originalWord}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setActiveTermId(null)}
              className="p-0.5 rounded text-slate-400 hover:text-slate-700"
              aria-label="Close word definition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed">
            <span className="font-semibold text-slate-900">Plain Meaning: </span>
            {activeEntry.plainMeaning}
          </p>

          <p
            className={`text-[11px] leading-relaxed ${
              studyDepth === "deep"
                ? "text-amber-950 font-medium"
                : "text-slate-600"
            }`}
          >
            <span className="font-semibold text-amber-900">
              {activeEntry.language} Nuance:{" "}
            </span>
            {activeEntry.deepNuance}
          </p>

          {activeEntry.keyRefs.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                See Also:
              </span>
              {activeEntry.keyRefs.map((ref) => (
                <button
                  key={ref}
                  type="button"
                  onClick={() => onJumpToReference(ref)}
                  className="px-1.5 py-0.5 rounded bg-white hover:bg-amber-100 border border-slate-200 text-[11px] font-mono text-slate-700 hover:text-amber-950 transition-colors"
                >
                  {ref}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
