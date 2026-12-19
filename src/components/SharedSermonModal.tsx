import React, { useState } from "react";
import { BookOpen, Check, Copy, Download, FileText, X } from "lucide-react";
import { SharedSermonPayload } from "../lib/shareLinks";

interface SharedSermonModalProps {
  sermon: SharedSermonPayload | null;
  onClose: () => void;
  onOpenPassage: (passageRef: string, version: string) => void;
  onImportSermon: (sermon: SharedSermonPayload) => void;
  onNotify: (msg: string) => void;
}

export const SharedSermonModal: React.FC<SharedSermonModalProps> = ({
  sermon,
  onClose,
  onOpenPassage,
  onImportSermon,
  onNotify,
}) => {
  const [copied, setCopied] = useState(false);

  if (!sermon) return null;

  const handleCopyNotes = async () => {
    const lines = [
      sermon.title,
      `Scripture: ${sermon.passages.join("; ")} (${sermon.version})`,
    ];
    if (sermon.series) lines.push(`Series: ${sermon.series}`);
    if (sermon.date) lines.push(`Date: ${sermon.date}`);
    if (sermon.bigIdea) {
      lines.push("", `Big Idea: ${sermon.bigIdea}`);
    }
    if (sermon.outline.length > 0) {
      lines.push("", "Sermon Outline:");
      sermon.outline.forEach((pt, idx) => {
        lines.push(`${idx + 1}. ${pt.name}`);
        if (pt.notes) lines.push(`   ${pt.notes}`);
      });
    }

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      onNotify("Copied shared sermon notes to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify("Could not copy notes to clipboard");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="shared-sermon-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-3 bg-slate-50/80">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span>Shared Sermon Notes</span>
              {sermon.series && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{sermon.series}</span>
                </>
              )}
              {sermon.date && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{sermon.date}</span>
                </>
              )}
            </div>
            <h2
              id="shared-sermon-title"
              className="font-serif font-bold text-slate-900 text-lg sm:text-xl mt-1 leading-snug"
            >
              {sermon.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors shrink-0"
            aria-label="Close Shared Sermon Notes"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 py-4 overflow-y-auto space-y-5">
          {/* Clickable Passages */}
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-2">
              Scripture Texts ({sermon.version}) — tap any passage to read
            </p>
            <div className="flex flex-wrap gap-2">
              {sermon.passages.map((ref) => (
                <button
                  key={ref}
                  type="button"
                  onClick={() => {
                    onOpenPassage(ref, sermon.version);
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-800" />
                  <span>{ref}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Big Idea */}
          {sermon.bigIdea && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-xs font-semibold text-amber-900 mb-1">
                The Big Idea
              </p>
              <p className="font-serif text-sm sm:text-base text-slate-800 leading-relaxed">
                {sermon.bigIdea}
              </p>
            </div>
          )}

          {/* Outline */}
          {sermon.outline.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-2.5 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-amber-800" />
                <span>Message Outline</span>
              </h3>
              <ol className="space-y-2.5">
                {sermon.outline.map((point, idx) => (
                  <li
                    key={`${point.name}-${idx}`}
                    className="p-3 rounded-xl border border-slate-200 bg-white"
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-mono font-semibold text-amber-800">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span className="text-sm font-semibold text-slate-900">
                        {point.name}
                      </span>
                    </div>
                    {point.notes && (
                      <p className="text-xs text-slate-600 mt-1 pl-6 leading-relaxed">
                        {point.notes}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleCopyNotes}
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Copied Notes</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-500" />
                <span>Copy Notes</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onOpenPassage(sermon.passages[0], sermon.version);
                onClose();
              }}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold whitespace-nowrap transition-colors"
            >
              Read Passage
            </button>
            <button
              type="button"
              onClick={() => {
                onImportSermon(sermon);
                onClose();
              }}
              className="px-3.5 py-2 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Save to My Sermons</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
