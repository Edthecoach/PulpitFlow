import React, { useEffect, useState } from "react";
import {
  BookOpen,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  Printer,
  QrCode,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { HandoutAndGroupGuide } from "../types/preacherTools";

interface HandoutGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  sermonTitle: string;
  passage: string;
  series: string;
  date: string;
  bigIdea: string;
  manuscriptPlainText: string;
  outlinePoints: { name: string; notes: string }[];
  onNotify: (msg: string) => void;
  onOpenShareQR?: () => void;
}

function buildLocalFallbackGuide(
  sermonTitle: string,
  passage: string,
  series: string,
  date: string,
  bigIdea: string,
  outlinePoints: { name: string; notes: string }[]
): HandoutAndGroupGuide {
  const usablePoints =
    outlinePoints.length > 0
      ? outlinePoints.slice(0, 5)
      : [
          {
            name: "1. Seeing the Heart of the Text",
            notes: `God reveals His faithfulness and truth directly through ${passage}.`,
          },
          {
            name: "2. Resting in the Gospel Promise",
            notes: "Our hope rests completely on what Christ has accomplished for us.",
          },
          {
            name: "3. Walking in Renewed Obedience",
            notes: "Grace empowers joyful daily transformation in our homes and community.",
          },
        ];

  const fillInBlanks = usablePoints.map((pt, idx) => {
    const cleanNote = (pt.notes || pt.name).trim();
    const words = cleanNote
      .replace(/[^a-zA-Z0-9\s'-]/g, "")
      .split(/\s+/)
      .filter((w) => w.length >= 5);
    const chosenWord = words[Math.min(2, Math.max(0, words.length - 1))] || "grace";
    const statementWithBlank = cleanNote.replace(
      new RegExp(`\\b${chosenWord}\\b`, "i"),
      "____________"
    );
    return {
      heading: pt.name || `Point ${idx + 1}`,
      statementWithBlank:
        statementWithBlank === cleanNote
          ? `${cleanNote} — anchored in ____________.`
          : statementWithBlank,
      answerWord: chosenWord,
      scriptureRef: passage,
    };
  });

  return {
    sermonTitle: sermonTitle || "Sunday Message",
    passage: passage || "Romans 8:1-17",
    date: date || new Date().toISOString().slice(0, 10),
    series: series || "Sunday Series",
    bigIdea:
      bigIdea ||
      `Living in the grace and truth revealed in ${passage || "God's Word"}.`,
    memoryVerse: passage || "Romans 8:1",
    fillInBlanks,
    sundayTakeaway: `Write down one specific step of obedience or trust you feel led to take this week in response to ${passage}.`,
    icebreaker:
      "Share one moment this past week where you felt unexpectedly encouraged—or unexpectedly stretched.",
    discussionQuestions: [
      {
        question: `Read ${passage} aloud together. Which phrase or verse stood out to you most during Sunday's message, and why?`,
        scripturePointer: passage,
      },
      {
        question:
          "Where do people in our culture (or in our own hearts) most often struggle to believe the main truth of this passage?",
        scripturePointer: passage,
      },
      {
        question:
          "How does the Gospel—what Jesus has already done for us—change the way we respond to that struggle?",
        scripturePointer: passage,
      },
      {
        question:
          "What would it look like to live out this message in your family, workplace, or neighborhood over the next seven days?",
        scripturePointer: passage,
      },
      {
        question:
          "Who is one person in your life who needs to hear or experience this encouragement this week?",
        scripturePointer: passage,
      },
    ],
    weeklyChallenge: `Re-read ${passage} three times this week and pray through the Big Idea each morning before starting your day.`,
    closingPrayer: `Lord, thank You for speaking to us through ${passage}. Write Your truth on our hearts, strengthen us by Your Spirit, and send us out to love and serve others in Jesus' name. Amen.`,
  };
}

export const HandoutGuideModal: React.FC<HandoutGuideModalProps> = ({
  isOpen,
  onClose,
  sermonTitle,
  passage,
  series,
  date,
  bigIdea,
  manuscriptPlainText,
  outlinePoints,
  onNotify,
  onOpenShareQR,
}) => {
  const [activeTab, setActiveTab] = useState<"bulletin" | "smallgroup">("bulletin");
  const [showAnswers, setShowAnswers] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [guide, setGuide] = useState<HandoutAndGroupGuide>(() =>
    buildLocalFallbackGuide(
      sermonTitle,
      passage,
      series,
      date,
      bigIdea,
      outlinePoints
    )
  );

  useEffect(() => {
    if (isOpen) {
      setGuide(
        buildLocalFallbackGuide(
          sermonTitle,
          passage,
          series,
          date,
          bigIdea,
          outlinePoints
        )
      );
    }
  }, [isOpen, sermonTitle, passage, series, date, bigIdea, outlinePoints]);

  if (!isOpen) return null;

  const handleGenerateWithAi = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/gemini/handout-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sermonTitle,
          passage,
          series,
          date,
          bigIdea,
          manuscriptText: manuscriptPlainText.slice(0, 7000),
          outlinePoints,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not generate handout guide");
      }
      if (data.guide) {
        setGuide(data.guide);
        onNotify("Generated tailored Bulletin Handout & Small Group Guide");
      }
    } catch (err: any) {
      onNotify(err?.message || "Using starter draft (AI unavailable right now)");
    } finally {
      setIsGenerating(false);
    }
  };

  const formatMarkdown = () => {
    if (activeTab === "bulletin") {
      const lines = [
        `# ${guide.sermonTitle}`,
        `**${guide.passage}** · ${guide.series} · ${guide.date}`,
        "",
        `> **Big Idea:** ${guide.bigIdea}`,
        "",
        "## Sermon Notes",
        ...guide.fillInBlanks.map(
          (item, i) =>
            `${i + 1}. **${item.heading}** (${item.scriptureRef})\n   ${
              showAnswers
                ? item.statementWithBlank.replace(
                    /_{3,}/g,
                    `**${item.answerWord}**`
                  )
                : item.statementWithBlank
            }`
        ),
        "",
        `### My Next Step This Week`,
        guide.sundayTakeaway,
        "",
        "Notes: ________________________________________________",
      ];
      return lines.join("\n");
    }

    const lines = [
      `# Small Group Discussion Guide: ${guide.sermonTitle}`,
      `**Scripture:** ${guide.passage} · **Series:** ${guide.series}`,
      "",
      `> **Big Idea:** ${guide.bigIdea}`,
      "",
      `## Icebreaker`,
      guide.icebreaker,
      "",
      `## Discussion Questions`,
      ...guide.discussionQuestions.map(
        (q, i) => `${i + 1}. ${q.question} *(${q.scripturePointer})*`
      ),
      "",
      `## Weekly Practice`,
      guide.weeklyChallenge,
      "",
      `## Closing Prayer`,
      guide.closingPrayer,
    ];
    return lines.join("\n");
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(formatMarkdown());
    onNotify(
      activeTab === "bulletin"
        ? "Copied Bulletin Handout to clipboard"
        : "Copied Small Group Guide to clipboard"
    );
  };

  const handleDownload = () => {
    const md = formatMarkdown();
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(guide.sermonTitle || "sermon")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")}-${
      activeTab === "bulletin" ? "bulletin-handout" : "small-group-guide"
    }.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onNotify("Downloaded Markdown sheet");
  };

  const handlePrintSheet = () => {
    const htmlContent =
      activeTab === "bulletin"
        ? `
        <h1>${guide.sermonTitle}</h1>
        <p class="meta">${guide.passage} &middot; ${guide.series} &middot; ${guide.date}</p>
        <div class="box"><strong>Big Idea:</strong> ${guide.bigIdea}</div>
        <h2>Sermon Notes</h2>
        ${guide.fillInBlanks
          .map(
            (item, idx) => `
          <div class="point">
            <div class="pt-head">${idx + 1}. ${item.heading} <span>(${item.scriptureRef})</span></div>
            <div class="pt-body">${
              showAnswers
                ? item.statementWithBlank.replace(
                    /_{3,}/g,
                    `<strong style="text-decoration:underline">${item.answerWord}</strong>`
                  )
                : item.statementWithBlank
            }</div>
          </div>
        `
          )
          .join("")}
        <div class="takeaway">
          <strong>My Next Step This Week:</strong>
          <p>${guide.sundayTakeaway}</p>
          <div class="line"></div>
          <div class="line"></div>
        </div>
      `
        : `
        <h1>Small Group Discussion Guide</h1>
        <p class="meta">${guide.sermonTitle} &middot; ${guide.passage} &middot; ${guide.series}</p>
        <div class="box"><strong>Big Idea:</strong> ${guide.bigIdea}</div>
        <h2>1. Icebreaker</h2>
        <p>${guide.icebreaker}</p>
        <h2>2. Discussion Questions</h2>
        <ol>
          ${guide.discussionQuestions
            .map(
              (q) =>
                `<li>${q.question} <span class="ref">(${q.scripturePointer})</span></li>`
            )
            .join("")}
        </ol>
        <h2>3. Weekly Application Challenge</h2>
        <p>${guide.weeklyChallenge}</p>
        <h2>4. Closing Prayer</h2>
        <p><em>${guide.closingPrayer}</em></p>
      `;

    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);
    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(`<!doctype html><html><head><title>${guide.sermonTitle}</title>
      <style>
        body { font-family: Georgia, serif; color: #1e293b; max-width: 720px; margin: 32px auto; line-height: 1.6; padding: 0 18px; }
        h1 { font-size: 24px; margin-bottom: 4px; color: #0f172a; }
        h2 { font-size: 16px; margin-top: 22px; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; }
        .meta { font-family: sans-serif; font-size: 13px; color: #64748b; margin-top: 0; }
        .box { background: #fffbeb; border-left: 4px solid #92400e; padding: 12px 14px; margin: 16px 0; font-size: 14px; }
        .point { margin: 14px 0; }
        .pt-head { font-weight: bold; font-size: 15px; }
        .pt-head span, .ref { font-weight: normal; font-size: 12px; color: #64748b; }
        .pt-body { margin-top: 4px; font-size: 15px; }
        ol li { margin-bottom: 12px; }
        .takeaway { margin-top: 24px; padding-top: 12px; border-top: 1px dashed #cbd5e1; }
        .line { border-bottom: 1px solid #94a3b8; height: 28px; }
      </style></head><body>${htmlContent}</body></html>`);
      doc.close();
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => document.body.removeChild(iframe), 1000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50/80">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-800 text-white flex items-center justify-center shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-serif font-bold text-slate-900 text-base sm:text-lg truncate">
                Bulletin Handout &amp; Small Group Guide
              </h2>
              <p className="text-xs text-slate-500 truncate">
                Turn your sermon into printable Sunday notes and midweek group questions
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors"
            aria-label="Close Handout & Small Group Guide"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Toolbar */}
        <div className="px-5 py-2.5 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setActiveTab("bulletin")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                activeTab === "bulletin"
                  ? "bg-white text-amber-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Bulletin Handout</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("smallgroup")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                activeTab === "smallgroup"
                  ? "bg-white text-amber-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Small Group Guide</span>
            </button>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {activeTab === "bulletin" && (
              <button
                type="button"
                onClick={() => setShowAnswers((v) => !v)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 flex items-center gap-1.5 transition-colors"
              >
                {showAnswers ? (
                  <EyeOff className="w-3.5 h-3.5 text-amber-800" />
                ) : (
                  <Eye className="w-3.5 h-3.5 text-slate-500" />
                )}
                <span>{showAnswers ? "Hide Answers" : "Answer Key"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleGenerateWithAi}
              disabled={isGenerating}
              className="px-3 py-1.5 rounded-lg bg-amber-800 hover:bg-amber-900 disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              {isGenerating ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Sparkles className="w-3.5 h-3.5" />
              )}
              <span>{isGenerating ? "Tailoring..." : "Tailor from Sermon (AI)"}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors"
              title="Copy clean text"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors"
              title="Download Markdown"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
            {onOpenShareQR && (
              <button
                type="button"
                onClick={onOpenShareQR}
                className="px-2.5 py-1.5 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                title="Generate a scannable QR code and shareable link for this sermon"
              >
                <QrCode className="w-3.5 h-3.5 text-amber-800" />
                <span>QR &amp; Link</span>
              </button>
            )}
            <button
              type="button"
              onClick={handlePrintSheet}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Sheet</span>
            </button>
          </div>
        </div>

        {/* Printable Document Preview */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 bg-slate-50">
          <div className="max-w-2xl mx-auto bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-5">
            <div className="border-b border-slate-200 pb-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                {activeTab === "bulletin"
                  ? "Sunday Congregation Notes"
                  : "Midweek Small Group Discussion Guide"}
              </div>
              <h3 className="font-serif font-bold text-slate-900 text-2xl mt-1">
                {guide.sermonTitle}
              </h3>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-1.5">
                <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                  <BookOpen className="w-3.5 h-3.5 text-amber-800" />
                  {guide.passage}
                </span>
                {guide.series && <span>&middot; {guide.series}</span>}
                {guide.date && <span>&middot; {guide.date}</span>}
              </div>
            </div>

            <div className="bg-amber-50/80 border-l-4 border-amber-700 rounded-r-lg px-4 py-3 text-sm text-slate-800">
              <span className="font-bold text-amber-950">Big Idea: </span>
              {guide.bigIdea}
            </div>

            {activeTab === "bulletin" ? (
              <div className="space-y-4">
                <h4 className="font-serif font-bold text-slate-900 text-base">
                  Sermon Fill-in-the-Blank Notes
                </h4>
                <div className="space-y-3.5">
                  {guide.fillInBlanks.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/60 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 text-sm">
                          {idx + 1}. {item.heading}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {item.scriptureRef}
                        </span>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {showAnswers
                          ? item.statementWithBlank
                              .split(/(_{3,})/)
                              .map((part, pIdx) =>
                                /^_{3,}$/.test(part) ? (
                                  <span
                                    key={pIdx}
                                    className="font-bold text-amber-900 underline decoration-amber-600 underline-offset-4 px-1"
                                  >
                                    {item.answerWord}
                                  </span>
                                ) : (
                                  <React.Fragment key={pIdx}>
                                    {part}
                                  </React.Fragment>
                                )
                              )
                          : item.statementWithBlank}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-dashed border-slate-200 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wide text-slate-600">
                    My Next Step This Week
                  </div>
                  <p className="text-sm text-slate-700">{guide.sundayTakeaway}</p>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <h4 className="font-serif font-bold text-slate-900 text-sm uppercase tracking-wide">
                    1. Icebreaker
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {guide.icebreaker}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-serif font-bold text-slate-900 text-sm uppercase tracking-wide">
                    2. Scripture &amp; Discussion Questions
                  </h4>
                  <ol className="space-y-2.5 list-decimal list-inside">
                    {guide.discussionQuestions.map((q, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-slate-800 leading-relaxed"
                      >
                        <span>{q.question}</span>{" "}
                        <span className="text-xs text-slate-500">
                          ({q.scripturePointer})
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-serif font-bold text-slate-900 text-sm uppercase tracking-wide">
                    3. Weekly Application Challenge
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {guide.weeklyChallenge}
                  </p>
                </div>

                <div className="space-y-1.5 bg-slate-50 rounded-lg border border-slate-200 p-4">
                  <h4 className="font-serif font-bold text-slate-900 text-sm uppercase tracking-wide">
                    4. Closing Prayer
                  </h4>
                  <p className="text-sm italic text-slate-700 leading-relaxed">
                    {guide.closingPrayer}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
