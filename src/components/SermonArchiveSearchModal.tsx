import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Copy,
  FileText,
  Play,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { SermonDocument } from "../data/bibleData";

interface SermonArchiveSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  sermons: SermonDocument[];
  currentSermonId: string;
  onSelectSermon: (id: string) => void;
  onPreachSermon: (id: string) => void;
  onCreateNewSermon: () => void;
  onDuplicateSermon: (sermon: SermonDocument) => void;
  onDeleteSermon: (id: string) => void;
}

function stripHtml(html: string): string {
  return (html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractSnippet(haystack: string, query: string): string {
  const idx = haystack.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return haystack.slice(0, 140);
  const start = Math.max(0, idx - 55);
  const end = Math.min(haystack.length, idx + query.length + 85);
  return `${start > 0 ? "…" : ""}${haystack.slice(start, end)}${
    end < haystack.length ? "…" : ""
  }`;
}

export const SermonArchiveSearchModal: React.FC<
  SermonArchiveSearchModalProps
> = ({
  isOpen,
  onClose,
  sermons,
  currentSermonId,
  onSelectSermon,
  onPreachSermon,
  onCreateNewSermon,
  onDuplicateSermon,
  onDeleteSermon,
}) => {
  const [query, setQuery] = useState("");
  const [seriesFilter, setSeriesFilter] = useState("All");
  const [modeFilter, setModeFilter] = useState("All");

  const seriesList = useMemo(() => {
    const s = new Set<string>();
    sermons.forEach((doc) => {
      if (doc.series?.trim()) s.add(doc.series.trim());
    });
    return Array.from(s).sort();
  }, [sermons]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sermons
      .filter((doc) => {
        if (seriesFilter !== "All" && doc.series !== seriesFilter) return false;
        if (modeFilter !== "All" && doc.homileticalMode !== modeFilter)
          return false;
        return true;
      })
      .map((doc) => {
        const manuscriptPlain = stripHtml(doc.notes);
        const blocksPlain = (doc.blocks || [])
          .map((b) => `${b.title} ${b.content}`)
          .join(" ");
        const outlinePlain = (doc.outline || [])
          .map((o) => `${o.name} ${o.notes}`)
          .join(" ");

        if (!q) {
          return {
            doc,
            matchedIn: [] as string[],
            snippet: doc.bigIdea || manuscriptPlain.slice(0, 130),
          };
        }

        const matchedIn: string[] = [];
        let snippet = "";

        if (doc.title?.toLowerCase().includes(q)) matchedIn.push("Title");
        if (doc.passageTag?.toLowerCase().includes(q)) matchedIn.push("Passage");
        if (doc.series?.toLowerCase().includes(q)) matchedIn.push("Series");
        if (doc.bigIdea?.toLowerCase().includes(q)) {
          matchedIn.push("Big Idea");
          snippet = extractSnippet(doc.bigIdea, q);
        }
        if (manuscriptPlain.toLowerCase().includes(q)) {
          matchedIn.push("Manuscript");
          if (!snippet) snippet = extractSnippet(manuscriptPlain, q);
        }
        if (blocksPlain.toLowerCase().includes(q)) {
          matchedIn.push("Blocks");
          if (!snippet) snippet = extractSnippet(blocksPlain, q);
        }
        if ((doc.rawNotes || "").toLowerCase().includes(q)) {
          matchedIn.push("Notes");
          if (!snippet) snippet = extractSnippet(doc.rawNotes || "", q);
        }
        if (outlinePlain.toLowerCase().includes(q)) {
          matchedIn.push("Outline");
          if (!snippet) snippet = extractSnippet(outlinePlain, q);
        }
        if ((doc.scratchpad || "").toLowerCase().includes(q)) {
          matchedIn.push("Study Notes");
          if (!snippet) snippet = extractSnippet(doc.scratchpad || "", q);
        }

        return {
          doc,
          matchedIn,
          snippet: snippet || doc.bigIdea || manuscriptPlain.slice(0, 130),
        };
      })
      .filter((row) => !q || row.matchedIn.length > 0);
  }, [sermons, query, seriesFilter, modeFilter]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-800 text-white flex items-center justify-center shrink-0">
              <Search className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-serif font-bold text-slate-900 text-base sm:text-lg truncate">
                Sermon Library &amp; Archive Search
              </h2>
              <p className="text-xs text-slate-500 truncate">
                Search across all {sermons.length} sermons — titles, passages, manuscripts, blocks &amp; study notes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onCreateNewSermon}
              className="px-3 py-1.5 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Sermon</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70"
              aria-label="Close Sermon Archive Search"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="px-5 py-3 border-b border-slate-200 bg-white flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search every sermon (e.g. "Romans 8", "forgiveness", "adoption", "grace")...'
              className="w-full pl-9 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-amber-500 text-slate-800"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select
            value={seriesFilter}
            onChange={(e) => setSeriesFilter(e.target.value)}
            className="px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="All">All Series</option>
            {seriesList.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value)}
            className="px-2.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
          >
            <option value="All">All Styles</option>
            <option value="expository">Expository</option>
            <option value="textual">Textual</option>
            <option value="topical">Topical</option>
          </select>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 bg-slate-50/50">
          {results.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
              <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-700">
                No sermons matched &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Try searching a Bible book name, a theme word, or clearing your series filter.
              </p>
            </div>
          ) : (
            results.map(({ doc, matchedIn, snippet }) => {
              const isActive = doc.id === currentSermonId;
              return (
                <div
                  key={doc.id}
                  className={`bg-white rounded-xl border p-4 shadow-2xs transition-colors space-y-2 ${
                    isActive
                      ? "border-amber-400 ring-1 ring-amber-200"
                      : "border-slate-200 hover:border-amber-300"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-serif font-bold text-slate-900 text-base">
                          {doc.title || "Untitled Sermon"}
                        </h3>
                        {isActive && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                            Active
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-900">
                          <BookOpen className="w-3 h-3" />
                          {doc.passageTag || "No passage"}
                        </span>
                        {doc.series && <span>&middot; {doc.series}</span>}
                        {doc.date && <span>&middot; {doc.date}</span>}
                        <span className="capitalize">
                          &middot; {doc.homileticalMode}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectSermon(doc.id);
                          onClose();
                        }}
                        className="px-3 py-1.5 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold transition-colors"
                      >
                        Open
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onPreachSermon(doc.id);
                          onClose();
                        }}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1"
                        title="Open straight into Preach Mode"
                      >
                        <Play className="w-3 h-3 fill-current text-amber-800" />
                        <span>Preach</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDuplicateSermon(doc)}
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50"
                        title="Duplicate sermon"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      {sermons.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onDeleteSermon(doc.id)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                          title="Delete sermon"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {matchedIn.length > 0 && (
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[11px] text-slate-400 font-medium">
                        Found in:
                      </span>
                      {matchedIn.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-900"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {snippet && (
                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                      {snippet}
                    </p>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
