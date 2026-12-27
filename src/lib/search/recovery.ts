import {
  filterCatalog,
  normalizeSearch,
  searchCatalog,
  suggestSearch,
  type SearchEntry,
} from "@/lib/search/catalog";

/** Finds published pages related to an unmatched address. */
export function recoverPath(
  pathname: string,
  catalog: SearchEntry[] = searchCatalog(),
): SearchEntry[] {
  let decoded = pathname.slice(0, 300);
  try {
    decoded = decodeURIComponent(decoded);
  } catch {
    // Use the original address when it contains malformed encoding.
  }
  const words = normalizeSearch(decoded)
    .replace(/\.html?$/, "")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(
      (word) =>
        word.length >= 3 &&
        !["projects", "project", "capabilities", "index", "page"].includes(
          word,
        ),
    )
    .slice(0, 8);

  const scores = new Map<string, { entry: SearchEntry; score: number }>();
  for (const word of words) {
    let matches = filterCatalog(word, catalog);
    let weight = 2;
    if (matches.length === 0) {
      const suggestion = suggestSearch(word, catalog);
      if (suggestion) {
        matches = filterCatalog(suggestion, catalog);
        weight = 1;
      }
    }
    matches.slice(0, 12).forEach((entry, index) => {
      const current = scores.get(entry.href);
      const score =
        weight * (normalizeSearch(entry.label).includes(word) ? 3 : 1) +
        (12 - index) / 12;
      if (current) current.score += score;
      else scores.set(entry.href, { entry, score });
    });
  }
  const labels = new Set<string>();
  return [...scores.values()]
    .sort((a, b) => b.score - a.score)
    .filter(({ entry }) => {
      const label = normalizeSearch(entry.label);
      if (labels.has(label)) return false;
      labels.add(label);
      return true;
    })
    .slice(0, 4)
    .map((item) => item.entry);
}
