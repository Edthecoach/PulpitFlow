import { BIBLE_BOOK_CHAPTERS, EMBEDDED_BIBLE } from "../data/bibleData";

export interface DetectedScriptureRef {
  rawMatch: string;
  canonicalRef: string;
  book: string;
  chapter: number;
  verseStart: number;
  verseEnd: number;
}

const BOOK_ALIASES: Record<string, string> = {
  gen: "Genesis",
  ex: "Exodus",
  exod: "Exodus",
  lev: "Leviticus",
  num: "Numbers",
  deut: "Deuteronomy",
  josh: "Joshua",
  judg: "Judges",
  "1 sam": "1 Samuel",
  "2 sam": "2 Samuel",
  "1 kgs": "1 Kings",
  "2 kgs": "2 Kings",
  "1 chr": "1 Chronicles",
  "2 chr": "2 Chronicles",
  neh: "Nehemiah",
  est: "Esther",
  ps: "Psalms",
  psa: "Psalms",
  psalm: "Psalms",
  psalms: "Psalms",
  prov: "Proverbs",
  eccl: "Ecclesiastes",
  isa: "Isaiah",
  jer: "Jeremiah",
  lam: "Lamentations",
  ezek: "Ezekiel",
  dan: "Daniel",
  hos: "Hosea",
  obad: "Obadiah",
  mic: "Micah",
  nah: "Nahum",
  hab: "Habakkuk",
  zeph: "Zephaniah",
  hag: "Haggai",
  zech: "Zechariah",
  mal: "Malachi",
  matt: "Matthew",
  mt: "Matthew",
  mk: "Mark",
  lk: "Luke",
  jn: "John",
  rom: "Romans",
  "1 cor": "1 Corinthians",
  "2 cor": "2 Corinthians",
  gal: "Galatians",
  eph: "Ephesians",
  phil: "Philippians",
  col: "Colossians",
  "1 thess": "1 Thessalonians",
  "2 thess": "2 Thessalonians",
  "1 tim": "1 Timothy",
  "2 tim": "2 Timothy",
  phlm: "Philemon",
  heb: "Hebrews",
  jas: "James",
  "1 pet": "1 Peter",
  "2 pet": "2 Peter",
  "1 jn": "1 John",
  "2 jn": "2 John",
  "3 jn": "3 John",
  rev: "Revelation",
};

const CANONICAL_BOOKS = Object.keys(BIBLE_BOOK_CHAPTERS);

function resolveCanonicalBook(rawBook: string): string | null {
  const cleaned = rawBook.trim().replace(/\.$/, "").replace(/\s+/g, " ");
  const lower = cleaned.toLowerCase();
  if (BOOK_ALIASES[lower]) return BOOK_ALIASES[lower];
  const exact = CANONICAL_BOOKS.find((b) => b.toLowerCase() === lower);
  if (exact) return exact;
  if (lower.length >= 3) {
    const starts = CANONICAL_BOOKS.find((b) =>
      b.toLowerCase().startsWith(lower)
    );
    if (starts) return starts;
  }
  return null;
}

const REF_PATTERN =
  /\b((?:[1-3]\s+)?[A-Za-z]{2,15}\.?(?:\s+of\s+Solomon)?)\s+(\d{1,3}):(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?\b/g;

/**
 * Finds the most recent valid Scripture reference inside a block of text
 * (e.g. "Psalm 121:1-2", "John 3:16", "Rom 8:28").
 */
export function detectLatestScriptureRef(
  text: string
): DetectedScriptureRef | null {
  if (!text || text.length < 4) return null;
  let match: RegExpExecArray | null;
  let latest: DetectedScriptureRef | null = null;
  REF_PATTERN.lastIndex = 0;

  while ((match = REF_PATTERN.exec(text)) !== null) {
    const rawBook = match[1];
    const book = resolveCanonicalBook(rawBook);
    if (!book) continue;
    const chapter = parseInt(match[2], 10);
    const maxChapters = BIBLE_BOOK_CHAPTERS[book] || 150;
    if (chapter < 1 || chapter > maxChapters) continue;

    const verseStart = parseInt(match[3], 10);
    const verseEnd = match[4] ? parseInt(match[4], 10) : verseStart;
    if (verseStart < 1 || verseEnd < verseStart || verseEnd > 200) continue;

    const canonicalRef =
      verseEnd > verseStart
        ? `${book} ${chapter}:${verseStart}-${verseEnd}`
        : `${book} ${chapter}:${verseStart}`;

    latest = {
      rawMatch: match[0],
      canonicalRef,
      book,
      chapter,
      verseStart,
      verseEnd,
    };
  }

  return latest;
}

const fetchedVerseCache: Record<string, string> = {};

/**
 * Fetches exact verse text for a detected Scripture reference in the active translation.
 * Checks cache and embedded offline Bible first, then queries bible-api.com.
 */
export async function fetchScriptureExcerpt(
  ref: DetectedScriptureRef,
  version: string = "WEB"
): Promise<string> {
  const cacheKey = `${ref.canonicalRef}|${version}`;
  if (fetchedVerseCache[cacheKey]) {
    return fetchedVerseCache[cacheKey];
  }

  // Try live translation from bible-api.com (Workbox caches it offline too)
  try {
    const versePart =
      ref.verseEnd > ref.verseStart
        ? `${ref.verseStart}-${ref.verseEnd}`
        : `${ref.verseStart}`;
    const url = `https://bible-api.com/${encodeURIComponent(
      `${ref.book} ${ref.chapter}:${versePart}`
    )}?translation=${version.toLowerCase()}`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.verses) && data.verses.length > 0) {
        const formatted = data.verses
          .map((v: any) =>
            data.verses.length > 1
              ? `(${v.verse}) ${String(v.text).trim()}`
              : String(v.text).trim()
          )
          .join(" ")
          .replace(/\s+/g, " ")
          .trim();
        if (formatted) {
          fetchedVerseCache[cacheKey] = formatted;
          return formatted;
        }
      }
      if (data?.text) {
        const clean = String(data.text).replace(/\s+/g, " ").trim();
        if (clean) {
          fetchedVerseCache[cacheKey] = clean;
          return clean;
        }
      }
    }
  } catch {
    // Fall back to embedded offline verses below
  }

  // Offline embedded Bible fallback
  const embeddedKey = `${ref.book} ${ref.chapter}`;
  const embeddedChapter = EMBEDDED_BIBLE[embeddedKey];
  if (embeddedChapter) {
    const matched = embeddedChapter.filter(
      (v) => v.v >= ref.verseStart && v.v <= ref.verseEnd
    );
    if (matched.length > 0) {
      const formatted = matched
        .map((v) => (matched.length > 1 ? `(${v.v}) ${v.text}` : v.text))
        .join(" ");
      fetchedVerseCache[cacheKey] = formatted;
      return formatted;
    }
  }

  return `[${ref.canonicalRef} (${version}) — Connect online once to cache this verse text]`;
}

/**
 * Parses any human-entered Scripture reference string—either a verse/range
 * ("Psalm 23:1-4", "John 10:11") or a whole chapter ("Romans 8", "Psalm 23")—
 * and returns its verse text in the requested translation.
 */
export async function fetchReferenceStringExcerpt(
  refStr: string,
  version: string = "WEB"
): Promise<{ canonicalRef: string; text: string }> {
  const cleaned = (refStr || "").trim();
  if (!cleaned) return { canonicalRef: "", text: "" };

  // 1. Try verse-level match first
  const detected = detectLatestScriptureRef(cleaned);
  if (detected) {
    const text = await fetchScriptureExcerpt(detected, version);
    return { canonicalRef: detected.canonicalRef, text };
  }

  // 2. Fallback: whole chapter match (e.g. "Psalm 23", "Romans 8", "1 Cor 13")
  const chapterMatch = cleaned.match(
    /^([1-3]?\s?[A-Za-z.]+(?:\s+of\s+Solomon)?)\s+(\d{1,3})$/i
  );
  if (chapterMatch) {
    const book = resolveCanonicalBook(chapterMatch[1]);
    const chapter = parseInt(chapterMatch[2], 10);
    if (book && chapter >= 1 && chapter <= (BIBLE_BOOK_CHAPTERS[book] || 150)) {
      const canonicalRef = `${book} ${chapter}`;
      const cacheKey = `${canonicalRef}|${version}`;
      if (fetchedVerseCache[cacheKey]) {
        return { canonicalRef, text: fetchedVerseCache[cacheKey] };
      }

      try {
        const url = `https://bible-api.com/${encodeURIComponent(
          canonicalRef
        )}?translation=${version.toLowerCase()}`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.verses) && data.verses.length > 0) {
            const formatted = data.verses
              .slice(0, 16)
              .map((v: any) => `(${v.verse}) ${String(v.text).trim()}`)
              .join(" ")
              .replace(/\s+/g, " ")
              .trim();
            if (formatted) {
              fetchedVerseCache[cacheKey] = formatted;
              return { canonicalRef, text: formatted };
            }
          }
        }
      } catch {
        // Fall through to embedded offline chapter
      }

      const embeddedChapter = EMBEDDED_BIBLE[canonicalRef];
      if (embeddedChapter && embeddedChapter.length > 0) {
        const formatted = embeddedChapter
          .slice(0, 16)
          .map((v) => `(${v.v}) ${v.text}`)
          .join(" ");
        fetchedVerseCache[cacheKey] = formatted;
        return { canonicalRef, text: formatted };
      }

      return {
        canonicalRef,
        text: `[${canonicalRef} (${version}) — Connect online once to load chapter text]`,
      };
    }
  }

  return { canonicalRef: cleaned, text: `[${cleaned}]` };
}

