import { User } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db, handleFirestoreError, OperationType } from "./firebase";
import {
  CalendarEntryItem,
  CloudUserProfile,
  IllustrationCategory,
  IllustrationItem,
  SermonBlock,
} from "../types/preacherTools";

export interface SyncableSermon {
  id: string;
  title: string;
  series: string;
  date: string;
  passageTag: string;
  homileticalMode: "expository" | "textual" | "topical";
  bigIdea: string;
  notes: string;
  scratchpad: string;
  rawNotes?: string;
  outline: { id?: string; name: string; minutes: number; notes: string }[];
  organizedNotes?: {
    id: string;
    category: string;
    heading: string;
    scriptureConnection: string;
    organizedContent: string;
    keyBullets: string[];
    transitionToNext: string;
    estimatedMinutes: number;
  }[];
  topicalPassages?: string[];
  titleSuggestions?: string[];
  blocks?: SermonBlock[];
  updatedAt: string;
}

export interface SyncableBookmark {
  id: string;
  book: string;
  chapter: number;
  verseStart: number;
  verseEnd: number;
  version: string;
  reference: string;
  excerpt: string;
  note?: string;
  createdAt: string;
}

export function sanitizeDocId(raw: string): string {
  const cleaned = String(raw || "")
    .replace(/[^a-zA-Z0-9_\-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 120);
  return cleaned || `doc_${Date.now()}`;
}

function clampStr(val: unknown, maxLen: number): string {
  return String(val ?? "").slice(0, maxLen);
}

function clampInt(val: unknown, min: number, max: number, fallback: number): number {
  const n = Math.round(Number(val));
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

const VALID_MODES = new Set(["expository", "textual", "topical"]);
const VALID_CATEGORIES = new Set<IllustrationCategory>([
  "Story",
  "Quote",
  "History",
  "Personal",
  "Metaphor",
  "Prayer",
]);
const VALID_CAL_STATUS = new Set(["planned", "drafting", "ready", "preached"]);

export async function ensureUserProfile(
  user: User,
  defaultTargetMinutes = 30
): Promise<CloudUserProfile> {
  const uid = sanitizeDocId(user.uid);
  const path = `users/${uid}`;
  const ref = doc(db, "users", uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return {
        displayName: String(data.displayName || user.displayName || "Pastor"),
        churchName: String(data.churchName || ""),
        defaultTargetMinutes: clampInt(data.defaultTargetMinutes, 5, 120, 30),
      };
    }
    const profile: CloudUserProfile = {
      displayName: clampStr(user.displayName || user.email?.split("@")[0] || "Pastor", 120),
      churchName: "",
      defaultTargetMinutes: clampInt(defaultTargetMinutes, 5, 120, 30),
    };
    await setDoc(ref, {
      ownerId: user.uid,
      displayName: profile.displayName,
      churchName: profile.churchName,
      defaultTargetMinutes: profile.defaultTargetMinutes,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return profile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateUserProfileInCloud(
  uid: string,
  profile: CloudUserProfile
): Promise<void> {
  const path = `users/${uid}`;
  const ref = doc(db, "users", uid);
  try {
    await updateDoc(ref, {
      displayName: clampStr(profile.displayName, 120),
      churchName: clampStr(profile.churchName, 160),
      defaultTargetMinutes: clampInt(profile.defaultTargetMinutes, 5, 120, 30),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchAllCloudData(uid: string): Promise<{
  sermons: SyncableSermon[];
  bookmarks: SyncableBookmark[];
  verseNotes: Record<string, string>;
  illustrations: IllustrationItem[];
  calendarEntries: CalendarEntryItem[];
}> {
  const safeUid = sanitizeDocId(uid);

  const loadCollection = async <T,>(
    sub: string,
    mapper: (id: string, data: Record<string, any>) => T
  ): Promise<T[]> => {
    const path = `users/${safeUid}/${sub}`;
    try {
      const q = query(
        collection(db, "users", safeUid, sub),
        where("ownerId", "==", uid),
        limit(100)
      );
      const snap = await getDocs(q);
      return snap.docs.map((d) => mapper(d.id, d.data()));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  };

  const [sermons, bookmarks, verseNoteRows, illustrations, calendarEntries] =
    await Promise.all([
      loadCollection<SyncableSermon>("sermons", (id, d) => ({
        id,
        title: String(d.title || "Untitled Sermon"),
        series: String(d.series || ""),
        date: String(d.date || ""),
        passageTag: String(d.passageTag || "Romans 8:1-17"),
        homileticalMode: VALID_MODES.has(d.homileticalMode)
          ? d.homileticalMode
          : "expository",
        bigIdea: String(d.bigIdea || ""),
        notes: String(d.notes || ""),
        scratchpad: String(d.scratchpad || ""),
        rawNotes: String(d.rawNotes || ""),
        outline: Array.isArray(d.outline) ? d.outline : [],
        organizedNotes: Array.isArray(d.organizedNotes) ? d.organizedNotes : [],
        topicalPassages: Array.isArray(d.topicalPassages) ? d.topicalPassages : [],
        titleSuggestions: Array.isArray(d.titleSuggestions) ? d.titleSuggestions : [],
        blocks: Array.isArray(d.blocks) ? d.blocks : [],
        updatedAt:
          d.updatedAt && typeof d.updatedAt.toDate === "function"
            ? d.updatedAt.toDate().toISOString()
            : new Date().toISOString(),
      })),
      loadCollection<SyncableBookmark>("bookmarks", (id, d) => ({
        id,
        book: String(d.book || "Romans"),
        chapter: clampInt(d.chapter, 1, 150, 1),
        verseStart: clampInt(d.verseStart, 1, 200, 1),
        verseEnd: clampInt(d.verseEnd, 1, 200, 1),
        version: String(d.version || "WEB"),
        reference: String(d.reference || ""),
        excerpt: String(d.excerpt || ""),
        note: String(d.note || ""),
        createdAt:
          d.createdAt && typeof d.createdAt.toDate === "function"
            ? d.createdAt.toDate().toISOString()
            : new Date().toISOString(),
      })),
      loadCollection<{ verseKey: string; content: string }>("verseNotes", (_id, d) => ({
        verseKey: String(d.verseKey || ""),
        content: String(d.content || ""),
      })),
      loadCollection<IllustrationItem>("illustrations", (id, d) => ({
        id,
        title: String(d.title || "Untitled"),
        category: VALID_CATEGORIES.has(d.category) ? d.category : "Story",
        content: String(d.content || ""),
        source: String(d.source || ""),
        scriptureRef: String(d.scriptureRef || ""),
        tags: Array.isArray(d.tags) ? d.tags.map(String) : [],
        usedIn: String(d.usedIn || ""),
        updatedAt:
          d.updatedAt && typeof d.updatedAt.toDate === "function"
            ? d.updatedAt.toDate().toISOString()
            : new Date().toISOString(),
      })),
      loadCollection<CalendarEntryItem>("calendarEntries", (id, d) => ({
        id,
        date: String(d.date || new Date().toISOString().slice(0, 10)),
        seriesName: String(d.seriesName || ""),
        weekNumber: clampInt(d.weekNumber, 0, 52, 1),
        title: String(d.title || "Scheduled Sermon"),
        passage: String(d.passage || ""),
        status: VALID_CAL_STATUS.has(d.status) ? d.status : "planned",
        linkedSermonId: String(d.linkedSermonId || ""),
        notes: String(d.notes || ""),
        updatedAt:
          d.updatedAt && typeof d.updatedAt.toDate === "function"
            ? d.updatedAt.toDate().toISOString()
            : new Date().toISOString(),
      })),
    ]);

  const verseNotes: Record<string, string> = {};
  for (const row of verseNoteRows) {
    if (row.verseKey && row.content) {
      verseNotes[row.verseKey] = row.content;
    }
  }

  return { sermons, bookmarks, verseNotes, illustrations, calendarEntries };
}

export async function saveSermonToCloud(
  uid: string,
  sermon: SyncableSermon
): Promise<void> {
  const docId = sanitizeDocId(sermon.id);
  const path = `users/${uid}/sermons/${docId}`;
  const ref = doc(db, "users", uid, "sermons", docId);
  const fields = {
    title: clampStr(sermon.title || "Untitled Sermon", 200),
    series: clampStr(sermon.series || "", 160),
    date: clampStr(sermon.date || "", 32),
    passageTag: clampStr(sermon.passageTag || "", 120),
    homileticalMode: VALID_MODES.has(sermon.homileticalMode)
      ? sermon.homileticalMode
      : "expository",
    bigIdea: clampStr(sermon.bigIdea || "", 1000),
    notes: clampStr(sermon.notes || "", 200000),
    scratchpad: clampStr(sermon.scratchpad || "", 40000),
    rawNotes: clampStr(sermon.rawNotes || "", 80000),
    outline: (sermon.outline || []).slice(0, 30),
    organizedNotes: (sermon.organizedNotes || []).slice(0, 30),
    topicalPassages: (sermon.topicalPassages || []).map(String).slice(0, 30),
    titleSuggestions: (sermon.titleSuggestions || []).map(String).slice(0, 15),
    blocks: (sermon.blocks || []).slice(0, 50),
    updatedAt: serverTimestamp(),
  };

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, fields);
    } else {
      await setDoc(ref, {
        ownerId: uid,
        ...fields,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteSermonFromCloud(
  uid: string,
  sermonId: string
): Promise<void> {
  const docId = sanitizeDocId(sermonId);
  const path = `users/${uid}/sermons/${docId}`;
  try {
    await deleteDoc(doc(db, "users", uid, "sermons", docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveBookmarkToCloud(
  uid: string,
  bm: SyncableBookmark
): Promise<void> {
  const docId = sanitizeDocId(bm.id);
  const path = `users/${uid}/bookmarks/${docId}`;
  const ref = doc(db, "users", uid, "bookmarks", docId);
  const fields = {
    book: clampStr(bm.book || "Romans", 60),
    chapter: clampInt(bm.chapter, 1, 150, 1),
    verseStart: clampInt(bm.verseStart, 1, 200, 1),
    verseEnd: clampInt(bm.verseEnd, 1, 200, 1),
    version: clampStr(bm.version || "WEB", 20),
    reference: clampStr(bm.reference || `${bm.book} ${bm.chapter}:${bm.verseStart}`, 100),
    excerpt: clampStr(bm.excerpt || "", 2000),
    note: clampStr(bm.note || "", 2000),
    updatedAt: serverTimestamp(),
  };

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, fields);
    } else {
      await setDoc(ref, {
        ownerId: uid,
        ...fields,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteBookmarkFromCloud(
  uid: string,
  bookmarkId: string
): Promise<void> {
  const docId = sanitizeDocId(bookmarkId);
  const path = `users/${uid}/bookmarks/${docId}`;
  try {
    await deleteDoc(doc(db, "users", uid, "bookmarks", docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveVerseNoteToCloud(
  uid: string,
  verseKey: string,
  content: string
): Promise<void> {
  const docId = sanitizeDocId(verseKey);
  const path = `users/${uid}/verseNotes/${docId}`;
  const ref = doc(db, "users", uid, "verseNotes", docId);
  const trimmed = clampStr(content, 10000);

  try {
    if (!trimmed.trim()) {
      await deleteDoc(ref);
      return;
    }
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        verseKey: clampStr(verseKey, 120),
        content: trimmed,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ownerId: uid,
        verseKey: clampStr(verseKey, 120),
        content: trimmed,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveIllustrationToCloud(
  uid: string,
  item: IllustrationItem
): Promise<void> {
  const docId = sanitizeDocId(item.id);
  const path = `users/${uid}/illustrations/${docId}`;
  const ref = doc(db, "users", uid, "illustrations", docId);
  const fields = {
    title: clampStr(item.title.trim() || "Untitled Illustration", 160),
    category: VALID_CATEGORIES.has(item.category) ? item.category : "Story",
    content: clampStr(item.content.trim() || " ", 12000),
    source: clampStr(item.source || "", 200),
    scriptureRef: clampStr(item.scriptureRef || "", 120),
    tags: (item.tags || [])
      .map((t) => clampStr(t.trim(), 40))
      .filter(Boolean)
      .slice(0, 10),
    usedIn: clampStr(item.usedIn || "", 200),
    updatedAt: serverTimestamp(),
  };

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, fields);
    } else {
      await setDoc(ref, {
        ownerId: uid,
        ...fields,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteIllustrationFromCloud(
  uid: string,
  illustrationId: string
): Promise<void> {
  const docId = sanitizeDocId(illustrationId);
  const path = `users/${uid}/illustrations/${docId}`;
  try {
    await deleteDoc(doc(db, "users", uid, "illustrations", docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveCalendarEntryToCloud(
  uid: string,
  entry: CalendarEntryItem
): Promise<void> {
  const docId = sanitizeDocId(entry.id);
  const path = `users/${uid}/calendarEntries/${docId}`;
  const ref = doc(db, "users", uid, "calendarEntries", docId);
  const safeDate = /^\d{4}-\d{2}-\d{2}$/.test(entry.date)
    ? entry.date
    : new Date().toISOString().slice(0, 10);

  const fields = {
    date: safeDate,
    seriesName: clampStr(entry.seriesName || "", 160),
    weekNumber: clampInt(entry.weekNumber, 0, 52, 1),
    title: clampStr(entry.title.trim() || "Scheduled Message", 200),
    passage: clampStr(entry.passage || "", 120),
    status: VALID_CAL_STATUS.has(entry.status) ? entry.status : "planned",
    linkedSermonId: clampStr(entry.linkedSermonId || "", 128),
    notes: clampStr(entry.notes || "", 3000),
    updatedAt: serverTimestamp(),
  };

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const existingData = snap.data();
      if (existingData.status === "preached") {
        // Respect terminal-state rule: only update post-sermon reflection notes and link
        await updateDoc(ref, {
          notes: fields.notes,
          linkedSermonId: fields.linkedSermonId,
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(ref, fields);
      }
    } else {
      await setDoc(ref, {
        ownerId: uid,
        ...fields,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCalendarEntryFromCloud(
  uid: string,
  entryId: string
): Promise<void> {
  const docId = sanitizeDocId(entryId);
  const path = `users/${uid}/calendarEntries/${docId}`;
  try {
    await deleteDoc(doc(db, "users", uid, "calendarEntries", docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
