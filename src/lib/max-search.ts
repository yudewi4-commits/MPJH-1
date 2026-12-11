export type HouseChat = { id: string; address: string };

const STOP = new Set([
  "г",
  "город",
  "волжский",
  "ул",
  "улица",
  "д",
  "дом",
  "пр",
  "пр-т",
  "проспект",
  "б-р",
  "бульвар",
  "мкр",
]);

export function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/[.,№"«»]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokens(s: string): string[] {
  return normalize(s)
    .split(" ")
    .filter((t) => t && !STOP.has(t));
}

/** Short display form: "г Волжский, ул Мира, д 12а" -> "ул. Мира, д. 12а" */
export function shortAddress(address: string): string {
  return address
    .replace(/^г\.?\s*Волжский,\s*/i, "")
    .replace(/(^|[\s,])(ул|пр-кт|пр|б-р|д)\s/g, "$1$2. ")
    .replace("пр-кт.", "пр-т");
}

export function searchChats(list: HouseChat[], query: string, limit = 8): HouseChat[] {
  const q = tokens(query);
  if (q.length === 0) return [];
  const scored: { item: HouseChat; score: number }[] = [];
  for (const item of list) {
    const t = tokens(item.address);
    let ok = true;
    let score = 0;
    for (const part of q) {
      const isNum = /^\d/.test(part);
      const hit = t.find((w) => (isNum ? w === part : w.startsWith(part)));
      if (hit) score += isNum ? 3 : 1;
      else if (isNum && t.some((w) => w.startsWith(part))) score += 1;
      else {
        ok = false;
        break;
      }
    }
    if (ok) scored.push({ item, score });
  }
  return scored
    .sort(
      (a, b) =>
        b.score - a.score || a.item.address.localeCompare(b.item.address, "ru", { numeric: true }),
    )
    .slice(0, limit)
    .map((s) => s.item);
}

export const maxJoinUrl = (id: string) => `https://max.ru/join/${id}`;
