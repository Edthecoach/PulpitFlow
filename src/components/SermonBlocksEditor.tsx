import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  Reorder,
  useDragControls,
} from "motion/react";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Compass,
  FileText,
  GripVertical,
  HelpCircle,
  Loader2,
  Lock,
  MessageSquare,
  Play,
  Plus,
  Quote,
  Sparkles,
  Trash2,
  Unlock,
} from "lucide-react";
import { SermonBlock, SermonBlockType } from "../types/preacherTools";
import {
  detectLatestScriptureRef,
  fetchScriptureExcerpt,
} from "../lib/scriptureAutoInsert";

interface SermonBlocksEditorProps {
  blocks: SermonBlock[];
  bibleVersion: string;
  onChangeBlocks: (next: SermonBlock[]) => void;
  onImportFromManuscript: () => void;
  onSyncToManuscript: () => void;
  onPreachBlocks: () => void;
  onNotify: (msg: string) => void;
}

export const BLOCK_TYPE_CONFIG: Record<
  SermonBlockType,
  {
    label: string;
    stripe: string;
    headerBg: string;
    badge: string;
    placeholder: string;
  }
> = {
  point: {
    label: "Main Point",
    stripe: "border-l-amber-600",
    headerBg: "bg-amber-50/80",
    badge: "bg-amber-100 text-amber-950 border-amber-300",
    placeholder: "Explain the core biblical truth and movement of this point...",
  },
  scripture: {
    label: "Scripture",
    stripe: "border-l-blue-600",
    headerBg: "bg-blue-50/70",
    badge: "bg-blue-100 text-blue-900 border-blue-200",
    placeholder:
      "Type a reference like Psalm 121:1-2 above and tap Pull Verse, or paste text here...",
  },
  story: {
    label: "Story / Illustration",
    stripe: "border-l-emerald-600",
    headerBg: "bg-emerald-50/70",
    badge: "bg-emerald-100 text-emerald-900 border-emerald-200",
    placeholder:
      "Tell the story, personal moment, or metaphor that brings the truth alive...",
  },
  quote: {
    label: "Quote",
    stripe: "border-l-purple-600",
    headerBg: "bg-purple-50/70",
    badge: "bg-purple-100 text-purple-900 border-purple-200",
    placeholder: "Add a memorable theological quote and attribution...",
  },
  application: {
    label: "Application",
    stripe: "border-l-rose-600",
    headerBg: "bg-rose-50/70",
    badge: "bg-rose-100 text-rose-900 border-rose-200",
    placeholder:
      "What concrete step of faith or obedience should the church take this week?",
  },
  question: {
    label: "Question",
    stripe: "border-l-slate-600",
    headerBg: "bg-slate-100/80",
    badge: "bg-slate-200 text-slate-800 border-slate-300",
    placeholder:
      "Ask a reflection or rhetorical question to engage listeners...",
  },
};

const BLOCK_ORDER: SermonBlockType[] = [
  "point",
  "scripture",
  "story",
  "quote",
  "application",
  "question",
];

const REORDER_SPRING = {
  type: "spring" as const,
  stiffness: 460,
  damping: 34,
  mass: 0.85,
};

function renderBlockIcon(type: SermonBlockType) {
  switch (type) {
    case "scripture":
      return <BookOpen className="w-3.5 h-3.5" />;
    case "story":
      return <Sparkles className="w-3.5 h-3.5" />;
    case "quote":
      return <Quote className="w-3.5 h-3.5" />;
    case "application":
      return <Compass className="w-3.5 h-3.5" />;
    case "question":
      return <HelpCircle className="w-3.5 h-3.5" />;
    default:
      return <MessageSquare className="w-3.5 h-3.5" />;
  }
}

interface SermonBlockCardProps {
  block: SermonBlock;
  idx: number;
  total: number;
  bibleVersion: string;
  isFetching: boolean;
  isRecentlyMoved: boolean;
  onUpdate: (id: string, patch: Partial<SermonBlock>) => void;
  onMove: (idx: number, direction: -1 | 1) => void;
  onDelete: (id: string) => void;
  onPullScripture: (block: SermonBlock, sourceText: string) => void;
}

const SermonBlockCard: React.FC<SermonBlockCardProps> = ({
  block,
  idx,
  total,
  bibleVersion,
  isFetching,
  isRecentlyMoved,
  onUpdate,
  onMove,
  onDelete,
  onPullScripture,
}) => {
  const dragControls = useDragControls();
  const [isDragging, setIsDragging] = useState(false);

  const cfg = BLOCK_TYPE_CONFIG[block.type] || BLOCK_TYPE_CONFIG.point;
  const detectedRef =
    !block.locked &&
    detectLatestScriptureRef(
      `${block.scriptureRef || ""} ${block.title} ${block.content}`
    );
  const showQuickPull =
    detectedRef && !block.content.includes(`(${bibleVersion}) — "`);

  return (
    <Reorder.Item
      value={block}
      id={block.id}
      dragListener={false}
      dragControls={dragControls}
      layout="position"
      initial={{ opacity: 0, y: 12, scale: 0.985 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: isDragging ? 1.015 : 1,
      }}
      exit={{
        opacity: 0,
        scale: 0.96,
        y: -8,
        transition: { duration: 0.18, ease: "easeOut" },
      }}
      transition={{
        layout: REORDER_SPRING,
        opacity: { duration: 0.18 },
        scale: { type: "spring", stiffness: 500, damping: 32 },
      }}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => setIsDragging(false)}
      style={{
        position: "relative",
        zIndex: isDragging ? 30 : isRecentlyMoved ? 10 : 1,
      }}
      className={`list-none bg-white rounded-xl border border-slate-200 border-l-4 ${
        cfg.stripe
      } overflow-hidden select-none transition-shadow duration-200 ${
        isDragging
          ? "shadow-xl ring-2 ring-amber-400/90"
          : isRecentlyMoved
          ? "shadow-md ring-2 ring-amber-300/80"
          : "shadow-2xs hover:shadow-xs"
      }`}
    >
      {/* Block Header */}
      <div
        className={`px-3.5 py-2.5 ${cfg.headerBg} border-b border-slate-200/70 flex items-center justify-between gap-2`}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <button
            type="button"
            disabled={Boolean(block.locked)}
            onPointerDown={(e) => {
              if (block.locked) return;
              e.preventDefault();
              dragControls.start(e);
            }}
            className={`p-1 -ml-1 rounded touch-none transition-colors ${
              block.locked
                ? "text-slate-300 cursor-not-allowed"
                : isDragging
                ? "text-amber-800 bg-amber-100/80 cursor-grabbing"
                : "text-slate-400 hover:text-slate-700 hover:bg-white/60 cursor-grab active:cursor-grabbing"
            }`}
            title={
              block.locked
                ? "Unlock block to drag and reorder"
                : "Drag handle to smoothly reorder block"
            }
            aria-label="Drag to reorder block"
          >
            <GripVertical className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onUpdate(block.id, { collapsed: !block.collapsed })}
            className="p-0.5 rounded hover:bg-white/60 text-slate-600 transition-transform"
            title={block.collapsed ? "Expand block" : "Collapse block"}
          >
            {block.collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-semibold shrink-0 ${cfg.badge}`}
          >
            {renderBlockIcon(block.type)}
            <span>{cfg.label}</span>
          </span>

          <input
            type="text"
            value={block.title}
            disabled={Boolean(block.locked)}
            onChange={(e) => onUpdate(block.id, { title: e.target.value })}
            placeholder="Block heading..."
            className="flex-1 min-w-0 bg-transparent font-serif font-bold text-sm text-slate-900 focus:outline-none focus:bg-white/70 px-1.5 py-0.5 rounded disabled:opacity-75 select-text"
          />
        </div>

        {/* Block Controls: Reorder, Lock, Delete */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => onMove(idx, -1)}
            className="p-1.5 rounded hover:bg-white/80 text-slate-500 hover:text-slate-900 disabled:opacity-25 transition-colors"
            title="Move block up"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={idx === total - 1}
            onClick={() => onMove(idx, 1)}
            className="p-1.5 rounded hover:bg-white/80 text-slate-500 hover:text-slate-900 disabled:opacity-25 transition-colors"
            title="Move block down"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onUpdate(block.id, { locked: !block.locked })}
            className={`p-1.5 rounded transition-colors ${
              block.locked
                ? "bg-amber-800 text-white"
                : "hover:bg-white/80 text-slate-500"
            }`}
            title={
              block.locked
                ? "Locked (tap to unlock editing)"
                : "Lock block to prevent accidental tablet edits"
            }
          >
            {block.locked ? (
              <Lock className="w-3.5 h-3.5" />
            ) : (
              <Unlock className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            disabled={Boolean(block.locked)}
            onClick={() => onDelete(block.id)}
            className="p-1.5 rounded hover:bg-rose-100 text-slate-400 hover:text-rose-700 disabled:opacity-25 transition-colors"
            title="Delete block"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Block Body with Smooth Collapse / Expand Animation */}
      <AnimatePresence initial={false} mode="wait">
        {block.collapsed ? (
          <motion.div
            key="collapsed"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              onClick={() => onUpdate(block.id, { collapsed: false })}
              className="px-4 py-2 text-xs text-slate-500 truncate cursor-pointer hover:bg-slate-50 transition-colors"
            >
              {block.content.trim() || "Empty block — tap to expand"}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="p-3.5 space-y-2.5 select-text">
              {block.type === "scripture" && !block.locked && (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={block.scriptureRef || ""}
                    onChange={(e) =>
                      onUpdate(block.id, {
                        scriptureRef: e.target.value,
                      })
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        onPullScripture(block, block.scriptureRef || "");
                      }
                    }}
                    placeholder="Type reference (e.g. Psalm 121:1-2, John 3:16) and press Enter..."
                    className="flex-1 px-3 py-1.5 text-xs bg-blue-50/50 border border-blue-200 rounded-lg text-slate-800 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    disabled={isFetching}
                    onClick={() =>
                      onPullScripture(block, block.scriptureRef || block.title)
                    }
                    className="px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
                  >
                    {isFetching ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <BookOpen className="w-3.5 h-3.5" />
                    )}
                    <span>Pull {bibleVersion}</span>
                  </button>
                </div>
              )}

              <textarea
                value={block.content}
                disabled={Boolean(block.locked)}
                onChange={(e) =>
                  onUpdate(block.id, { content: e.target.value })
                }
                rows={
                  block.type === "quote" || block.type === "question" ? 2 : 4
                }
                placeholder={cfg.placeholder}
                className="w-full text-sm font-serif text-slate-800 leading-relaxed bg-transparent focus:outline-none resize-y disabled:opacity-80"
              />

              {/* Instant Type-to-Insert Scripture suggestion inside any block */}
              {showQuickPull && detectedRef && (
                <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-xs">
                  <span className="text-amber-950 font-medium flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-amber-800" />
                    Detected <strong>{detectedRef.canonicalRef}</strong>
                  </span>
                  <button
                    type="button"
                    disabled={isFetching}
                    onClick={() =>
                      onPullScripture(block, detectedRef.canonicalRef)
                    }
                    className="px-2.5 py-1 rounded-md bg-amber-800 hover:bg-amber-900 text-white font-semibold flex items-center gap-1"
                  >
                    {isFetching ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Plus className="w-3 h-3" />
                    )}
                    <span>Insert {bibleVersion} Text</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Reorder.Item>
  );
};

export const SermonBlocksEditor: React.FC<SermonBlocksEditorProps> = ({
  blocks,
  bibleVersion,
  onChangeBlocks,
  onImportFromManuscript,
  onSyncToManuscript,
  onPreachBlocks,
  onNotify,
}) => {
  const [fetchingBlockId, setFetchingBlockId] = useState<string | null>(null);
  const [recentlyMovedId, setRecentlyMovedId] = useState<string | null>(null);
  const moveHighlightTimerRef = useRef<number | null>(null);

  const flashMovedBlock = (id: string) => {
    setRecentlyMovedId(id);
    if (moveHighlightTimerRef.current !== null) {
      window.clearTimeout(moveHighlightTimerRef.current);
    }
    moveHighlightTimerRef.current = window.setTimeout(() => {
      setRecentlyMovedId(null);
    }, 520);
  };

  const addBlock = (type: SermonBlockType) => {
    const cfg = BLOCK_TYPE_CONFIG[type];
    const nextNum = blocks.filter((b) => b.type === "point").length + 1;
    const newBlock: SermonBlock = {
      id: `blk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      type,
      title: type === "point" ? `Point ${nextNum}` : cfg.label,
      content: "",
      scriptureRef: "",
      collapsed: false,
      locked: false,
    };
    onChangeBlocks([...blocks, newBlock]);
    flashMovedBlock(newBlock.id);
  };

  const updateBlock = (id: string, patch: Partial<SermonBlock>) => {
    onChangeBlocks(
      blocks.map((b) => (b.id === id ? { ...b, ...patch } : b))
    );
  };

  const deleteBlock = (id: string) => {
    const target = blocks.find((b) => b.id === id);
    if (target?.locked) {
      onNotify("Unlock this block before removing it");
      return;
    }
    onChangeBlocks(blocks.filter((b) => b.id !== id));
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= blocks.length) return;
    const next = [...blocks];
    const [moved] = next.splice(index, 1);
    next.splice(targetIdx, 0, moved);
    onChangeBlocks(next);
    flashMovedBlock(moved.id);
  };

  const handlePullScriptureForBlock = async (
    block: SermonBlock,
    sourceText: string
  ) => {
    const detected = detectLatestScriptureRef(sourceText);
    if (!detected) {
      onNotify("Type a reference like Psalm 121:1-2 or John 3:16 first");
      return;
    }
    setFetchingBlockId(block.id);
    try {
      const verseText = await fetchScriptureExcerpt(detected, bibleVersion);
      const quoteLine = `${detected.canonicalRef} (${bibleVersion}) — "${verseText}"`;
      const nextContent =
        block.type === "scripture"
          ? quoteLine
          : block.content.trim()
          ? `${block.content.trim()}\n\n${quoteLine}`
          : quoteLine;
      updateBlock(block.id, {
        title:
          block.type === "scripture"
            ? `${detected.canonicalRef} (${bibleVersion})`
            : block.title,
        scriptureRef: detected.canonicalRef,
        content: nextContent,
      });
      onNotify(`Inserted ${detected.canonicalRef} (${bibleVersion})`);
    } finally {
      setFetchingBlockId(null);
    }
  };

  const allCollapsed =
    blocks.length > 0 && blocks.every((b) => Boolean(b.collapsed));

  return (
    <div className="h-full flex flex-col bg-slate-50/60 overflow-hidden">
      {/* Top Action & Quick-Add Block Strip */}
      <div className="px-4 py-3 bg-white border-b border-slate-200 space-y-2.5 flex-none">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-serif font-bold text-slate-900 text-sm">
              Color-Coded Modular Blocks
            </h3>
            <p className="text-[11px] text-slate-500">
              Drag the grip handle or tap arrows for smooth reordering, collapse
              finished sections, and lock blocks on your tablet.
            </p>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {blocks.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  onChangeBlocks(
                    blocks.map((b) => ({ ...b, collapsed: !allCollapsed }))
                  )
                }
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors"
              >
                {allCollapsed ? "Expand All" : "Collapse All"}
              </button>
            )}
            <button
              type="button"
              onClick={onImportFromManuscript}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium flex items-center gap-1 transition-colors"
              title="Convert your current Manuscript into editable color-coded blocks"
            >
              <FileText className="w-3.5 h-3.5 text-amber-800" />
              <span>Pull from Manuscript</span>
            </button>
            <button
              type="button"
              onClick={onSyncToManuscript}
              disabled={blocks.length === 0}
              className="px-2.5 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 disabled:opacity-40 text-amber-950 text-xs font-semibold transition-colors"
              title="Compile these blocks into your full Manuscript"
            >
              Send to Manuscript
            </button>
            <button
              type="button"
              onClick={onPreachBlocks}
              className="px-2.5 py-1.5 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold flex items-center gap-1 transition-colors"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>Preach Blocks</span>
            </button>
          </div>
        </div>

        {/* Add Block Color-Coded Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <span className="text-[11px] font-semibold text-slate-400 mr-1 whitespace-nowrap">
            + Add Block:
          </span>
          {BLOCK_ORDER.map((type) => {
            const cfg = BLOCK_TYPE_CONFIG[type];
            return (
              <button
                key={type}
                type="button"
                onClick={() => addBlock(type)}
                className={`px-2.5 py-1 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all hover:shadow-2xs whitespace-nowrap shrink-0 ${cfg.badge}`}
              >
                <Plus className="w-3 h-3" />
                <span>{cfg.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Blocks Stack with Live Spring Reordering */}
      <div className="flex-1 overflow-y-auto p-4">
        {blocks.length === 0 ? (
          <div className="max-w-lg mx-auto my-8 bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-3 shadow-2xs">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-center mx-auto">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-serif font-bold text-slate-900 text-base">
              Build your sermon with modular blocks
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Add color-coded blocks above for Main Points, Scripture, Stories,
              Quotes, and Applications — or pull your existing Manuscript
              straight into blocks.
            </p>
            <div className="flex items-center justify-center gap-2 pt-1 flex-wrap">
              <button
                type="button"
                onClick={onImportFromManuscript}
                className="px-3.5 py-2 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold transition-colors"
              >
                Import Existing Manuscript
              </button>
              <button
                type="button"
                onClick={() => addBlock("point")}
                className="px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
              >
                + Start with Point 1
              </button>
            </div>
          </div>
        ) : (
          <Reorder.Group
            axis="y"
            values={blocks}
            onReorder={onChangeBlocks}
            className="space-y-3 m-0 p-0"
          >
            <AnimatePresence initial={false} mode="popLayout">
              {blocks.map((block, idx) => (
                <SermonBlockCard
                  key={block.id}
                  block={block}
                  idx={idx}
                  total={blocks.length}
                  bibleVersion={bibleVersion}
                  isFetching={fetchingBlockId === block.id}
                  isRecentlyMoved={recentlyMovedId === block.id}
                  onUpdate={updateBlock}
                  onMove={moveBlock}
                  onDelete={deleteBlock}
                  onPullScripture={handlePullScriptureForBlock}
                />
              ))}
            </AnimatePresence>
          </Reorder.Group>
        )}
      </div>
    </div>
  );
};
