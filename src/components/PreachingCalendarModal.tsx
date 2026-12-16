import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  FileText,
  Layers,
  Lock,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  CalendarEntryItem,
  CalendarEntryStatus,
} from "../types/preacherTools";

interface PreachingCalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: CalendarEntryItem[];
  sermons: { id: string; title: string; passageTag: string }[];
  onSaveEntry: (entry: CalendarEntryItem) => void;
  onSaveMultipleEntries: (entries: CalendarEntryItem[]) => void;
  onDeleteEntry: (id: string) => void;
  onOpenOrCreateSermon: (entry: CalendarEntryItem) => void;
}

function getNextSundayISO(): string {
  const now = new Date();
  const diff = (7 - now.getDay()) % 7 || 7;
  now.setDate(now.getDate() + diff);
  return now.toISOString().slice(0, 10);
}

function addDaysISO(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(d.getTime())) return getNextSundayISO();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const STATUS_META: Record<
  CalendarEntryStatus,
  { label: string; badgeClass: string }
> = {
  planned: {
    label: "Planned",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
  },
  drafting: {
    label: "Drafting",
    badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
  },
  ready: {
    label: "Ready",
    badgeClass: "bg-blue-50 text-blue-800 border-blue-200",
  },
  preached: {
    label: "Preached",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
};

export const PreachingCalendarModal: React.FC<PreachingCalendarModalProps> = ({
  isOpen,
  onClose,
  entries,
  sermons,
  onSaveEntry,
  onSaveMultipleEntries,
  onDeleteEntry,
  onOpenOrCreateSermon,
}) => {
  const [activeTab, setActiveTab] = useState<"schedule" | "preached" | "plan-series">("schedule");
  const [seriesFilter, setSeriesFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Quick single-message add form
  const [newDate, setNewDate] = useState<string>(getNextSundayISO);
  const [newSeries, setNewSeries] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newPassage, setNewPassage] = useState("");

  // Multi-week series planner
  const [planSeriesName, setPlanSeriesName] = useState("");
  const [planStartDate, setPlanStartDate] = useState<string>(getNextSundayISO);
  const [planWeeks, setPlanWeeks] = useState<number>(4);
  const [planBookOrTheme, setPlanBookOrTheme] = useState("");

  const seriesNames = useMemo(() => {
    const set = new Set<string>();
    entries.forEach((e) => {
      if (e.seriesName.trim()) set.add(e.seriesName.trim());
    });
    return Array.from(set).sort();
  }, [entries]);

  const sortedEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...entries]
      .filter((e) => {
        if (activeTab === "preached" && e.status !== "preached") return false;
        if (seriesFilter !== "All" && e.seriesName !== seriesFilter) return false;
        if (!q) return true;
        return (
          e.title.toLowerCase().includes(q) ||
          e.passage.toLowerCase().includes(q) ||
          e.seriesName.toLowerCase().includes(q) ||
          e.notes.toLowerCase().includes(q)
        );
      })
      .sort((a, b) =>
        activeTab === "preached"
          ? b.date.localeCompare(a.date)
          : a.date.localeCompare(b.date)
      );
  }, [entries, activeTab, seriesFilter, searchQuery]);

  if (!isOpen) return null;

  const handleAddSingle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDate) return;
    const weekNumber =
      entries.filter(
        (item) =>
          newSeries.trim() &&
          item.seriesName.toLowerCase() === newSeries.trim().toLowerCase()
      ).length + 1;

    onSaveEntry({
      id: `cal_${Date.now()}`,
      date: newDate,
      seriesName: newSeries.trim() || "Standalone",
      weekNumber,
      title: newTitle.trim(),
      passage: newPassage.trim(),
      status: "planned",
      linkedSermonId: "",
      notes: "",
      updatedAt: new Date().toISOString(),
    });
    setNewTitle("");
    setNewPassage("");
    setNewDate(addDaysISO(newDate, 7));
  };

  const handleCreateSeries = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planSeriesName.trim()) return;
    const count = Math.max(2, Math.min(12, planWeeks));
    const baseTs = Date.now();
    const batch: CalendarEntryItem[] = Array.from({ length: count }, (_, idx) => ({
      id: `cal_${baseTs}_${idx + 1}`,
      date: addDaysISO(planStartDate, idx * 7),
      seriesName: planSeriesName.trim(),
      weekNumber: idx + 1,
      title: `${planSeriesName.trim()} — Week ${idx + 1}`,
      passage: planBookOrTheme.trim()
        ? `${planBookOrTheme.trim()} ${idx + 1}`
        : "",
      status: "planned",
      linkedSermonId: "",
      notes: "",
      updatedAt: new Date().toISOString(),
    }));
    onSaveMultipleEntries(batch);
    setPlanSeriesName("");
    setPlanBookOrTheme("");
    setActiveTab("schedule");
    setSeriesFilter(batch[0].seriesName);
  };

  const preachedCount = entries.filter((e) => e.status === "preached").length;
  const upcomingCount = entries.filter((e) => e.status !== "preached").length;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50/80">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-800 text-white flex items-center justify-center shrink-0">
              <Calendar className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-serif font-bold text-slate-900 text-base sm:text-lg truncate">
                Sermon Series &amp; Preaching Calendar
              </h2>
              <p className="text-xs text-slate-500 truncate">
                {upcomingCount} upcoming · {preachedCount} preached passages logged
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
            aria-label="Close Preaching Calendar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sub-navigation */}
        <div className="px-5 py-2.5 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setActiveTab("schedule")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                activeTab === "schedule"
                  ? "bg-white text-amber-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Schedule ({entries.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("preached")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                activeTab === "preached"
                  ? "bg-white text-amber-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Preached Log ({preachedCount})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("plan-series")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === "plan-series"
                  ? "bg-white text-amber-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Plan Multi-Week Series</span>
            </button>
          </div>

          {activeTab !== "plan-series" && (
            <div className="flex items-center gap-2 flex-1 sm:flex-initial justify-end">
              <div className="relative flex-1 sm:w-52">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search passage or title..."
                  className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500 text-slate-800"
                />
              </div>
              <select
                value={seriesFilter}
                onChange={(e) => setSeriesFilter(e.target.value)}
                className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
              >
                <option value="All">All Series</option>
                {seriesNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-slate-50/50 space-y-4">
          {activeTab === "plan-series" ? (
            <form
              onSubmit={handleCreateSeries}
              className="max-w-xl mx-auto bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4"
            >
              <div>
                <h3 className="font-serif font-bold text-slate-900 text-base">
                  Create a Multi-Week Sermon Series
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Automatically generate consecutive Sunday dates so you can map out your preaching calendar in seconds.
                </p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">
                  Series Title *
                </label>
                <input
                  type="text"
                  required
                  maxLength={160}
                  value={planSeriesName}
                  onChange={(e) => setPlanSeriesName(e.target.value)}
                  placeholder="e.g., Life in the Spirit (Romans 8)"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:border-amber-500 text-slate-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-600">
                    Starting Sunday
                  </label>
                  <input
                    type="date"
                    required
                    value={planStartDate}
                    onChange={(e) => setPlanStartDate(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-600">
                    Number of Weeks
                  </label>
                  <select
                    value={planWeeks}
                    onChange={(e) => setPlanWeeks(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white text-slate-800"
                  >
                    {[2, 3, 4, 5, 6, 8, 10, 12].map((w) => (
                      <option key={w} value={w}>
                        {w} Weeks
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-600">
                    Book / Base Text (Optional)
                  </label>
                  <input
                    type="text"
                    maxLength={80}
                    value={planBookOrTheme}
                    onChange={(e) => setPlanBookOrTheme(e.target.value)}
                    placeholder="e.g., Philippians"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white text-slate-800"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Generate {planWeeks}-Week Series Schedule</span>
              </button>
            </form>
          ) : (
            <>
              {/* Quick Add Bar */}
              {activeTab === "schedule" && (
                <form
                  onSubmit={handleAddSingle}
                  className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-2xs grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end"
                >
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[11px] font-semibold text-slate-500">
                      Sunday Date
                    </label>
                    <input
                      type="date"
                      required
                      value={newDate}
                      onChange={(e) => setNewDate(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                  <div className="sm:col-span-3 space-y-1">
                    <label className="text-[11px] font-semibold text-slate-500">
                      Series
                    </label>
                    <input
                      type="text"
                      maxLength={160}
                      value={newSeries}
                      onChange={(e) => setNewSeries(e.target.value)}
                      placeholder="e.g., Grace Alone"
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                  <div className="sm:col-span-3 space-y-1">
                    <label className="text-[11px] font-semibold text-slate-500">
                      Message Title *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={200}
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g., No Condemnation"
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[11px] font-semibold text-slate-500">
                      Scripture Passage
                    </label>
                    <input
                      type="text"
                      maxLength={120}
                      value={newPassage}
                      onChange={(e) => setNewPassage(e.target.value)}
                      placeholder="Romans 8:1-17"
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="w-full py-1.5 px-3 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Date</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Schedule / Preached List */}
              {sortedEntries.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
                  <Calendar className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-700">
                    {activeTab === "preached"
                      ? "No preached messages logged yet"
                      : "Your preaching calendar is open"}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Add an upcoming Sunday above or use Plan Multi-Week Series to map out your next month.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {sortedEntries.map((entry) => {
                    const isLocked = entry.status === "preached";
                    const linkedSermon = sermons.find(
                      (s) => s.id === entry.linkedSermonId
                    );
                    return (
                      <div
                        key={entry.id}
                        className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col gap-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="font-mono text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md">
                              {entry.date}
                            </span>
                            {entry.seriesName && (
                              <span className="text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                                {entry.seriesName}
                                {entry.weekNumber > 0
                                  ? ` · Wk ${entry.weekNumber}`
                                  : ""}
                              </span>
                            )}
                            {isLocked ? (
                              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-md border bg-emerald-50 text-emerald-800 border-emerald-200">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Preached
                                <Lock className="w-3 h-3 opacity-60 ml-0.5" />
                              </span>
                            ) : (
                              <select
                                value={entry.status}
                                onChange={(e) =>
                                  onSaveEntry({
                                    ...entry,
                                    status: e.target.value as CalendarEntryStatus,
                                    updatedAt: new Date().toISOString(),
                                  })
                                }
                                className={`text-xs font-semibold px-2 py-0.5 rounded-md border cursor-pointer ${
                                  STATUS_META[entry.status].badgeClass
                                }`}
                              >
                                <option value="planned">Planned</option>
                                <option value="drafting">Drafting</option>
                                <option value="ready">Ready</option>
                                <option value="preached">Mark Preached</option>
                              </select>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => onOpenOrCreateSermon(entry)}
                              className="px-3 py-1.5 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              <span>
                                {linkedSermon ? "Open Sermon" : "Draft Sermon"}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteEntry(entry.id)}
                              title="Remove from calendar"
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                          <div className="sm:col-span-5">
                            {isLocked ? (
                              <div className="font-serif font-bold text-slate-900 text-sm">
                                {entry.title}
                              </div>
                            ) : (
                              <input
                                type="text"
                                value={entry.title}
                                maxLength={200}
                                onChange={(e) =>
                                  onSaveEntry({
                                    ...entry,
                                    title: e.target.value,
                                    updatedAt: new Date().toISOString(),
                                  })
                                }
                                className="w-full font-serif font-bold text-slate-900 text-sm bg-transparent border-b border-transparent hover:border-slate-200 focus:border-amber-500 focus:outline-none py-0.5"
                              />
                            )}
                          </div>
                          <div className="sm:col-span-3 flex items-center gap-1.5 text-xs text-slate-600">
                            <BookOpen className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                            {isLocked ? (
                              <span className="font-medium">
                                {entry.passage || "No passage set"}
                              </span>
                            ) : (
                              <input
                                type="text"
                                value={entry.passage}
                                maxLength={120}
                                placeholder="Add passage..."
                                onChange={(e) =>
                                  onSaveEntry({
                                    ...entry,
                                    passage: e.target.value,
                                    updatedAt: new Date().toISOString(),
                                  })
                                }
                                className="w-full text-xs font-medium text-slate-700 bg-transparent border-b border-transparent hover:border-slate-200 focus:border-amber-500 focus:outline-none py-0.5"
                              />
                            )}
                          </div>
                          <div className="sm:col-span-4">
                            <input
                              type="text"
                              value={entry.notes}
                              maxLength={3000}
                              placeholder={
                                isLocked
                                  ? "Post-sermon reflection notes..."
                                  : "Series theme or worship notes..."
                              }
                              onChange={(e) =>
                                onSaveEntry({
                                  ...entry,
                                  notes: e.target.value,
                                  updatedAt: new Date().toISOString(),
                                })
                              }
                              className="w-full text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1 focus:bg-white focus:border-amber-500 focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
