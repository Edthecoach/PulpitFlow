import React, { useEffect, useState } from "react";
import { User } from "firebase/auth";
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Loader2,
  LogIn,
  LogOut,
  RefreshCw,
  X,
} from "lucide-react";
import { CloudUserProfile } from "../types/preacherTools";

interface CloudSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  authReady: boolean;
  isSyncing: boolean;
  lastSyncedAt: string | null;
  syncError: string | null;
  profile: CloudUserProfile;
  counts: {
    sermons: number;
    bookmarks: number;
    illustrations: number;
    calendarEntries: number;
  };
  onSignIn: () => void;
  onSignOut: () => void;
  onSyncNow: () => void;
  onUpdateProfile: (profile: CloudUserProfile) => void;
}

export const CloudSyncModal: React.FC<CloudSyncModalProps> = ({
  isOpen,
  onClose,
  user,
  authReady,
  isSyncing,
  lastSyncedAt,
  syncError,
  profile,
  counts,
  onSignIn,
  onSignOut,
  onSyncNow,
  onUpdateProfile,
}) => {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [churchName, setChurchName] = useState(profile.churchName);
  const [targetMins, setTargetMins] = useState(profile.defaultTargetMinutes);

  useEffect(() => {
    setDisplayName(profile.displayName);
    setChurchName(profile.churchName);
    setTargetMins(profile.defaultTargetMinutes);
  }, [profile]);

  if (!isOpen) return null;

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      displayName: displayName.trim() || "Pastor",
      churchName: churchName.trim(),
      defaultTargetMinutes: Math.max(5, Math.min(120, Number(targetMins) || 30)),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-slate-50/80">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                user
                  ? "bg-emerald-700 text-white"
                  : "bg-amber-800 text-white"
              }`}
            >
              {user ? (
                <Cloud className="w-4 h-4" />
              ) : (
                <CloudOff className="w-4 h-4" />
              )}
            </div>
            <div>
              <h2 className="font-serif font-bold text-slate-900 text-base">
                Cloud Sync Across Devices
              </h2>
              <p className="text-xs text-slate-500">
                Study on your laptop, preach from your tablet
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70"
            aria-label="Close Cloud Sync"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {!authReady ? (
            <div className="py-8 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Checking sign-in status...</span>
            </div>
          ) : !user ? (
            <div className="space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Sign in with Google to automatically back up and sync your{" "}
                <strong className="text-slate-800">
                  sermons, bookmarks, study notes, Illustration Vault, and
                  Preaching Calendar
                </strong>{" "}
                privately across all your devices.
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 border border-slate-200 rounded-xl p-3">
                <div className="text-slate-600">
                  Sermons ready:{" "}
                  <strong className="text-slate-900">{counts.sermons}</strong>
                </div>
                <div className="text-slate-600">
                  Bookmarks:{" "}
                  <strong className="text-slate-900">{counts.bookmarks}</strong>
                </div>
                <div className="text-slate-600">
                  Vault items:{" "}
                  <strong className="text-slate-900">
                    {counts.illustrations}
                  </strong>
                </div>
                <div className="text-slate-600">
                  Calendar dates:{" "}
                  <strong className="text-slate-900">
                    {counts.calendarEntries}
                  </strong>
                </div>
              </div>

              {syncError && (
                <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
                  {syncError}
                </div>
              )}

              <button
                type="button"
                onClick={onSignIn}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-800 hover:bg-amber-900 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In with Google to Enable Sync</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span className="truncate">
                      Signed in as {user.email || user.displayName}
                    </span>
                  </div>
                  <div className="text-[11px] text-emerald-800/80 mt-0.5">
                    {isSyncing
                      ? "Syncing with cloud..."
                      : lastSyncedAt
                      ? `Last synced ${lastSyncedAt}`
                      : "Connected and ready"}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onSyncNow}
                  disabled={isSyncing}
                  className="px-3 py-1.5 rounded-lg bg-white border border-emerald-200 hover:bg-emerald-100/60 text-emerald-900 text-xs font-semibold flex items-center gap-1.5 shrink-0 disabled:opacity-50"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`}
                  />
                  <span>Sync Now</span>
                </button>
              </div>

              {syncError && (
                <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg p-3">
                  {syncError}
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 border border-slate-200 rounded-xl p-3">
                <div className="text-slate-600">
                  Sermons:{" "}
                  <strong className="text-slate-900">{counts.sermons}</strong>
                </div>
                <div className="text-slate-600">
                  Bookmarks:{" "}
                  <strong className="text-slate-900">{counts.bookmarks}</strong>
                </div>
                <div className="text-slate-600">
                  Illustrations:{" "}
                  <strong className="text-slate-900">
                    {counts.illustrations}
                  </strong>
                </div>
                <div className="text-slate-600">
                  Calendar Dates:{" "}
                  <strong className="text-slate-900">
                    {counts.calendarEntries}
                  </strong>
                </div>
              </div>

              <form
                onSubmit={handleSaveProfile}
                className="space-y-3 pt-2 border-t border-slate-100"
              >
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Preacher Preferences
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-600">
                      Your Name
                    </label>
                    <input
                      type="text"
                      maxLength={120}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:bg-white text-slate-800"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-600">
                      Church / Ministry
                    </label>
                    <input
                      type="text"
                      maxLength={160}
                      value={churchName}
                      onChange={(e) => setChurchName(e.target.value)}
                      placeholder="Optional"
                      className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg bg-slate-50 focus:bg-white text-slate-800"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <label className="text-xs text-slate-600">
                    Default Preach Countdown (mins)
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={120}
                    value={targetMins}
                    onChange={(e) => setTargetMins(Number(e.target.value))}
                    className="w-20 px-2.5 py-1.5 text-xs font-mono border border-slate-200 rounded-lg bg-slate-50 text-slate-800"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 flex items-center gap-1.5"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-lg bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold transition-colors"
                  >
                    Save Preferences
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
