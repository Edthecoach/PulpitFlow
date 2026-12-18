import React, { useState } from "react";
import {
  BookOpen,
  Calendar,
  Check,
  Clock,
  Cloud,
  Copy,
  FilePlus2,
  HeartHandshake,
  Layers,
  Mic,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  WifiOff,
} from "lucide-react";

interface AppBenefitsViewProps {
  onBackToManuscript: () => void;
  onOpenHowTo: () => void;
  onOpenFeatures: () => void;
  onOpenTemplates: () => void;
  onNotify: (msg: string) => void;
}

interface BenefitCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  impact: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: "amber" | "blue" | "emerald" | "purple" | "rose";
}

const CORE_BENEFITS: BenefitCard[] = [
  {
    id: "unified-study",
    tag: "Focused Exegesis",
    title: "Study Scripture & Write Without Tab-Hopping",
    description:
      "Read any of the 66 books, compare translations side-by-side, highlight verses, keep verse-by-verse study notes, and view scholarly commentaries right beside your manuscript.",
    impact: "Keeps your mind anchored in the biblical text instead of scattered across five open apps.",
    icon: BookOpen,
    accent: "amber",
  },
  {
    id: "faster-prep",
    tag: "Save Hours Weekly",
    title: "Start Faster While Preserving Your Pastoral Voice",
    description:
      "Launch from ready-made templates (Sunday Expository, Topical, Funeral, Wedding, Communion), duplicate a series structure, or let the Notes Organizer arrange your own brainstormed notes into a logical flow.",
    impact: "Eliminates blank-page friction—especially helpful for bi-vocational pastors and unexpected pastoral occasions.",
    icon: Clock,
    accent: "emerald",
  },
  {
    id: "flexible-writing",
    tag: "Preach Your Way",
    title: "Manuscript, Modular Blocks, or Timed Outline",
    description:
      "Draft in full prose, snap together color-coded drag-and-drop Sermon Blocks (Main Point, Scripture, Story, Quote, Application), or preach from a crisp time-budgeted outline—with instant type-to-insert Scripture.",
    impact: "Adapts to how you naturally think and speak, rather than forcing one rigid format.",
    icon: Layers,
    accent: "blue",
  },
  {
    id: "pulpit-calm",
    tag: "Sunday Confidence",
    title: "Distraction-Free Delivery & Built-In Pacing",
    description:
      "Preach Mode keeps your screen awake, displays a calm live countdown timer, highlights [PAUSE] and [READ ALOUD] cues, and includes a bottom “Up Next” peek-ahead bar for effortless jumps.",
    impact: "Helps you maintain eye contact with your congregation and finish on time without rushing the Gospel.",
    icon: ShieldCheck,
    accent: "amber",
  },
  {
    id: "offline-reliability",
    tag: "Always Ready",
    title: "Works Offline on iPad, Tablet, Phone & Desktop",
    description:
      "Install PulpitFlow as a native-feel Progressive Web App (PWA) so your active sermons, modular blocks, and cached passages remain accessible even if sanctuary Wi-Fi goes down.",
    impact: "Zero Sunday-morning panic when church internet is slow or offline.",
    icon: WifiOff,
    accent: "purple",
  },
  {
    id: "lifetime-archive",
    tag: "Compounding Wisdom",
    title: "A Searchable Lifetime Sermon & Illustration Library",
    description:
      "Search across every title, Scripture reference, manuscript, block, and study note in seconds—and save stories, quotes, and metaphors inside your reusable Illustration Vault.",
    impact: "Years of faithful study stay organized, searchable, and reusable whenever you revisit a passage or theme.",
    icon: Search,
    accent: "blue",
  },
  {
    id: "church-discipleship",
    tag: "Beyond Sunday",
    title: "Turn One Sermon Into Bulletin Handouts & Group Guides",
    description:
      "Transform your finished message into a print-ready Sunday Bulletin fill-in-the-blank handout and a Midweek Small Group discussion guide in one click.",
    impact: "Extends Sunday's teaching into living rooms all week without extra Saturday-night formatting.",
    icon: Users,
    accent: "emerald",
  },
  {
    id: "planning-sync",
    tag: "Sync & Rhythm",
    title: "Plan Multi-Week Series & Sync Across Devices",
    description:
      "Map upcoming Sundays on the Preaching Calendar, rehearse aloud with Text-to-Speech or voice dictation, and keep everything synced across your study desk and pulpit tablet via Cloud Sync.",
    impact: "Brings steady, prayerful rhythm to your preaching year from study to sanctuary.",
    icon: Cloud,
    accent: "rose",
  },
];

const ACCENT_MAP: Record<
  BenefitCard["accent"],
  { iconBox: string; tag: string }
> = {
  amber: {
    iconBox: "bg-amber-100 text-amber-900",
    tag: "bg-amber-50 text-amber-900 border-amber-200/80",
  },
  blue: {
    iconBox: "bg-blue-100 text-blue-800",
    tag: "bg-blue-50 text-blue-800 border-blue-200/80",
  },
  emerald: {
    iconBox: "bg-emerald-100 text-emerald-800",
    tag: "bg-emerald-50 text-emerald-800 border-emerald-200/80",
  },
  purple: {
    iconBox: "bg-purple-100 text-purple-800",
    tag: "bg-purple-50 text-purple-800 border-purple-200/80",
  },
  rose: {
    iconBox: "bg-rose-100 text-rose-800",
    tag: "bg-rose-50 text-rose-800 border-rose-200/80",
  },
};

export function buildBenefitsPlainText(): string {
  const lines = [
    "Why Preachers Use PulpitFlow — Key Benefits",
    "==========================================",
    "",
    ...CORE_BENEFITS.map(
      (b, idx) =>
        `${idx + 1}. ${b.title} (${b.tag})\n   ${b.description}\n   Result: ${b.impact}`
    ),
  ];
  return lines.join("\n\n");
}

export const AppBenefitsView: React.FC<AppBenefitsViewProps> = ({
  onBackToManuscript,
  onOpenHowTo,
  onOpenFeatures,
  onOpenTemplates,
  onNotify,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyBenefits = async () => {
    try {
      await navigator.clipboard.writeText(buildBenefitsPlainText());
      setCopied(true);
      onNotify("Copied PulpitFlow benefits summary to clipboard");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify("Could not access clipboard in this browser");
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-6 sm:px-10 space-y-7">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/90 via-white to-stone-50 shadow-2xs space-y-4">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-900 bg-amber-100/80 px-2.5 py-0.5 rounded-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-800" />
              <span>Why PulpitFlow</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight font-serif">
              Benefits of Using PulpitFlow
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
              Built specifically for the real rhythm of pastoral ministry—helping
              you move from deep biblical study to clear, confident Sunday
              delivery with less friction and zero clutter.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={onOpenHowTo}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
            >
              How To Use
            </button>
            <button
              type="button"
              onClick={onOpenFeatures}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
            >
              All Features
            </button>
            <button
              type="button"
              onClick={onBackToManuscript}
              className="px-3 py-1.5 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold shadow-2xs transition-colors"
            >
              Back to Manuscript
            </button>
          </div>
        </div>

        {/* 3 At-a-Glance Impact Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-amber-200/60">
          <div className="p-3 rounded-xl bg-white/90 border border-slate-200/80 space-y-0.5">
            <div className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-800" />
              <span>Reclaim Prep Hours</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Templates, instant Scripture insertion, and 1-click handouts remove repetitive busywork.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white/90 border border-slate-200/80 space-y-0.5">
            <div className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
              <Mic className="w-3.5 h-3.5 text-amber-800" />
              <span>Preach with Calm Focus</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Clean pulpit display, screen wake lock, live pacing timer, and quick section peek-ahead.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white/90 border border-slate-200/80 space-y-0.5">
            <div className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-800" />
              <span>Grow a Lifetime Library</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Offline-ready tablet app with Cloud Sync, full archive search, and Illustration Vault.
            </p>
          </div>
        </div>
      </div>

      {/* 8 Concrete Benefits Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            8 Practical Ways PulpitFlow Strengthens Your Ministry
          </h3>
          <button
            type="button"
            onClick={handleCopyBenefits}
            className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                <span>Copied Summary</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-amber-800" />
                <span>Copy Benefits List</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {CORE_BENEFITS.map((benefit, index) => {
            const Icon = benefit.icon;
            const styles = ACCENT_MAP[benefit.accent];
            return (
              <div
                key={benefit.id}
                className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${styles.iconBox}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-mono font-semibold text-slate-400">
                        0{index + 1}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${styles.tag}`}
                    >
                      {benefit.tag}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 leading-snug">
                    {benefit.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-100 text-[11px] text-amber-950 font-medium leading-relaxed">
                  <span className="text-amber-800 font-semibold">Impact: </span>
                  {benefit.impact}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Who Benefits Most Footer Card */}
      <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/80 space-y-4">
        <div className="flex items-center gap-2">
          <HeartHandshake className="w-4 h-4 text-amber-800" />
          <h3 className="text-sm font-bold text-slate-900">
            Designed for Every Season of Teaching &amp; Preaching
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-white border border-slate-200/80 space-y-1">
            <div className="font-bold text-slate-900">Weekly Pastors</div>
            <p className="text-slate-600 leading-relaxed">
              Keep multi-week series, illustrations, bulletins, and pulpit notes unified in one calm rhythm.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-200/80 space-y-1">
            <div className="font-bold text-slate-900">Bi-Vocational Preachers</div>
            <p className="text-slate-600 leading-relaxed">
              Capture voice memos on the commute, organize raw notes quickly, and start fast with pastoral templates.
            </p>
          </div>
          <div className="p-3 rounded-xl bg-white border border-slate-200/80 space-y-1">
            <div className="font-bold text-slate-900">Bible &amp; Group Teachers</div>
            <p className="text-slate-600 leading-relaxed">
              Use modular blocks, midweek devotional templates, and instant discussion guides to lead engaging studies.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 flex-wrap pt-2 border-t border-slate-200/80">
          <span className="text-xs text-slate-600">
            Ready to put PulpitFlow to work on your next message?
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenTemplates}
              className="px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <FilePlus2 className="w-3.5 h-3.5 text-amber-800" />
              <span>Start from a Template</span>
            </button>
            <button
              type="button"
              onClick={onBackToManuscript}
              className="px-3 py-1.5 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold transition-colors"
            >
              Return to Studio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
