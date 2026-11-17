// Reads this week's sponsors from the ParnasYom display page: its server-rendered
// HTML carries the current dedications, so adding or removing someone there is
// reflected here on its own. If ParnasYom can't be reached, or nobody is listed,
// the result is an empty list.
//
// Only the name and the dedication text are ever used. The same data also holds
// the sponsor's email and amount; those are deliberately never read.

const DISPLAY_URL = "https://parnasyom.com/display/6a8494c11d29a35cf8158e7e/18";

export type Dedication = { name: string; message: string };

export async function getDedications(): Promise<Dedication[]> {
  try {
    const res = await fetch(DISPLAY_URL, { cache: "no-store" });
    if (!res.ok) return [];
    const html = await res.text();
    const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
    if (!match) return [];
    const items = JSON.parse(match[1])?.props?.pageProps?.initialMultiple;
    if (!Array.isArray(items)) return [];

    const now = Date.now();
    const seen = new Set<string>();
    const out: Dedication[] = [];
    for (const d of items) {
      if (!d || d.deleted || d.isApproved === false || d.anonymous) continue;
      const name = typeof d.name === "string" ? d.name.trim() : "";
      if (!name) continue;
      if (d.startDate && Date.parse(d.startDate) > now) continue;
      if (d.endDate && Date.parse(d.endDate) < now) continue;
      const message = typeof d.message === "string" ? d.message.trim() : "";
      const key = name + "|" + message;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ name, message });
    }
    return out;
  } catch {
    return [];
  }
}
