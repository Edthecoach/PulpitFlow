import React, { useState } from "react";
import { Download, Smartphone, WifiOff, X } from "lucide-react";
import { useOnlineStatus, usePWAInstall } from "../hooks/usePWAInstall";

interface PWAInstallButtonProps {
  variant?: "header" | "menu";
  onInstalled?: () => void;
  onMenuAction?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = "header",
  onInstalled,
  onMenuAction,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok) onInstalled?.();
      onMenuAction?.();
      return;
    }
    setShowGuideModal(true);
  };

  // In header mode, only show compact button when Chromium install prompt or iOS Safari is available
  if (variant === "header" && !isInstallable && !isIOS) {
    return null;
  }

  return (
    <>
      {variant === "header" ? (
        <button
          type="button"
          onClick={handleClick}
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-semibold transition-colors whitespace-nowrap"
          title="Install PulpitFlow onto your tablet or device for offline Sunday access"
        >
          <Download className="w-3.5 h-3.5 text-amber-800" />
          <span>Install App</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="w-full text-left px-3.5 py-2 hover:bg-amber-50/70 text-slate-700 flex items-center justify-between gap-2"
        >
          <span className="flex items-center gap-2.5">
            <Smartphone className="w-3.5 h-3.5 text-amber-800 shrink-0" />
            <span>Install Tablet App (Offline)</span>
          </span>
        </button>
      )}

      {showGuideModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowGuideModal(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-slate-50/80">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-800 text-white flex items-center justify-center">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-slate-900 text-base">
                    Install PulpitFlow for Offline Use
                  </h3>
                  <p className="text-xs text-slate-500">
                    Works on iPad, Android tablets &amp; laptops without Wi-Fi
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70"
                aria-label="Close install instructions"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-sm text-slate-700 leading-relaxed">
              {isIOS ? (
                <ol className="space-y-2.5 list-decimal list-inside">
                  <li>
                    Tap the <strong>Share</strong> icon in your Safari toolbar.
                  </li>
                  <li>
                    Scroll down and tap <strong>Add to Home Screen</strong>.
                  </li>
                  <li>
                    Tap <strong>Add</strong> — PulpitFlow will open full-screen
                    like a native tablet app with cached offline sermons and
                    Scripture.
                  </li>
                </ol>
              ) : (
                <ol className="space-y-2.5 list-decimal list-inside">
                  <li>
                    Open your browser menu (or address bar install icon) on your
                    tablet or computer.
                  </li>
                  <li>
                    Choose <strong>Install PulpitFlow</strong> or{" "}
                    <strong>Add to Home Screen</strong>.
                  </li>
                  <li>
                    Any chapters and sermons you open are cached automatically so
                    they stay ready even if church Wi-Fi drops.
                  </li>
                </ol>
              )}

              <button
                type="button"
                onClick={() => {
                  setShowGuideModal(false);
                  onMenuAction?.();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-800 hover:bg-amber-900 text-white text-sm font-semibold transition-colors"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-800 text-white px-3.5 py-2 text-xs font-semibold shadow-lg border border-amber-700">
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Offline Mode — Local sermons &amp; cached Scripture ready</span>
    </div>
  );
};
