import { evidenceLedger } from "@/content/ledger";
import { approach, site } from "@/content/site";
import { cvOptions } from "@/lib/content/cv";
import {
  publishedDecisions,
  publishedExperience,
  publishedProjects,
} from "@/lib/content/publish";

export type SearchEntry = {
  href: string;
  label: string;
  group: string;
  terms?: string;
  description?: string;
  aliases?: string[];
};

function publishedTerms(...parts: Array<string | undefined>) {
  return parts.filter((part): part is string => Boolean(part)).join(" ");
}

export const pageCatalog: SearchEntry[] = [
  {
    href: "/",
    label: "Home",
    group: "Pages",
    terms: publishedTerms(site.profile.name ?? undefined, site.profile.promise),
  },
  {
    href: "/about/",
    label: "About",
    group: "Pages",
    terms: publishedTerms(
      "profile",
      site.profile.name ?? undefined,
      site.profile.role ?? undefined,
      site.profile.promise,
    ),
    description: site.profile.promise,
  },
  {
    href: "/projects/",
    label: "Work",
    group: "Pages",
    terms: "projects portfolio case studies",
  },
  {
    href: "/experience/",
    label: "Experience",
    group: "Pages",
    terms: "career history employment",
  },
  {
    href: "/capabilities/",
    label: "Capabilities",
    group: "Pages",
    terms: "skills",
  },
  {
    href: "/collection/",
    label: "Reading list",
    group: "Pages",
    terms: "collection select order share download print case studies",
    description:
      "Choose, order, share, and download a selection of published engineering case studies.",
  },
  {
    href: "/insights/",
    label: "Insights",
    group: "Pages",
    terms: "evidence matrix technologies capabilities",
  },
  { href: "/search/", label: "Search", group: "Pages" },
  {
    href: "/guide/",
    label: "Guided tours",
    group: "Pages",
    terms:
      "tour recruiter hiring manager technical review collaborator sitemap site directory",
    description:
      "Choose a guided path through the published career record, case studies, and synthetic labs.",
  },
  { href: "/labs/", label: "Labs", group: "Pages" },
  {
    href: "/labs/architecture/",
    label: "Architecture lab",
    group: "Labs",
    terms: "synthetic simulation capacity queue cache workers throughput",
  },
  {
    href: "/labs/experimentation/",
    label: "Experimentation lab",
    group: "Labs",
    terms:
      "synthetic simulation A/B testing sample size conversion confidence interval",
  },
  {
    href: "/labs/automation/",
    label: "Automation lab",
    group: "Labs",
    terms:
      "synthetic simulation workflow retry idempotent approval dead letter",
  },
  { href: "/decisions/", label: "Decisions", group: "Pages" },
  {
    href: "/cv/",
    label: "CV",
    group: "Pages",
    terms: "resume curriculum vitae",
  },
  {
    href: "/contact/",
    label: "Contact",
    group: "Pages",
    terms: publishedTerms("email", site.profile.contact ?? undefined),
  },
  {
    href: "/universe/",
    label: "Explore in 3D",
    group: "Pages",
    terms: "universe engineering universe interactive map",
  },
  {
    href: "/cv.pdf",
    label: "Download CV",
    group: "Pages",
    terms: "resume curriculum vitae PDF",
  },
];

export function searchCatalog(): SearchEntry[] {
  const technologyNames = new Map(
    site.technologies.map((item) => [item.id, item.name]),
  );
  const studies = publishedProjects(site.projects).map((project) => ({
    href: `/projects/${project.slug}/`,
    label: project.title,
    group: "Work",
    description: project.summary,
    terms: publishedTerms(
      project.summary,
      project.context,
      project.role,
      project.solution,
      project.architecture,
      ...project.contribution,
      ...project.technologyIds.map((id) => technologyNames.get(id)),
    ),
  }));
  const districts = site.districts.map((district) => ({
    href: `/capabilities/${district.id}/`,
    label: district.name,
    group: "Districts",
    description: district.summary,
    terms: district.summary,
  }));
  const roles = publishedExperience(site.experience).map((item) => ({
    href: `/experience/#${item.id}`,
    label: `${item.title}, ${item.organization}`,
    group: "Experience",
    description: item.summary,
    terms: publishedTerms(
      item.summary,
      item.start,
      item.end ?? undefined,
      ...item.contribution,
    ),
  }));
  const capabilities = site.capabilities.map((item) => ({
    href: `/capabilities/#${item.id}`,
    label: item.name,
    group: "Capabilities",
    description: item.summary,
    terms: item.summary,
  }));
  const technologies = site.technologies.map((item) => ({
    href: `/capabilities/#${item.id}`,
    label: item.name,
    group: "Technologies",
    description: item.summary,
    terms: item.summary,
  }));
  const principles = site.principles.map((item) => ({
    href: `/capabilities/#${item.id}`,
    label: item.name,
    group: "Principles",
    description: item.summary,
    terms: item.summary,
  }));
  const ledger = evidenceLedger.map((item) => ({
    href: "/insights/#ledger",
    label: item.link,
    group: "Evidence",
    description: item.claim,
    terms: publishedTerms(item.claim, item.status),
  }));
  const steps = approach.map((step) => ({
    href: "/insights/#approach",
    label: step.title,
    group: "Approach",
    description: step.summary,
    terms: step.summary,
  }));
  const cvVersions: SearchEntry[] = cvOptions(site)
    .filter((option) => option.id !== "concise")
    .map((option) => ({
      href: `/cv/?version=${option.id}`,
      label: option.id === "full" ? "Full CV" : `${option.label} CV`,
      group: "Pages",
      description: option.description,
      terms: `resume curriculum vitae ${option.description}`,
    }));
  const decisions: SearchEntry[] = publishedDecisions(site.decisions).map(
    (decision) => ({
      href: `/decisions/#${decision.id}`,
      label: decision.title,
      group: "Pages",
      terms: decision.title,
    }),
  );

  return [
    ...pageCatalog,
    ...cvVersions,
    ...decisions,
    ...studies,
    ...districts,
    ...roles,
    ...capabilities,
    ...technologies,
    ...principles,
    ...ledger,
    ...steps,
  ].map((entry) => {
    const aliases = aliasesFor(entry);
    return aliases.length > 0 ? { ...entry, aliases } : entry;
  });
}

/** Common search vocabulary mapped to terms already present in an entry. */
const searchAliases: readonly (readonly [string, readonly string[]])[] = [
  ["a/b", ["ab testing", "ab test", "split testing", "split test"]],
  ["shopify", ["ecommerce", "e-commerce"]],
  ["online shoe store", ["ecommerce", "e-commerce"]],
  ["ruby on rails", ["ror"]],
  ["google tag manager", ["gtm"]],
  ["google analytics 4", ["ga4"]],
  ["javascript", ["js"]],
  ["enterprise resource planning", ["erp"]],
  ["apparel erp", ["enterprise resource planning"]],
  ["hr system", ["human resources"]],
  ["user interface", ["ui"]],
  ["frontend", ["front-end", "front end"]],
  ["backend", ["back-end", "back end"]],
];

function aliasesFor(entry: SearchEntry): string[] {
  const text = normalizeSearch(`${entry.label} ${entry.terms ?? ""}`);
  return [
    ...new Set(
      searchAliases.flatMap(([source, aliases]) =>
        text.includes(source) ? aliases : [],
      ),
    ),
  ];
}

export function normalizeSearch(value: string) {
  return value
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLocaleLowerCase("en")
    .replace(/\s+/g, " ")
    .trim();
}

/** Joins dotted initials and names such as M.A.K. and Node.js. */
function compactDots(value: string) {
  return value.replace(/(?<=[\p{L}\p{N}])\.(?=[\p{L}\p{N}])/gu, "");
}

export function searchTerms(query: string): string[] {
  const normalized = normalizeSearch(query);
  const terms: string[] = [];
  for (const match of normalized.matchAll(/"([^"]+)"|(\S+)/g)) {
    const term = (match[1] ?? match[2] ?? "").replace(/^"+|"+$/g, "").trim();
    if (term && !terms.includes(term)) terms.push(term);
  }
  return terms;
}

function contains(text: string, term: string) {
  if (text.includes(term)) return true;
  const compact = compactDots(term);
  return compact.length > 0 && compactDots(text).includes(compact);
}

function filterBasic(query: string, catalog: SearchEntry[]) {
  const needle = normalizeSearch(query);
  if (!needle) return catalog;
  const terms = searchTerms(query);
  if (terms.length === 0) return catalog;

  return catalog
    .map((entry, index) => {
      const label = normalizeSearch(entry.label);
      const group = normalizeSearch(entry.group);
      const body = normalizeSearch(entry.terms ?? "");
      const aliases = (entry.aliases ?? []).map(normalizeSearch);
      const combined = `${label} ${group} ${body} ${aliases.join(" ")}`;
      const legacy = [label, group, body, ...aliases].some((field) =>
        field.includes(needle),
      );
      const matched = legacy || terms.every((term) => contains(combined, term));
      if (!matched) return null;

      let score = 0;
      if (label === needle) score += 1000;
      else if (compactDots(label) === compactDots(needle)) score += 950;
      else if (label.startsWith(needle)) score += 500;
      else if (contains(label, needle)) score += 300;

      for (const term of terms) {
        if (label === term) score += 120;
        else if (label.startsWith(term)) score += 90;
        else if (contains(label, term)) score += 70;
        if (group === term) score += 40;
        else if (contains(group, term)) score += 15;
        if (contains(body, term)) score += 10;
      }
      return { entry, index, score };
    })
    .filter((item) => item !== null)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((item) => item.entry);
}

type SearchClause = {
  field: "all" | "title" | "type";
  value: string;
  exclude: boolean;
};

/** Parses optional search operators while preserving quoted literal phrases. */
export function parseAdvancedSearch(query: string): SearchClause[][] | null {
  const alternatives: SearchClause[][] = [[]];
  let advanced = false;
  const tokens = query.match(/-?(?:(?:title|type):)?"[^"]*"|-\S+|\S+/gi) ?? [];
  for (const token of tokens) {
    if (token === "OR") {
      advanced = true;
      alternatives.push([]);
      continue;
    }
    let text = token;
    let exclude = false;
    if (/^-[\p{L}\p{N}"]/u.test(text)) {
      exclude = true;
      advanced = true;
      text = text.slice(1);
    }
    let field: SearchClause["field"] = "all";
    const prefix = /^(title|type):/i.exec(text);
    if (prefix) {
      field = prefix[1]!.toLowerCase() as "title" | "type";
      advanced = true;
      text = text.slice(prefix[0].length);
    }
    const value = normalizeSearch(text.replace(/^"+|"+$/g, ""));
    if (!value) continue;
    alternatives[alternatives.length - 1]!.push({ field, value, exclude });
  }
  return advanced ? alternatives.filter((group) => group.length > 0) : null;
}

function clauseText(clause: SearchClause) {
  return `"${clause.value}"`;
}

export function positiveSearchQuery(query: string) {
  const parsed = parseAdvancedSearch(query);
  if (!parsed) return query;
  return parsed
    .flat()
    .filter((clause) => !clause.exclude && clause.field !== "type")
    .map(clauseText)
    .join(" ");
}

export function filterCatalog(query: string, catalog = searchCatalog()) {
  const parsed = parseAdvancedSearch(query);
  if (!parsed) return filterBasic(query, catalog);
  const found = new Set<SearchEntry>();

  for (const group of parsed) {
    const eligible = catalog.filter((entry) => {
      const label = normalizeSearch(entry.label);
      const combined = normalizeSearch(
        [
          entry.label,
          entry.group,
          entry.terms ?? "",
          ...(entry.aliases ?? []),
        ].join(" "),
      );
      return group.every((clause) => {
        const matched =
          clause.field === "type"
            ? normalizeSearch(entry.group) === clause.value
            : clause.field === "title"
              ? contains(label, clause.value)
              : contains(combined, clause.value);
        return clause.exclude ? !matched : matched;
      });
    });
    const positive = group.filter((clause) => !clause.exclude);
    const text = positive
      .filter((clause) => clause.field !== "type")
      .map(clauseText)
      .join(" ");
    const ranked = text ? filterBasic(text, eligible) : eligible;
    // Field-specific matching above is authoritative.
    const rankedSet = new Set(ranked);
    for (const entry of ranked) found.add(entry);
    for (const entry of eligible) {
      if (!rankedSet.has(entry)) found.add(entry);
    }
  }
  return [...found];
}

/** Offer partial matches when a multi-word search has no complete match. */
export function partialSearch(
  query: string,
  catalog = searchCatalog(),
): SearchEntry[] {
  if (parseAdvancedSearch(query)) return [];
  const terms = searchTerms(query.slice(0, 120)).slice(0, 8);
  if (terms.length < 2) return [];
  const scores = new Map<SearchEntry, number>();
  for (const term of terms) {
    if (term.length < 2) continue;
    for (const entry of filterCatalog(`"${term}"`, catalog)) {
      scores.set(entry, (scores.get(entry) ?? 0) + 1);
    }
  }
  return [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([entry]) => entry);
}

function editDistance(a: string, b: string) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) =>
      i === 0 ? j : j === 0 ? i : 0,
    ),
  );
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let value = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + cost,
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        value = Math.min(value, rows[i - 2][j - 2] + 1);
      }
      rows[i][j] = value;
    }
  }
  return rows[a.length][b.length];
}

/** Suggests a correction from published words; never changes results silently. */
export function suggestSearch(
  query: string,
  catalog = searchCatalog(),
): string | null {
  if (parseAdvancedSearch(query)) return null;
  const terms = searchTerms(query.slice(0, 120));
  if (terms.length === 0 || terms.length > 8) return null;

  const vocabulary = new Set<string>();
  for (const entry of catalog) {
    const text = normalizeSearch(
      `${entry.label} ${entry.group} ${entry.terms ?? ""}`,
    );
    for (const word of text.match(/[\p{L}\p{N}]+/gu) ?? []) {
      if (word.length >= 3) vocabulary.add(word);
    }
  }

  let changed = false;
  const corrected = terms.map((term) => {
    if (term.length < 4 || term.length > 40 || vocabulary.has(term)) {
      return term;
    }
    const limit = term.length >= 8 ? 2 : 1;
    let best = term;
    let distance = limit + 1;
    for (const word of vocabulary) {
      if (Math.abs(word.length - term.length) > limit) continue;
      const current = editDistance(term, word);
      if (current < distance) {
        best = word;
        distance = current;
      }
    }
    if (best !== term) changed = true;
    return best;
  });

  if (!changed) return null;
  const suggestion = corrected.join(" ");
  return filterCatalog(suggestion, catalog).length > 0 ? suggestion : null;
}

export function searchExcerpt(entry: SearchEntry, query: string) {
  query = positiveSearchQuery(query);
  const terms = searchTerms(query);
  const description = entry.description ?? "";
  if (
    terms.length === 0 ||
    terms.some((term) => contains(normalizeSearch(description), term))
  ) {
    return description;
  }

  const body = entry.terms ?? "";
  const normalized = normalizeSearch(body);
  const term = terms.find((item) => normalized.includes(item));
  if (!term) return description;

  // Use the original text when normalization preserves character positions.
  const lower = body.toLocaleLowerCase("en");
  let start = lower.indexOf(term);
  if (start < 0) return description || body.slice(0, 180);
  start = Math.max(0, start - 55);
  if (start > 0) {
    const space = body.indexOf(" ", start);
    if (space >= 0 && space < start + 20) start = space + 1;
  }
  let end = Math.min(body.length, start + 180);
  if (end < body.length) {
    const space = body.lastIndexOf(" ", end);
    if (space > start + 80) end = space;
  }
  return `${start > 0 ? "…" : ""}${body.slice(start, end)}${end < body.length ? "…" : ""}`;
}

export function highlightParts(text: string, query: string) {
  query = positiveSearchQuery(query);
  const terms = searchTerms(query).sort((a, b) => b.length - a.length);
  if (terms.length === 0) return [{ text, match: false }];

  // Map normalized characters back to the original text for accented matches.
  let normalized = "";
  const starts: number[] = [];
  const ends: number[] = [];
  let offset = 0;
  for (const char of text) {
    const folded = char
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      .toLocaleLowerCase("en");
    for (let i = 0; i < folded.length; i += 1) {
      normalized += folded[i];
      starts.push(offset);
      ends.push(offset + char.length);
    }
    offset += char.length;
  }

  const ranges: Array<[number, number]> = [];
  for (const term of terms) {
    let from = 0;
    while (from < normalized.length) {
      const found = normalized.indexOf(term, from);
      if (found < 0) break;
      ranges.push([starts[found], ends[found + term.length - 1]]);
      from = found + Math.max(1, term.length);
    }
  }
  if (ranges.length === 0) return [{ text, match: false }];
  ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);

  const merged: Array<[number, number]> = [];
  for (const range of ranges) {
    const last = merged[merged.length - 1];
    if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
    else merged.push([...range]);
  }

  const parts: Array<{ text: string; match: boolean }> = [];
  let cursor = 0;
  for (const [start, end] of merged) {
    if (start > cursor)
      parts.push({ text: text.slice(cursor, start), match: false });
    parts.push({ text: text.slice(start, end), match: true });
    cursor = end;
  }
  if (cursor < text.length)
    parts.push({ text: text.slice(cursor), match: false });
  return parts;
}
