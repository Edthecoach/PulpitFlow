import React, { useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCopy,
  Download,
  ExternalLink,
  FileText,
  Film,
  HelpCircle,
  Link2,
  Play,
  Printer,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";

const SOP_PROGRESS_STORAGE_KEY = "pulpitflow_sop_checklist_v1";
const TUTORIAL_VIDEO_STORAGE_KEY = "pulpitflow_tutorial_video_url_v1";

interface SOPStep {
  id: string;
  action: string;
  detail: string;
}

interface SOPModule {
  code: string;
  title: string;
  purpose: string;
  estTime: string;
  sectionLabel: string;
  ctaLabel: string;
  ctaKey:
    | "reader"
    | "manuscript"
    | "blocks"
    | "notes"
    | "preach"
    | "archive"
    | "sync";
  steps: SOPStep[];
  proTip: string;
}

const SOP_MODULES: SOPModule[] = [
  {
    code: "SOP-01",
    title: "Starting a Sermon & Studying Scripture",
    purpose:
      "Select your preaching passage, compare Bible translations side-by-side, and capture verse-by-verse exegetical insights before drafting.",
    estTime: "5–10 mins",
    sectionLabel: "Left Pane · Bible & Exegesis",
    ctaLabel: "Open Scripture Picker",
    ctaKey: "reader",
    steps: [
      {
        id: "sop1-1",
        action: "Choose your Book, Chapter, and Verse Range",
        detail:
          "Use the Book/Chapter dropdowns or click Picker in the Left Pane to isolate your exact preaching passage. The Bible Reader smoothly scrolls to your target verse.",
      },
      {
        id: "sop1-2",
        action: "Anchor one or multiple passages from different books",
        detail:
          "Click Set as Sermon Text to anchor your primary passage. To base your sermon on two or more verses from different books in any mode (Expository, Textual, or Topical), open Details → Sermon Passages, browse to each verse and click + Add (or type references like Psalm 23:1-4 and John 10:11), then click AI Generate All, Generate Outline, or Rebuild to weave every passage together.",
      },
      {
        id: "sop1-3",
        action: "Compare two translations side-by-side",
        detail:
          "Click Compare in the Bible toolbar to open Parallel Bible View (WEB, KJV, ASV, BBE) and spot phrasing nuances verse by verse.",
      },
      {
        id: "sop1-4",
        action: "Explore Book Intro, Verse Notes & Key Bible Word Lookup",
        detail:
          "Click Book Intro beside any chapter header for author, setting, big picture, and Christ connection. Tap any verse number to switch between Plain & Clear or Deep Exegesis, tap highlighted Key Words for plain-English & Hebrew/Greek definitions, highlight verses, or save personal Verse Notes.",
      },
      {
        id: "sop1-5",
        action: "Use Commentaries, Study Guides (SOAP / OIA / Lectio) & Reading Plans",
        detail:
          "Toggle Plain & Clear vs. Deep Exegesis inside Commentaries, insert 1-click SOAP, Inductive OIA, or Lectio Divina prompts inside the Scratchpad, and track starter plans (Gospel of John, Foundations, Psalms) or any of the 66 books under Bookmarks → Reading & Study Plans.",
      },
    ],
    proTip:
      "Click Quote Verse into Sermon on any selected verse to drop a formatted Scripture block directly at your cursor.",
  },
  {
    code: "SOP-02",
    title: "Drafting in Manuscript & Instant Type-to-Insert Scripture",
    purpose:
      "Write a natural, spoken-cadence manuscript with 1-tap Scripture insertion and high-visibility pulpit cues.",
    estTime: "15–30 mins",
    sectionLabel: "Right Pane · Manuscript Tab",
    ctaLabel: "Open Manuscript Editor",
    ctaKey: "manuscript",
    steps: [
      {
        id: "sop2-1",
        action: "Start from a Pastoral Template, open passage, or Duplicate Sermon",
        detail:
          "Open the Sermon Switcher in the top-left bar and click New / Templates to start from your open passage, clone your current sermon, or pick a ready-made template (Expository 3-Point, Topical, Funeral / Memorial, Wedding, Communion, Midweek Devotional, or Blank Canvas). Expand Details to edit Series, Date, Big Idea, or Homiletical Mode.",
      },
      {
        id: "sop2-2",
        action: "Use Instant Type-to-Insert Scripture while typing",
        detail:
          "Simply type any reference like Psalm 121:1-2, John 3:16, or Rom 8:28. A blue suggestion bar appears above the editor—click Insert Verse to pull the full text in your active translation.",
      },
      {
        id: "sop2-3",
        action: "Add [PAUSE], [SLIDE], [RESPONSE], and [READ ALOUD] cues",
        detail:
          "Use the manuscript toolbar to drop delivery cues. Highlight any key sentence or prayer and click [READ ALOUD] to wrap it in an unmistakable callout block for Preach Mode.",
      },
      {
        id: "sop2-4",
        action: "Monitor speaking duration in real time",
        detail:
          "Check the bottom status bar for Word Count and Estimated Preach Time, and toggle your natural pace (120 / 140 / 160 WPM) to keep your message on schedule.",
      },
    ],
    proTip:
      "Use H2 headings for your main sermon points in Manuscript—Preach Mode automatically turns them into your bottom 'Up Next' jump list.",
  },
  {
    code: "SOP-03",
    title: "Building with Color-Coded Modular Sermon Blocks",
    purpose:
      "Structure and rearrange your sermon visually using modular cards that can be collapsed, locked for tablet safety, and preached directly.",
    estTime: "10–15 mins",
    sectionLabel: "Right Pane · Blocks Tab",
    ctaLabel: "Open Modular Blocks",
    ctaKey: "blocks",
    steps: [
      {
        id: "sop3-1",
        action: "Add color-coded blocks or import from your Manuscript",
        detail:
          "Open the Blocks tab and add Main Point, Scripture, Story, Quote, Application, or Question cards—or click Pull from Manuscript to convert an existing draft into blocks automatically.",
      },
      {
        id: "sop3-2",
        action: "Pull Scripture directly inside any block",
        detail:
          "Type a reference inside a block's title or body (e.g., Phil 4:6-7) and tap the inline Insert Verse button to populate the exact verse text.",
      },
      {
        id: "sop3-3",
        action: "Reorder movements by drag-and-drop or touch arrows",
        detail:
          "Drag the grip handle on desktop—or tap the Up/Down arrow buttons on iPad and tablets—to adjust the flow of your message effortlessly.",
      },
      {
        id: "sop3-4",
        action: "Collapse for big-picture review & Lock before Sunday",
        detail:
          "Use Collapse All to inspect your sermon flow at a glance, and toggle Lock on finished blocks so stray taps on a tablet never alter your notes.",
      },
      {
        id: "sop3-5",
        action: "Sync to Manuscript or click Preach Blocks directly",
        detail:
          "Click Send to Manuscript if you want a compiled rich-text draft, or click Preach Blocks to step straight into Preach Mode with color-coded pulpit cards.",
      },
    ],
    proTip:
      "All modular blocks automatically sync across your devices when Cloud Sync is enabled.",
  },
  {
    code: "SOP-04",
    title: "Organizing Raw Notes, Outlines & Audio Rehearsal",
    purpose:
      "Turn scattered study thoughts into logical preaching order, budget your sermon timing, and rehearse aloud before Sunday.",
    estTime: "10–15 mins",
    sectionLabel: "Right Pane · Notes, Outline & Voice",
    ctaLabel: "Open Notes Organizer",
    ctaKey: "notes",
    steps: [
      {
        id: "sop4-1",
        action: "Organize rough notes into preaching cards",
        detail:
          "Open the Notes tab, paste raw thoughts or bullet points, choose a framework (Expository Flow, Law & Gospel, Narrative Arc, or Classic 3-Point), and organize them into clean cards.",
      },
      {
        id: "sop4-2",
        action: "Set your movement time budget in Outline",
        detail:
          "Open the Outline tab to assign target minutes to your Introduction, Main Points, and Conclusion so your message hits your church's service window.",
      },
      {
        id: "sop4-3",
        action: "Use AI Assist for Word Studies, Illustrations & Polish",
        detail:
          "Open AI Assist in the Studio bar to run Greek/Hebrew word studies, generate passage-grounded intro illustrations, or polish transitions for spoken delivery.",
      },
      {
        id: "sop4-4",
        action: "Rehearse with Text-to-Speech or Dictate voice memos",
        detail:
          "Open Voice to listen to your manuscript read aloud (highlighting overly long 30+ word sentences), dictate live by microphone, or transcribe recorded audio in Audio Studio.",
      },
    ],
    proTip:
      "Listening to your manuscript at 1.1x speed on Saturday evening quickly catches tongue-twisters and abrupt transitions.",
  },
  {
    code: "SOP-05",
    title: "Sunday Morning Delivery in Preach Mode",
    purpose:
      "Deliver your message calmly from a tablet, laptop, or phone with clear pacing, zero screen sleep, and effortless point-to-point navigation.",
    estTime: "2–3 mins setup",
    sectionLabel: "Top Bar · Preach Button",
    ctaLabel: "Launch Preach Mode",
    ctaKey: "preach",
    steps: [
      {
        id: "sop5-1",
        action: "Choose your Preach Source (5 options)",
        detail:
          "Click Preach in the top right and choose whether to preach from your Full Manuscript, Modular Blocks, Sermon Notes, Pulpit Outline, or Study & Verse Notes.",
      },
      {
        id: "sop5-2",
        action: "Toggle Show Scripture & adjust Pulpit Font Size (A- / A+)",
        detail:
          "Turn on Show Scripture to keep your active Bible passage (plus your personal verse notes) visible right beside your preaching notes.",
      },
      {
        id: "sop5-3",
        action: "Verify Screen Wake Lock & start your Countdown Timer",
        detail:
          "Ensure Awake On is active so your tablet never dims mid-sermon. Pick your target sermon duration (15–60 min) in Countdown mode (or switch to Stopwatch) and press Play. The progress bar subtly shifts amber at 5 mins remaining and rose at 1 min.",
      },
      {
        id: "sop5-4",
        action: "Navigate smoothly with the bottom 'Up Next' Jump Bar",
        detail:
          "Glance at the calm bottom bar to see your current section and 'Up Next:' preview. Tap Next/Prev, tap 'Up Next', or open the Section Jump list to move immediately to any point.",
      },
    ],
    proTip:
      "In Blocks, Notes, or Outline mode, tapping any card marks it as your active preaching point and softly dims completed sections above it.",
  },
  {
    code: "SOP-06",
    title: "Archive Search, Illustration Vault, Calendar & Handouts",
    purpose:
      "Reuse past research effortlessly, plan upcoming sermon series, and equip your congregation with Sunday handouts.",
    estTime: "5–10 mins",
    sectionLabel: "Top Bar · Sermon Switcher & Menu",
    ctaLabel: "Open Sermon Archive",
    ctaKey: "archive",
    steps: [
      {
        id: "sop6-1",
        action: "Search across your entire Sermon Archive",
        detail:
          "Open Search Sermon Archive from the top-left sermon dropdown or Menu to search every sermon's title, series, passage, Big Idea, manuscript, blocks, notes, and outline—with instant snippet previews and 1-click Open or Preach.",
      },
      {
        id: "sop6-2",
        action: "Build and reuse your Illustration & Quote Vault",
        detail:
          "Open Menu → Illustration & Quote Vault to save stories, quotes, history, metaphors, and prayers with topic tags, and insert any saved entry into your current sermon in one click.",
      },
      {
        id: "sop6-3",
        action: "Map out series in the Preaching Calendar",
        detail:
          "Open Menu → Series & Preaching Calendar to schedule Sunday dates, track Planned → Drafting → Ready → Preached status, and launch or create linked sermons.",
      },
      {
        id: "sop6-4",
        action: "Generate a Bulletin Handout & Small Group Guide",
        detail:
          "Open Menu → Bulletin & Small Group Guide to auto-generate printable fill-in-the-blank congregation notes and 5–7 small group discussion questions from your active sermon.",
      },
      {
        id: "sop6-5",
        action: "Share via QR Code & Link or Export backups anytime",
        detail:
          "Click the QR button in the top bar (or Menu → Share Link & QR Code) to share PulpitFlow, a specific Scripture passage, or a scannable Sermon Summary card as a link, downloadable PNG slide graphic, or printable card. You can also export Markdown (.md), Copy Plain Text, or Print Manuscript anytime.",
      },
    ],
    proTip:
      "When preaching a recurring topic or holiday, run Full Archive Search first so you can see how you preached that passage in past years.",
  },
  {
    code: "SOP-07",
    title: "Cloud Sync, Dark Mode & Offline Tablet Install (PWA)",
    purpose:
      "Prepare your laptop and Sunday tablet so your sermons stay automatically backed up and ready even if church Wi-Fi drops.",
    estTime: "3–5 mins (one-time)",
    sectionLabel: "Top Bar · Cloud, Theme & Install",
    ctaLabel: "Open Cloud Sync",
    ctaKey: "sync",
    steps: [
      {
        id: "sop7-1",
        action: "Sign in to Cloud Sync Across Devices",
        detail:
          "Click the Cloud icon in the top bar (or Menu → Cloud Sync) and sign in with Google. Your sermons, modular blocks, bookmarks, verse notes, illustrations, and preaching calendar sync privately to your account.",
      },
      {
        id: "sop7-2",
        action: "Install PulpitFlow onto your Tablet or Phone",
        detail:
          "Click Install App in the top header (or Menu → Install Tablet App). On iPad/iPhone Safari, tap Share → Add to Home Screen so PulpitFlow opens full-screen like a native app.",
      },
      {
        id: "sop7-3",
        action: "Open Sunday's passage once online to cache it offline",
        detail:
          "PulpitFlow automatically caches the app shell, fonts, and Bible passages you load. An amber offline notice appears if Wi-Fi drops while keeping your sermons readable and preachable.",
      },
      {
        id: "sop7-4",
        action: "Customize Dark Mode, Font Size & Split Layout",
        detail:
          "Toggle the Moon/Sun icon for Dark Background study, use A- / A+ for comfortable Scripture size, and use Bible | Split | Write + Layout (Side-by-Side or Top/Bottom) to fit any screen.",
      },
    ],
    proTip:
      "Before stepping on stage, switch your tablet to Do Not Disturb mode—PulpitFlow works smoothly even in Airplane Mode once your sermon is loaded.",
  },
];

function parseSafeVideoSource(rawUrl: string): {
  kind: "iframe" | "video" | "invalid";
  src: string;
  label: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) return { kind: "invalid", src: "", label: "" };

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { kind: "invalid", src: "", label: "" };
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return { kind: "invalid", src: "", label: "" };
  }

  const host = parsed.hostname.toLowerCase();

  // YouTube
  if (
    host === "www.youtube.com" ||
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtu.be"
  ) {
    let videoId = "";
    if (host === "youtu.be") {
      videoId = parsed.pathname.replace(/^\/+/, "").split("/")[0] || "";
    } else if (parsed.pathname.startsWith("/embed/")) {
      videoId = parsed.pathname.split("/embed/")[1]?.split("/")[0] || "";
    } else if (parsed.pathname.startsWith("/shorts/")) {
      videoId = parsed.pathname.split("/shorts/")[1]?.split("/")[0] || "";
    } else {
      videoId = parsed.searchParams.get("v") || "";
    }
    if (/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
      return {
        kind: "iframe",
        src: `https://www.youtube.com/embed/${videoId}?rel=0`,
        label: "YouTube Tutorial Video",
      };
    }
  }

  // Vimeo
  if (host === "vimeo.com" || host === "www.vimeo.com" || host === "player.vimeo.com") {
    const match = parsed.pathname.match(/\/(\d{6,14})/);
    if (match) {
      return {
        kind: "iframe",
        src: `https://player.vimeo.com/video/${match[1]}`,
        label: "Vimeo Tutorial Video",
      };
    }
  }

  // Google Drive shared video (great for NotebookLM downloaded Video Overviews!)
  if (host === "drive.google.com") {
    const fileMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    const idParam = parsed.searchParams.get("id");
    const fileId = fileMatch?.[1] || idParam || "";
    if (/^[a-zA-Z0-9_-]{10,}$/.test(fileId)) {
      return {
        kind: "iframe",
        src: `https://drive.google.com/file/d/${fileId}/preview`,
        label: "Google Drive / NotebookLM Video",
      };
    }
  }

  // Direct MP4 / WebM / Ogg video link
  if (/\.(mp4|webm|ogg|m4v)(\?.*)?$/i.test(parsed.pathname + parsed.search)) {
    return {
      kind: "video",
      src: parsed.toString(),
      label: "Direct Tutorial Video",
    };
  }

  return { kind: "invalid", src: "", label: "" };
}

export function buildNotebookLMSOPMarkdown(): string {
  const lines: string[] = [
    "# PulpitFlow — Complete Pastoral SOP & Training Manual",
    "",
    "> **Purpose:** This Standard Operating Procedure (SOP) provides step-by-step instructions for preachers, pastors, and Bible teachers using **PulpitFlow — Sermon Prep & Scripture Studio** from initial passage study through Sunday morning pulpit delivery.",
    "> **NotebookLM Tip:** Upload this file directly into Google NotebookLM (notebooklm.google.com) to generate a narrated Video Overview or Audio Overview walkthrough for your ministry team or new users.",
    "",
    "---",
    "",
    "## Workspace Overview at a Glance",
    "- **Left Pane (Scripture & Study Studio):** 66-book Bible Reader with collapsible Book Intro cards, Plain & Clear ↔ Deep Exegesis toggle, One-Tap Key Word & Greek/Hebrew Lookup, Parallel Translation Comparison (WEB, KJV, ASV, BBE), 3-color Verse Highlighter, Personal Verse Notes, Bookmarks & Reading/Book-Study Plans, Commentaries, Cross-References, and Scratchpad with 1-click SOAP / Inductive OIA / Lectio Divina study guides.",
    "- **Right Pane (Sermon Studio — 4 Writing Modes):** Full Manuscript Editor (with Instant Type-to-Insert Scripture and `[PAUSE]`, `[SLIDE]`, `[RESPONSE]`, `[READ ALOUD]` cues), Color-Coded Modular Sermon Blocks (Drag, Collapse & Lock), AI Sermon Notes Organizer, and Outline Builder with Time Budget.",
    "- **Top Bar & Menu Tools:** Sermon Switcher (with Pastoral Templates & 1-Click Duplicate), Full Sermon Archive Search, Illustration & Quote Vault, Series & Preaching Calendar, Bulletin Handout & Small Group Guide, Cloud Sync Across Devices, Dark Background Mode, Flexible Split Layouts, and Installable Offline Tablet App (PWA).",
    "- **Preach Mode (Pulpit Delivery):** Distraction-free preaching from 5 sources (Manuscript, Blocks, Sermon Notes, Outline, or Study Notes) with optional Side-by-Side Scripture, Countdown Timer & Stopwatch, Screen Wake Lock, and the calm bottom 'Up Next' Peek-Ahead & Quick Jump Bar.",
    "",
    "## Key Benefits of Using PulpitFlow",
    "1. **Study & Write Without Tab-Hopping:** Read Scripture, compare translations, highlight verses, review commentaries, and write your sermon on one split screen.",
    "2. **Reclaim Hours Every Week:** Start fast from pastoral templates (Expository, Topical, Funeral, Wedding, Communion) or duplicate an existing sermon layout.",
    "3. **Preach Your Way:** Switch effortlessly between full Manuscript, drag-and-drop Modular Blocks, organized Notes, or timed Outlines—with instant type-to-insert Scripture.",
    "4. **Calm Pulpit Confidence:** Distraction-free Preach Mode with Screen Wake Lock, Countdown Timer, highlighted `[PAUSE]` / `[READ ALOUD]` cues, and bottom 'Up Next' navigation.",
    "5. **Offline Sanctuary Reliability:** Install as an offline-ready tablet or desktop app (PWA) backed by Google Cloud Sync across devices.",
    "6. **Compounding Lifetime Library & Church Discipleship:** Search every past sermon and illustration in seconds, plan series on the Preaching Calendar, and generate Sunday Bulletin Handouts & Small Group Guides in one click.",
    "",
    "---",
    "",
  ];

  for (const mod of SOP_MODULES) {
    lines.push(`## ${mod.code}: ${mod.title}`);
    lines.push(`**Location:** ${mod.sectionLabel} | **Estimated Time:** ${mod.estTime}`);
    lines.push(`**Objective:** ${mod.purpose}`);
    lines.push("");
    mod.steps.forEach((step, idx) => {
      lines.push(`${idx + 1}. **${step.action}** — ${step.detail}`);
    });
    lines.push("");
    lines.push(`> **Pastoral Pro Tip:** ${mod.proTip}`);
    lines.push("");
    lines.push("---");
    lines.push("");
  }

  lines.push("## Quick Sunday Morning Pre-Pulpit Checklist");
  lines.push("- [ ] Open your sermon and confirm Cloud Sync shows up to date.");
  lines.push("- [ ] Lock any finalized Modular Blocks so stray tablet taps cannot edit your notes.");
  lines.push("- [ ] Click **Preach**, verify **Awake On** (Screen Wake Lock), and set your Countdown target (15–60 min).");
  lines.push("- [ ] Toggle **Show Scripture** if you want the Bible passage visible alongside your notes.");
  lines.push("- [ ] Use the bottom **Up Next** bar to move calmly from point to point.");
  lines.push("");

  return lines.join("\n");
}

interface SermonSOPGuideProps {
  onBackToManuscript: () => void;
  onOpenFeatures: () => void;
  onOpenBenefits?: () => void;
  onTriggerAction: (key: SOPModule["ctaKey"]) => void;
  onNotify: (msg: string) => void;
}

export const SermonSOPGuide: React.FC<SermonSOPGuideProps> = ({
  onBackToManuscript,
  onOpenFeatures,
  onOpenBenefits,
  onTriggerAction,
  onNotify,
}) => {
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(
    () => {
      try {
        const raw = localStorage.getItem(SOP_PROGRESS_STORAGE_KEY);
        if (raw) return JSON.parse(raw);
      } catch {}
      return {};
    }
  );

  const [expandedCodes, setExpandedCodes] = useState<Record<string, boolean>>({
    "SOP-01": true,
    "SOP-02": true,
    "SOP-03": false,
    "SOP-04": false,
    "SOP-05": true,
    "SOP-06": false,
    "SOP-07": false,
  });

  const [savedVideoUrl, setSavedVideoUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(TUTORIAL_VIDEO_STORAGE_KEY) || "";
    } catch {
      return "";
    }
  });
  const [videoUrlInput, setVideoUrlInput] = useState<string>(savedVideoUrl);
  const [showVideoConfig, setShowVideoConfig] = useState<boolean>(false);
  const [localVideoBlobUrl, setLocalVideoBlobUrl] = useState<string>("");
  const [localVideoFileName, setLocalVideoFileName] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const totalSteps = useMemo(
    () => SOP_MODULES.reduce((sum, m) => sum + m.steps.length, 0),
    []
  );
  const completedCount = useMemo(
    () => Object.values(completedSteps).filter(Boolean).length,
    [completedSteps]
  );
  const progressPct =
    totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  const parsedVideo = useMemo(
    () => parseSafeVideoSource(savedVideoUrl),
    [savedVideoUrl]
  );

  const toggleStep = (stepId: string) => {
    setCompletedSteps((prev) => {
      const next = { ...prev, [stepId]: !prev[stepId] };
      try {
        localStorage.setItem(SOP_PROGRESS_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const resetChecklist = () => {
    setCompletedSteps({});
    try {
      localStorage.removeItem(SOP_PROGRESS_STORAGE_KEY);
    } catch {}
    onNotify("SOP onboarding checklist reset.");
  };

  const setAllExpanded = (open: boolean) => {
    const next: Record<string, boolean> = {};
    for (const m of SOP_MODULES) next[m.code] = open;
    setExpandedCodes(next);
  };

  const handleDownloadNotebookLMSOP = () => {
    const md = buildNotebookLMSOPMarkdown();
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "PulpitFlow-SOP-Training-Manual.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onNotify(
      "Downloaded PulpitFlow-SOP-Training-Manual.md (ready for NotebookLM!)"
    );
  };

  const handleCopySOPMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(buildNotebookLMSOPMarkdown());
      onNotify("Copied full SOP manual to clipboard — paste straight into NotebookLM!");
    } catch {
      onNotify("Could not copy automatically. Use Download for NotebookLM instead.");
    }
  };

  const handlePrintSOPPdf = () => {
    document.body.classList.add("printing-sop");
    const cleanup = () => {
      document.body.classList.remove("printing-sop");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    window.setTimeout(() => {
      window.print();
    }, 60);
    window.setTimeout(cleanup, 4000);
  };

  const handleSaveVideoUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = videoUrlInput.trim();
    if (!trimmed) {
      setSavedVideoUrl("");
      try {
        localStorage.removeItem(TUTORIAL_VIDEO_STORAGE_KEY);
      } catch {}
      setShowVideoConfig(false);
      onNotify("Tutorial video link cleared.");
      return;
    }
    const checked = parseSafeVideoSource(trimmed);
    if (checked.kind === "invalid") {
      onNotify(
        "Please paste a valid YouTube, Google Drive, Vimeo, or direct .mp4/.webm link."
      );
      return;
    }
    if (localVideoBlobUrl) {
      URL.revokeObjectURL(localVideoBlobUrl);
      setLocalVideoBlobUrl("");
      setLocalVideoFileName("");
    }
    setSavedVideoUrl(trimmed);
    try {
      localStorage.setItem(TUTORIAL_VIDEO_STORAGE_KEY, trimmed);
    } catch {}
    setShowVideoConfig(false);
    onNotify(`Attached ${checked.label} to your SOP Guide!`);
  };

  const handleUploadLocalVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      onNotify("Please choose a video file (.mp4, .webm, or .mov).");
      return;
    }
    if (localVideoBlobUrl) {
      URL.revokeObjectURL(localVideoBlobUrl);
    }
    const objUrl = URL.createObjectURL(file);
    setLocalVideoBlobUrl(objUrl);
    setLocalVideoFileName(file.name);
    setShowVideoConfig(false);
    onNotify(`Loaded "${file.name}" into the tutorial player.`);
    e.target.value = "";
  };

  const clearVideo = () => {
    if (localVideoBlobUrl) {
      URL.revokeObjectURL(localVideoBlobUrl);
      setLocalVideoBlobUrl("");
      setLocalVideoFileName("");
    }
    setSavedVideoUrl("");
    setVideoUrlInput("");
    try {
      localStorage.removeItem(TUTORIAL_VIDEO_STORAGE_KEY);
    } catch {}
    onNotify("Tutorial video removed.");
  };

  const hasActiveVideo =
    Boolean(localVideoBlobUrl) || parsedVideo.kind !== "invalid";

  return (
    <div className="max-w-3xl mx-auto py-7 px-5 sm:px-9 space-y-7">
      {/* Header Banner */}
      <div className="p-5 rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/90 via-white to-stone-50 shadow-2xs space-y-4">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-900 bg-amber-100/80 px-2.5 py-0.5 rounded-md">
              <HelpCircle className="w-3.5 h-3.5 text-amber-800" />
              <span>Standard Operating Procedure · Training Manual</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight font-serif">
              How to Use PulpitFlow (Step-by-Step SOP &amp; Video Hub)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
              Follow these 7 pastoral procedures from Scripture study to Sunday
              pulpit delivery, print a PDF copy for your church team, or export
              this SOP directly into <strong>NotebookLM</strong> to generate a
              narrated tutorial video.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            {onOpenBenefits && (
              <button
                type="button"
                onClick={onOpenBenefits}
                className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
              >
                Benefits
              </button>
            )}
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

        {/* Export & Print SOP Action Row */}
        <div className="flex items-center justify-between gap-2 flex-wrap pt-3 border-t border-amber-200/60">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleDownloadNotebookLMSOP}
              className="px-3 py-1.5 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold flex items-center gap-1.5 shadow-2xs transition-colors"
              title="Download a clean Markdown SOP file ready to upload to Google NotebookLM"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download SOP for NotebookLM (.md)</span>
            </button>
            <button
              type="button"
              onClick={handleCopySOPMarkdown}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Copy the entire SOP text so you can paste it into NotebookLM as a source"
            >
              <ClipboardCopy className="w-3.5 h-3.5 text-amber-800" />
              <span>Copy for NotebookLM</span>
            </button>
            <button
              type="button"
              onClick={handlePrintSOPPdf}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Print this step-by-step SOP or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5 text-amber-800" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tutorial Video Hub (NotebookLM / YouTube / Google Drive / MP4) */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-2xs overflow-hidden">
        <div className="px-4 py-3 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <Film className="w-4 h-4 text-amber-800" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              PulpitFlow Tutorial Video (NotebookLM / Walkthrough Slot)
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowVideoConfig((v) => !v)}
              className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5"
            >
              <Link2 className="w-3.5 h-3.5 text-amber-800" />
              <span>{hasActiveVideo ? "Change Video" : "Attach Video"}</span>
            </button>
            {hasActiveVideo && (
              <button
                type="button"
                onClick={clearVideo}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                title="Remove tutorial video"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Video Attachment / NotebookLM Workflow Panel */}
        {(showVideoConfig || !hasActiveVideo) && (
          <div className="p-4 sm:p-5 space-y-4 bg-white">
            {!hasActiveVideo && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/70 space-y-1">
                  <div className="font-mono font-bold text-amber-900">
                    1. Export SOP
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Click <strong>Download SOP for NotebookLM (.md)</strong>{" "}
                    above to save the complete PulpitFlow training guide.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/70 space-y-1">
                  <div className="font-mono font-bold text-amber-900">
                    2. Generate in NotebookLM
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Upload the file at{" "}
                    <a
                      href="https://notebooklm.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-900 font-semibold underline inline-flex items-center gap-0.5"
                    >
                      notebooklm.google.com
                      <ExternalLink className="w-3 h-3" />
                    </a>{" "}
                    and click <strong>Video Overview</strong> (or Audio Overview).
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/70 space-y-1">
                  <div className="font-mono font-bold text-amber-900">
                    3. Embed Right Here
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Upload your exported video to YouTube or Google Drive (or
                    pick the local <code>.mp4</code>) and play it right inside
                    PulpitFlow.
                  </p>
                </div>
              </div>
            )}

            <form
              onSubmit={handleSaveVideoUrl}
              className="flex flex-col sm:flex-row gap-2"
            >
              <input
                type="url"
                value={videoUrlInput}
                onChange={(e) => setVideoUrlInput(e.target.value)}
                placeholder="Paste YouTube, Google Drive share link, Vimeo, or direct .mp4 URL..."
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:border-amber-500 text-xs text-slate-800"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Embed Video</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0"
                title="Play a downloaded NotebookLM MP4/WebM video file from your device"
              >
                <Upload className="w-3.5 h-3.5 text-amber-800" />
                <span>Load Local MP4</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/mp4,video/webm,video/quicktime,video/*"
                onChange={handleUploadLocalVideo}
                className="hidden"
              />
            </form>
          </div>
        )}

        {/* Active Video Player */}
        {hasActiveVideo && (
          <div className="bg-slate-950">
            {localVideoBlobUrl ? (
              <div className="space-y-1">
                <video
                  src={localVideoBlobUrl}
                  controls
                  className="w-full aspect-video max-h-[420px] bg-black"
                />
                <div className="px-4 py-2 bg-slate-900 text-[11px] text-slate-300 flex items-center justify-between">
                  <span className="truncate">Playing: {localVideoFileName}</span>
                  <span className="text-slate-400">Local video preview</span>
                </div>
              </div>
            ) : parsedVideo.kind === "iframe" ? (
              <iframe
                src={parsedVideo.src}
                title={parsedVideo.label}
                className="w-full aspect-video max-h-[420px] border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={parsedVideo.src}
                controls
                className="w-full aspect-video max-h-[420px] bg-black"
              />
            )}
          </div>
        )}
      </div>

      {/* Onboarding Progress Bar & Expand/Collapse Controls */}
      <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-bold text-slate-900">
              New-User Training Progress: {completedCount} / {totalSteps} Steps
              ({progressPct}%)
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setAllExpanded(true)}
              className="px-2 py-1 rounded-md border border-slate-200 hover:bg-slate-50 text-slate-600 font-medium"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={() => setAllExpanded(false)}
              className="px-2 py-1 rounded-md border border-slate-200 hover:bg-slate-50 text-slate-600 font-medium"
            >
              Collapse All
            </button>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetChecklist}
                className="px-2 py-1 rounded-md border border-slate-200 hover:bg-slate-50 text-slate-600 font-medium flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-emerald-600 rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* 7 Interactive Step-by-Step SOP Modules */}
      <div className="space-y-3.5">
        {SOP_MODULES.map((mod) => {
          const isOpen = Boolean(expandedCodes[mod.code]);
          const modDoneCount = mod.steps.filter(
            (st) => completedSteps[st.id]
          ).length;
          const allModDone = modDoneCount === mod.steps.length;

          return (
            <div
              key={mod.code}
              className={`rounded-2xl border bg-white shadow-2xs overflow-hidden transition-colors ${
                allModDone ? "border-emerald-200" : "border-slate-200"
              }`}
            >
              {/* Module Header */}
              <div
                onClick={() =>
                  setExpandedCodes((prev) => ({
                    ...prev,
                    [mod.code]: !prev[mod.code],
                  }))
                }
                className="px-4 py-3.5 cursor-pointer hover:bg-slate-50/70 transition-colors flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="mt-0.5 text-slate-400 shrink-0">
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded border ${
                          allModDone
                            ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                            : "bg-amber-50 text-amber-900 border-amber-200/80"
                        }`}
                      >
                        {mod.code}
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">
                        {mod.sectionLabel} · {mod.estTime}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {modDoneCount}/{mod.steps.length} done
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {mod.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {mod.purpose}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onTriggerAction(mod.ctaKey);
                  }}
                  className="px-2.5 py-1.5 rounded-lg border border-amber-200 bg-amber-50/70 hover:bg-amber-100 text-amber-950 text-xs font-semibold shrink-0 transition-colors"
                >
                  {mod.ctaLabel} →
                </button>
              </div>

              {/* Module Numbered Steps */}
              {isOpen && (
                <div className="px-4 sm:px-5 pb-4 pt-1 border-t border-slate-100 space-y-3">
                  <ol className="space-y-2.5 pt-2">
                    {mod.steps.map((step, idx) => {
                      const checked = Boolean(completedSteps[step.id]);
                      return (
                        <li
                          key={step.id}
                          onClick={() => toggleStep(step.id)}
                          className={`p-3 rounded-xl border cursor-pointer transition-colors flex items-start gap-3 ${
                            checked
                              ? "bg-emerald-50/40 border-emerald-200/80"
                              : "bg-slate-50/50 border-slate-200/70 hover:bg-amber-50/30"
                          }`}
                        >
                          <button
                            type="button"
                            aria-label={`Mark step ${idx + 1} complete`}
                            className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                              checked
                                ? "bg-emerald-600 border-emerald-600 text-white"
                                : "bg-white border-slate-300 text-transparent"
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                          <div className="space-y-0.5 min-w-0">
                            <div
                              className={`text-xs font-bold ${
                                checked
                                  ? "text-emerald-900 line-through opacity-80"
                                  : "text-slate-900"
                              }`}
                            >
                              Step {idx + 1}: {step.action}
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {step.detail}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>

                  <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/70 text-xs text-amber-950 flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                    <span>
                      <strong>Pro Tip:</strong> {mod.proTip}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Printable SOP Container (Only shown during Print / Save as PDF) */}
      <div id="sopPrintArea" className="hidden font-serif text-slate-900 p-8">
        <div className="border-b-2 border-slate-900 pb-4 mb-6">
          <div className="text-xs font-sans uppercase tracking-widest text-slate-500">
            Standard Operating Procedure · Pastoral Training Manual
          </div>
          <h1 className="text-2xl font-bold font-display mt-1">
            PulpitFlow — Sermon Prep &amp; Scripture Studio SOP
          </h1>
          <p className="text-xs font-sans text-slate-600 mt-1">
            Complete 7-part workflow guide from initial Scripture exegesis to
            distraction-free Sunday pulpit delivery.
          </p>
        </div>

        <div className="space-y-6">
          {SOP_MODULES.map((mod) => (
            <div key={mod.code} className="break-inside-avoid">
              <div className="flex items-baseline justify-between border-b border-slate-300 pb-1 mb-2">
                <h2 className="text-base font-bold font-sans">
                  {mod.code}: {mod.title}
                </h2>
                <span className="text-[11px] font-sans text-slate-500">
                  {mod.sectionLabel} · {mod.estTime}
                </span>
              </div>
              <p className="text-xs italic text-slate-700 mb-2">{mod.purpose}</p>
              <ol className="list-decimal pl-5 space-y-1.5 text-xs leading-relaxed">
                {mod.steps.map((st) => (
                  <li key={st.id}>
                    <strong>{st.action}:</strong> {st.detail}
                  </li>
                ))}
              </ol>
              <p className="text-[11px] font-sans text-slate-600 mt-2 pl-2 border-l-2 border-slate-400">
                <strong>Pro Tip:</strong> {mod.proTip}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
