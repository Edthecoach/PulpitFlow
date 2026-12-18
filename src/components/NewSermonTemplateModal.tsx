import React, { useEffect, useState } from "react";
import {
  BookOpen,
  Clock,
  Copy,
  FilePlus2,
  FileText,
  Flame,
  Heart,
  Sparkles,
  Users,
  X,
  Cross,
  Layers,
} from "lucide-react";
import { SermonDocument } from "../data/bibleData";
import {
  SERMON_TEMPLATES,
  SermonTemplateDefinition,
  SermonTemplateId,
} from "../data/sermonTemplates";

interface NewSermonTemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeReferenceBadge: string;
  currentSermon: SermonDocument;
  onCreateFromPassage: (options?: {
    customTitle?: string;
    customSeries?: string;
  }) => void;
  onCreateFromTemplate: (
    templateId: SermonTemplateId,
    options?: { customTitle?: string; customSeries?: string }
  ) => void;
  onDuplicateCurrent: (options?: {
    customTitle?: string;
    customSeries?: string;
  }) => void;
}

const ACCENT_STYLES: Record<
  SermonTemplateDefinition["accent"],
  {
    badge: string;
    iconBg: string;
    borderHover: string;
  }
> = {
  amber: {
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    iconBg: "bg-amber-100 text-amber-900",
    borderHover: "hover:border-amber-400 hover:bg-amber-50/30",
  },
  blue: {
    badge: "bg-blue-50 text-blue-800 border-blue-200",
    iconBg: "bg-blue-100 text-blue-800",
    borderHover: "hover:border-blue-400 hover:bg-blue-50/30",
  },
  purple: {
    badge: "bg-purple-50 text-purple-800 border-purple-200",
    iconBg: "bg-purple-100 text-purple-800",
    borderHover: "hover:border-purple-400 hover:bg-purple-50/30",
  },
  rose: {
    badge: "bg-rose-50 text-rose-800 border-rose-200",
    iconBg: "bg-rose-100 text-rose-800",
    borderHover: "hover:border-rose-400 hover:bg-rose-50/30",
  },
  emerald: {
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
    iconBg: "bg-emerald-100 text-emerald-800",
    borderHover: "hover:border-emerald-400 hover:bg-emerald-50/30",
  },
  slate: {
    badge: "bg-slate-100 text-slate-700 border-slate-200",
    iconBg: "bg-slate-100 text-slate-700",
    borderHover: "hover:border-slate-400 hover:bg-slate-50",
  },
};

function getTemplateIcon(id: SermonTemplateId) {
  switch (id) {
    case "expository-three-point":
      return BookOpen;
    case "topical-study":
      return Layers;
    case "funeral-memorial":
      return Flame;
    case "wedding-ceremony":
      return Heart;
    case "communion-meditation":
      return Cross;
    case "midweek-devotional":
      return Users;
    case "blank-canvas":
    default:
      return FileText;
  }
}

export const NewSermonTemplateModal: React.FC<NewSermonTemplateModalProps> = ({
  isOpen,
  onClose,
  activeReferenceBadge,
  currentSermon,
  onCreateFromPassage,
  onCreateFromTemplate,
  onDuplicateCurrent,
}) => {
  const [customTitle, setCustomTitle] = useState("");
  const [customSeries, setCustomSeries] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setCustomTitle("");
    setCustomSeries("");
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const optionalMeta = {
    customTitle: customTitle.trim() || undefined,
    customSeries: customSeries.trim() || undefined,
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/90 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-800 text-amber-50 flex items-center justify-center shrink-0">
              <FilePlus2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display font-bold text-slate-900 text-base sm:text-lg truncate">
                Start a New Sermon
              </h2>
              <p className="text-xs text-slate-500 truncate">
                Pick a pastoral template, build from {activeReferenceBadge}, or duplicate your current message
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
            aria-label="Close New Sermon Templates"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Optional Title & Series Bar */}
        <div className="px-5 py-3 border-b border-slate-200 bg-white grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">
              Optional Title <span className="font-normal text-slate-400">(leave blank for template default)</span>
            </label>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder='e.g. "Hope in the Valley" or "Celebration of Life — Martha"'
              className="w-full px-3 py-1.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-amber-500 text-slate-800"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 mb-1">
              Optional Series / Occasion
            </label>
            <input
              type="text"
              value={customSeries}
              onChange={(e) => setCustomSeries(e.target.value)}
              placeholder={currentSermon.series || "Sunday Series"}
              className="w-full px-3 py-1.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-amber-500 text-slate-800"
            />
          </div>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* Quick Start Row: Current Passage + Duplicate Current */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Quick Start
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onCreateFromPassage(optionalMeta)}
                className="text-left p-3.5 rounded-xl border border-amber-200 bg-amber-50/70 hover:bg-amber-50 hover:border-amber-400 transition-all group flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-amber-800 text-amber-50 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-amber-950">
                      Build from {activeReferenceBadge}
                    </span>
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-200/70 text-amber-950 shrink-0">
                      Recommended
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Auto-fills title ideas, Big Idea, opening illustration, manuscript, and outline from your open Scripture passage.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onDuplicateCurrent(optionalMeta)}
                className="text-left p-3.5 rounded-xl border border-slate-200 bg-slate-50/80 hover:bg-white hover:border-amber-400 transition-all group flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-200 text-slate-800 group-hover:bg-amber-100 group-hover:text-amber-900 flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                  <Copy className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm text-slate-900 truncate">
                    Duplicate Current Sermon
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                    Clone “{currentSermon.title || "Untitled Sermon"}” including its manuscript, blocks, outline, and formatting.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Pastoral & Ministry Templates */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Pastoral &amp; Ministry Templates
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERMON_TEMPLATES.map((tpl) => {
                const Icon = getTemplateIcon(tpl.id);
                const styles = ACCENT_STYLES[tpl.accent];
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => onCreateFromTemplate(tpl.id, optionalMeta)}
                    className={`text-left p-3.5 rounded-xl border border-slate-200 bg-white transition-all flex flex-col justify-between gap-2.5 ${styles.borderHover}`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${styles.iconBg}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-sm text-slate-900 truncate">
                            {tpl.name}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 shrink-0">
                            <Clock className="w-3 h-3" />
                            ~{tpl.estimatedMinutes}m
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                          {tpl.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                      <span className="text-[11px] text-slate-500 truncate">
                        {tpl.movements.slice(0, 3).join(" → ")}
                        {tpl.movements.length > 3 ? " …" : ""}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border shrink-0 ${styles.badge}`}
                      >
                        {tpl.category}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
