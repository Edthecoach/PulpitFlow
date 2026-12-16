import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  Edit3,
  Plus,
  Quote,
  Search,
  Sparkles,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import {
  IllustrationCategory,
  IllustrationItem,
} from "../types/preacherTools";

interface IllustrationVaultModalProps {
  isOpen: boolean;
  onClose: () => void;
  illustrations: IllustrationItem[];
  currentSermonTitle: string;
  currentPassage: string;
  onSaveIllustration: (item: IllustrationItem) => void;
  onDeleteIllustration: (id: string) => void;
  onInsertIntoSermon: (item: IllustrationItem) => void;
}

const CATEGORIES: IllustrationCategory[] = [
  "Story",
  "Quote",
  "History",
  "Personal",
  "Metaphor",
  "Prayer",
];

export const IllustrationVaultModal: React.FC<IllustrationVaultModalProps> = ({
  isOpen,
  onClose,
  illustrations,
  currentSermonTitle,
  currentPassage,
  onSaveIllustration,
  onDeleteIllustration,
  onInsertIntoSermon,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<IllustrationCategory>("Story");
  const [scriptureRef, setScriptureRef] = useState("");
  const [source, setSource] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [content, setContent] = useState("");
  const [usedIn, setUsedIn] = useState("");
  const [showMobileEditor, setShowMobileEditor] = useState(false);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return illustrations.filter((item) => {
      if (selectedCategory !== "All" && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q) ||
        item.scriptureRef.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [illustrations, searchQuery, selectedCategory]);

  if (!isOpen) return null;

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setCategory("Story");
    setScriptureRef(currentPassage || "");
    setSource("");
    setTagsInput("");
    setContent("");
    setUsedIn("");
  };

  const startEdit = (item: IllustrationItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setCategory(item.category);
    setScriptureRef(item.scriptureRef);
    setSource(item.source);
    setTagsInput(item.tags.join(", "));
    setContent(item.content);
    setUsedIn(item.usedIn);
    setShowMobileEditor(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    const parsedTags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 10);

    const item: IllustrationItem = {
      id: editingId || `ill_${Date.now()}`,
      title: title.trim(),
      category,
      content: content.trim(),
      source: source.trim(),
      scriptureRef: scriptureRef.trim(),
      tags: parsedTags,
      usedIn: usedIn.trim(),
      updatedAt: new Date().toISOString(),
    };
    onSaveIllustration(item);
    resetForm();
    setShowMobileEditor(false);
  };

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
              <Quote className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-serif font-bold text-slate-900 text-base sm:text-lg truncate">
                Illustration &amp; Quote Vault
              </h2>
              <p className="text-xs text-slate-500 truncate">
                Save stories, quotes, and ministry moments — drop them straight into{" "}
                <span className="font-semibold text-slate-700">
                  {currentSermonTitle || "your sermon"}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                resetForm();
                setShowMobileEditor((v) => !v);
              }}
              className="lg:hidden px-3 py-1.5 rounded-lg bg-amber-800 text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{showMobileEditor ? "View List" : "New Entry"}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
              aria-label="Close Illustration Vault"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left: Search & Vault List */}
          <div
            className={`lg:col-span-7 flex flex-col min-h-0 border-r border-slate-200 ${
              showMobileEditor ? "hidden lg:flex" : "flex"
            }`}
          >
            <div className="p-3.5 border-b border-slate-100 space-y-2.5 bg-white">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by topic, tag, author, or Scripture (e.g. grace, Romans 8)..."
                  className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500 text-slate-800"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {["All", ...CATEGORIES].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
                      selectedCategory === cat
                        ? "bg-amber-800 text-white border-amber-800"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/50">
              {filtered.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <Quote className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-700">
                    No matching illustrations found
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Try another keyword or save a new story, quote, or metaphor on the right.
                  </p>
                </div>
              ) : (
                filtered.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] font-semibold uppercase tracking-wide text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                            {item.category}
                          </span>
                          {item.scriptureRef && (
                            <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                              <BookOpen className="w-3 h-3 text-slate-400" />
                              {item.scriptureRef}
                            </span>
                          )}
                        </div>
                        <h3 className="font-serif font-bold text-slate-900 text-sm sm:text-base mt-1">
                          {item.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEdit(item)}
                          title="Edit illustration"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteIllustration(item.id)}
                          title="Delete illustration"
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                      {item.content}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                        {item.source && <span>Source: {item.source}</span>}
                        {item.tags.length > 0 && (
                          <span className="inline-flex items-center gap-1 text-slate-500">
                            <Tag className="w-3 h-3" />
                            {item.tags.join(", ")}
                          </span>
                        )}
                        {item.usedIn && (
                          <span className="text-emerald-700 font-medium">
                            Used in: {item.usedIn}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onInsertIntoSermon(item)}
                        className="px-3 py-1.5 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Insert into Sermon</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right: Add / Edit Form */}
          <form
            onSubmit={handleSubmit}
            className={`lg:col-span-5 flex flex-col min-h-0 bg-white overflow-y-auto p-4 sm:p-5 space-y-3.5 ${
              showMobileEditor ? "flex" : "hidden lg:flex"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-slate-900 text-sm">
                {editingId ? "Edit Vault Entry" : "Add Story or Quote"}
              </h3>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs text-slate-500 hover:text-slate-800 underline"
                >
                  Cancel edit
                </button>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-600">
                Title *
              </label>
              <input
                type="text"
                required
                maxLength={160}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., The Lighthouse Keeper's Oil"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:border-amber-500 text-slate-800"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as IllustrationCategory)
                  }
                  className="w-full px-2.5 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:border-amber-500 text-slate-800"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">
                  Scripture Link
                </label>
                <input
                  type="text"
                  maxLength={120}
                  value={scriptureRef}
                  onChange={(e) => setScriptureRef(e.target.value)}
                  placeholder="e.g., Romans 8:1-2"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:border-amber-500 text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">
                  Author / Source
                </label>
                <input
                  type="text"
                  maxLength={200}
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  placeholder="e.g., C.S. Lewis / Personal"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:border-amber-500 text-slate-800"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="grace, adoption, hope"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:border-amber-500 text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-1 flex-1 flex flex-col">
              <label className="text-xs font-semibold text-slate-600">
                Illustration or Quote Text *
              </label>
              <textarea
                required
                rows={6}
                maxLength={12000}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write the story, quote, historical moment, or pastoral metaphor..."
                className="w-full flex-1 min-h-[140px] px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:border-amber-500 text-slate-800 resize-y leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Check className="w-4 h-4" />
              <span>{editingId ? "Update Entry" : "Save to Vault"}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
