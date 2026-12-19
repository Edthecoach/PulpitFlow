import React, { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import {
  BookOpen,
  Check,
  Copy,
  Download,
  FileText,
  Globe,
  Link2,
  Printer,
  QrCode,
  Share2,
  X,
} from "lucide-react";
import {
  buildAppShareUrl,
  buildPassageShareUrl,
  buildSermonShareUrl,
  getPublicShareOrigin,
  SharedSermonPayload,
} from "../lib/shareLinks";

export type ShareMode = "app" | "passage" | "sermon";

interface ShareQRModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: ShareMode;
  activePassage: string;
  allSermonPassages: string[];
  bibleVersion: string;
  sermonPayload: SharedSermonPayload;
  onNotify: (msg: string) => void;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const ShareQRModal: React.FC<ShareQRModalProps> = ({
  isOpen,
  onClose,
  initialMode = "app",
  activePassage,
  allSermonPassages,
  bibleVersion,
  sermonPayload,
  onNotify,
}) => {
  const [mode, setMode] = useState<ShareMode>(initialMode);
  const [customOrigin, setCustomOrigin] = useState<string>("");
  const [showDomainEditor, setShowDomainEditor] = useState<boolean>(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [qrError, setQrError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setCopied(false);
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const effectiveOrigin = useMemo(() => {
    const trimmed = customOrigin.trim();
    if (trimmed && /^https?:\/\//i.test(trimmed)) {
      return trimmed.replace(/\/+$/, "");
    }
    return getPublicShareOrigin();
  }, [customOrigin]);

  const shareDetails = useMemo(() => {
    if (mode === "app") {
      return {
        url: buildAppShareUrl(effectiveOrigin),
        heading: "PulpitFlow",
        subtitle: "Bible Study & Sermon Prep Workspace",
        helperText:
          "Scan with any phone or iPad camera to open PulpitFlow directly in the browser.",
        truncated: false,
      };
    }

    if (mode === "passage") {
      const passagesList =
        allSermonPassages.length > 1 ? allSermonPassages : [activePassage];
      return {
        url: buildPassageShareUrl(
          {
            passage: passagesList[0] || activePassage,
            extraPassages: passagesList.slice(1),
            version: bibleVersion,
          },
          effectiveOrigin
        ),
        heading:
          passagesList.length > 1
            ? passagesList.join(" · ")
            : activePassage,
        subtitle: `${bibleVersion} · Open directly in Bible Reader`,
        helperText:
          passagesList.length > 1
            ? `Opens all ${passagesList.length} sermon passages together in the Bible Reader.`
            : "Opens this exact Scripture passage directly in the Bible Reader.",
        truncated: false,
      };
    }

    const built = buildSermonShareUrl(sermonPayload, effectiveOrigin);
    const passageSummary =
      sermonPayload.passages.length > 0
        ? sermonPayload.passages.join(" · ")
        : activePassage;
    return {
      url: built.url,
      heading: sermonPayload.title || "Sermon Notes",
      subtitle: passageSummary,
      helperText:
        "Ideal for Sunday slides, bulletins, or small groups. Recipients can read the outline, open every Scripture verse, or save a copy.",
      truncated: built.truncated,
    };
  }, [
    mode,
    effectiveOrigin,
    activePassage,
    allSermonPassages,
    bibleVersion,
    sermonPayload,
  ]);

  useEffect(() => {
    if (!isOpen || !shareDetails.url) return;
    let cancelled = false;
    setQrError(null);

    QRCode.toDataURL(shareDetails.url, {
      width: 640,
      margin: 2,
      errorCorrectionLevel: shareDetails.url.length > 420 ? "L" : "M",
      color: {
        dark: "#0f172a",
        light: "#ffffff",
      },
    })
      .then((dataUrl) => {
        if (!cancelled) setQrDataUrl(dataUrl);
      })
      .catch((err) => {
        if (!cancelled) {
          console.error("QR generation error:", err);
          setQrError("Could not generate QR code for this link.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, shareDetails.url]);

  if (!isOpen) return null;

  const canNativeShare =
    typeof navigator !== "undefined" && typeof navigator.share === "function";

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareDetails.url);
      setCopied(true);
      onNotify("Share link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify("Select the link above to copy it manually");
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title: shareDetails.heading,
        text: `${shareDetails.heading} — ${shareDetails.subtitle}`,
        url: shareDetails.url,
      });
    } catch (err: any) {
      if (err?.name !== "AbortError") {
        handleCopyLink();
      }
    }
  };

  const handleDownloadQrPng = async () => {
    if (!qrDataUrl) return;
    try {
      const canvas = document.createElement("canvas");
      const width = 900;
      const height = 1080;
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Clean warm-white slide/bulletin card background
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);

      // Subtle hairline border
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 4;
      ctx.strokeRect(24, 24, width - 48, height - 48);

      // Draw crisp QR image centered
      const qrImg = new Image();
      await new Promise<void>((resolve, reject) => {
        qrImg.onload = () => resolve();
        qrImg.onerror = () => reject(new Error("QR image load failed"));
        qrImg.src = qrDataUrl;
      });

      const qrSize = 660;
      const qrX = (width - qrSize) / 2;
      const qrY = 84;
      ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

      // Heading
      ctx.fillStyle = "#0f172a";
      ctx.font = "700 34px Georgia, serif";
      ctx.textAlign = "center";
      const clippedHeading =
        shareDetails.heading.length > 42
          ? `${shareDetails.heading.slice(0, 41)}…`
          : shareDetails.heading;
      ctx.fillText(clippedHeading, width / 2, 822);

      // Subtitle
      ctx.fillStyle = "#78350f";
      ctx.font = "600 24px -apple-system, BlinkMacSystemFont, sans-serif";
      const clippedSub =
        shareDetails.subtitle.length > 56
          ? `${shareDetails.subtitle.slice(0, 55)}…`
          : shareDetails.subtitle;
      ctx.fillText(clippedSub, width / 2, 872);

      // Quiet footer instruction
      ctx.fillStyle = "#64748b";
      ctx.font = "500 20px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.fillText("Scan with your phone camera to open", width / 2, 956);

      const safeSlug = (shareDetails.heading || "pulpitflow")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 40);

      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = `pulpitflow-qr-${safeSlug || "share"}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      onNotify("Downloaded QR Code PNG ready for slides or bulletins");
    } catch {
      onNotify("Could not export QR PNG");
    }
  };

  const handlePrintQrSheet = () => {
    if (!qrDataUrl) return;
    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    document.body.appendChild(iframe);
    const doc = iframe.contentWindow?.document;
    if (!doc) {
      document.body.removeChild(iframe);
      return;
    }

    doc.open();
    doc.write(`<!DOCTYPE html>
      <html>
        <head>
          <title>${escapeHtml(shareDetails.heading)} — QR Code</title>
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
              display: flex;
              align-items: center;
              justify-content: center;
              min-height: 92vh;
              margin: 0;
              color: #0f172a;
              background: #ffffff;
            }
            .card {
              text-align: center;
              border: 1px solid #cbd5e1;
              border-radius: 16px;
              padding: 40px 48px;
              max-width: 460px;
            }
            img {
              width: 300px;
              height: 300px;
              display: block;
              margin: 0 auto 20px auto;
            }
            h1 {
              font-family: Georgia, serif;
              font-size: 24px;
              margin: 0 0 8px 0;
            }
            .sub {
              font-size: 15px;
              color: #78350f;
              font-weight: 600;
              margin: 0 0 16px 0;
            }
            .hint {
              font-size: 13px;
              color: #475569;
              margin: 0 0 12px 0;
            }
            .url {
              font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
              font-size: 11px;
              color: #64748b;
              word-break: break-all;
            }
          </style>
        </head>
        <body>
          <div class="card">
            <img src="${qrDataUrl}" alt="QR Code" />
            <h1>${escapeHtml(shareDetails.heading)}</h1>
            <p class="sub">${escapeHtml(shareDetails.subtitle)}</p>
            <p class="hint">Point your phone camera at this code to open immediately.</p>
            <div class="url">${escapeHtml(
              shareDetails.url.length > 120
                ? `${shareDetails.url.slice(0, 120)}…`
                : shareDetails.url
            )}</div>
          </div>
        </body>
      </html>`);
    doc.close();
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    setTimeout(() => {
      if (document.body.contains(iframe)) {
        document.body.removeChild(iframe);
      }
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-qr-modal-title"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg max-h-[92vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50/80">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-800 text-white flex items-center justify-center shrink-0">
              <QrCode className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2
                id="share-qr-modal-title"
                className="font-serif font-bold text-slate-900 text-base sm:text-lg truncate"
              >
                Share Link &amp; QR Code
              </h2>
              <p className="text-xs text-slate-500 truncate">
                Scan on any phone or tablet, or drop into Sunday slides
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors shrink-0"
            aria-label="Close Share dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Segmented Control */}
        <div className="px-5 pt-4 pb-2">
          <div
            className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200"
            role="tablist"
            aria-label="What to share"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "app"}
              onClick={() => {
                setMode("app");
                setCopied(false);
              }}
              className={`px-2.5 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                mode === "app"
                  ? "bg-white text-amber-950 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>Share App</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "passage"}
              onClick={() => {
                setMode("passage");
                setCopied(false);
              }}
              className={`px-2.5 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                mode === "passage"
                  ? "bg-white text-amber-950 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>This Passage</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "sermon"}
              onClick={() => {
                setMode("sermon");
                setCopied(false);
              }}
              className={`px-2.5 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                mode === "sermon"
                  ? "bg-white text-amber-950 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>This Sermon</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-5 py-4 overflow-y-auto space-y-4">
          {/* QR Visual Focal Anchor */}
          <div className="flex flex-col items-center text-center">
            <div className="qr-code-frame p-4 rounded-2xl border border-slate-200 shadow-xs">
              {qrError ? (
                <div className="w-52 h-52 flex items-center justify-center text-xs text-rose-600 px-4 text-center">
                  {qrError}
                </div>
              ) : qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt={`QR code for ${shareDetails.heading}`}
                  className="w-52 h-52 sm:w-56 sm:h-56 block"
                />
              ) : (
                <div className="w-52 h-52 flex items-center justify-center text-xs text-slate-400">
                  Generating QR…
                </div>
              )}
            </div>

            <div className="mt-3 max-w-sm">
              <h3 className="font-serif font-bold text-slate-900 text-base leading-snug">
                {shareDetails.heading}
              </h3>
              <p className="text-xs font-medium text-amber-900 mt-0.5">
                {shareDetails.subtitle}
              </p>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                {shareDetails.helperText}
              </p>
              {shareDetails.truncated && (
                <p className="text-[11px] text-slate-500 mt-1">
                  Summary trimmed slightly so the QR code scans quickly from a distance.
                </p>
              )}
            </div>
          </div>

          {/* Copyable Share Link Row */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="share-link-input"
                className="text-xs font-semibold text-slate-700 flex items-center gap-1.5"
              >
                <Link2 className="w-3.5 h-3.5 text-amber-800" />
                <span>Shareable Link</span>
              </label>
              <button
                type="button"
                onClick={() => setShowDomainEditor((v) => !v)}
                className="text-[11px] font-medium text-slate-500 hover:text-amber-900 transition-colors"
              >
                {showDomainEditor ? "Hide custom link" : "Custom domain?"}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="share-link-input"
                type="text"
                readOnly
                value={shareDetails.url}
                onFocus={(e) => e.currentTarget.select()}
                className="flex-1 min-w-0 px-3 py-2 text-xs font-mono text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-3.5 py-2 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>

            {showDomainEditor && (
              <div className="pt-1">
                <input
                  type="url"
                  value={customOrigin}
                  onChange={(e) => setCustomOrigin(e.target.value)}
                  placeholder={`Optional: https://sermons.yourchurch.org (default: ${getPublicShareOrigin()})`}
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-amber-500"
                />
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadQrPng}
              disabled={!qrDataUrl}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-40 whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-amber-800" />
              <span>Download QR PNG</span>
            </button>
            <button
              type="button"
              onClick={handlePrintQrSheet}
              disabled={!qrDataUrl}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-40 whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" />
              <span>Print Card</span>
            </button>
          </div>

          {canNativeShare ? (
            <button
              type="button"
              onClick={handleNativeShare}
              className="px-3 py-2 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share…</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 rounded-lg text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
