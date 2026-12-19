export interface SharedSermonPayload {
  title: string;
  passages: string[];
  version: string;
  series?: string;
  date?: string;
  bigIdea?: string;
  outline: Array<{ name: string; notes: string }>;
}

export type IncomingShareTarget =
  | {
      kind: "sermon";
      sermon: SharedSermonPayload;
    }
  | {
      kind: "passage";
      passage: string;
      extraPassages: string[];
      version: string;
    };

/**
 * Resolves the best public-facing origin for QR codes and shared links.
 * When running inside the private dev preview (`ais-dev-*`), maps to the
 * public shared URL (`ais-pre-*`) so phones scanning the QR code open cleanly.
 */
export function getPublicShareOrigin(): string {
  if (typeof window === "undefined") return "";
  const origin = window.location.origin;
  if (/^https:\/\/ais-dev-/.test(origin)) {
    return origin.replace(/^https:\/\/ais-dev-/, "https://ais-pre-");
  }
  return origin;
}

function normalizeBaseUrl(customBaseUrl?: string): string {
  const raw = (customBaseUrl || getPublicShareOrigin()).trim();
  if (!raw) return "";
  return raw.replace(/\/+$/, "");
}

function encodeBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodeBase64Url(encoded: string): string {
  const padded = encoded
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(Math.ceil(encoded.length / 4) * 4, "=");
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function buildAppShareUrl(customBaseUrl?: string): string {
  const base = normalizeBaseUrl(customBaseUrl);
  return base ? `${base}/` : "";
}

export function buildPassageShareUrl(
  params: {
    passage: string;
    extraPassages?: string[];
    version?: string;
  },
  customBaseUrl?: string
): string {
  const base = normalizeBaseUrl(customBaseUrl);
  const url = new URL(`${base || "https://example.com"}/`);
  if (params.passage.trim()) {
    url.searchParams.set("passage", params.passage.trim());
  }
  const cleanExtras = (params.extraPassages || [])
    .map((p) => p.trim())
    .filter(
      (p) => p && p.toLowerCase() !== params.passage.trim().toLowerCase()
    );
  if (cleanExtras.length > 0) {
    url.searchParams.set("passages", cleanExtras.join("|"));
  }
  if (params.version && params.version !== "WEB") {
    url.searchParams.set("ver", params.version);
  }
  return base ? url.toString() : `${url.pathname}${url.search}`;
}

export function buildSermonShareUrl(
  payload: SharedSermonPayload,
  customBaseUrl?: string
): { url: string; truncated: boolean } {
  const base = normalizeBaseUrl(customBaseUrl);
  const cleanPassages = payload.passages
    .map((p) => p.trim())
    .filter(Boolean)
    .slice(0, 6);

  // Keep payload concise so QR code stays low-density and fast to scan from across a room
  let truncated = false;
  const clip = (val: string | undefined, max: number) => {
    const clean = (val || "").replace(/\s+/g, " ").trim();
    if (clean.length <= max) return clean;
    truncated = true;
    return `${clean.slice(0, max - 1).trim()}…`;
  };

  const compact: Record<string, unknown> = {
    t: clip(payload.title || "Sermon Notes", 90),
    p: cleanPassages,
    v: payload.version || "WEB",
  };

  if (payload.series?.trim()) compact.s = clip(payload.series, 50);
  if (payload.date?.trim()) compact.d = clip(payload.date, 24);
  if (payload.bigIdea?.trim()) compact.b = clip(payload.bigIdea, 190);

  const outlineItems = (payload.outline || [])
    .slice(0, 6)
    .map((item) => ({
      n: clip(item.name, 65),
      d: clip(item.notes, 110),
    }))
    .filter((item) => item.n || item.d);

  if (outlineItems.length > 0) {
    compact.o = outlineItems;
  }

  let encoded = encodeBase64Url(JSON.stringify(compact));

  // If still long, tighten outline descriptions so the QR code remains effortlessly scannable
  if (encoded.length > 900 && Array.isArray(compact.o)) {
    truncated = true;
    compact.o = (compact.o as Array<{ n: string; d: string }>).map((item) => ({
      n: item.n,
      d: item.d.length > 55 ? `${item.d.slice(0, 54).trim()}…` : item.d,
    }));
    encoded = encodeBase64Url(JSON.stringify(compact));
  }

  const url = `${base}/?shared=${encoded}`;
  return { url, truncated };
}

export function parseIncomingShareUrl(
  search: string
): IncomingShareTarget | null {
  try {
    const params = new URLSearchParams(search);
    const sharedRaw = params.get("shared");
    if (sharedRaw) {
      const jsonStr = decodeBase64Url(sharedRaw);
      const parsed = JSON.parse(jsonStr);
      if (parsed && typeof parsed === "object") {
        const passages = Array.isArray(parsed.p)
          ? parsed.p.map((x: unknown) => String(x || "").trim()).filter(Boolean)
          : [];
        const outline = Array.isArray(parsed.o)
          ? parsed.o
              .map((item: any) => ({
                name: String(item?.n || "").trim(),
                notes: String(item?.d || "").trim(),
              }))
              .filter((item: { name: string; notes: string }) => item.name || item.notes)
          : [];
        return {
          kind: "sermon",
          sermon: {
            title: String(parsed.t || "Shared Sermon Notes").trim(),
            passages: passages.length > 0 ? passages : ["Romans 8:1-17"],
            version: String(parsed.v || "WEB").trim() || "WEB",
            series: parsed.s ? String(parsed.s).trim() : undefined,
            date: parsed.d ? String(parsed.d).trim() : undefined,
            bigIdea: parsed.b ? String(parsed.b).trim() : undefined,
            outline,
          },
        };
      }
    }

    const passageParam = params.get("passage");
    if (passageParam && passageParam.trim()) {
      const extrasRaw = params.get("passages") || "";
      const extraPassages = extrasRaw
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean);
      const version = (params.get("ver") || "WEB").trim().toUpperCase();
      return {
        kind: "passage",
        passage: passageParam.trim(),
        extraPassages,
        version,
      };
    }
  } catch (err) {
    console.warn("Could not parse incoming share URL:", err);
  }
  return null;
}
