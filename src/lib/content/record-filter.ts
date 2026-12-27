import { z } from "zod";
import { namesTerm } from "@/lib/content/catalog-index";
import { publishedExperience } from "@/lib/content/publish";
import type { SiteContent } from "@/schemas/content";

export type FilterRecord = {
  id: string;
  text: string;
  category?: string;
};

export type RecordFilterState = { q: string; category: string };

export function parseRecordFilter(
  search: string,
  key: string,
  categories: readonly string[],
): RecordFilterState {
  const params = new URLSearchParams(search);
  const read = (name: string) => {
    const values = params.getAll(name);
    return values.length === 1 ? values[0] : "";
  };
  const q = z.string().max(120).safeParse(read(key));
  const category = read(`${key}Type`);
  return {
    q: q.success ? q.data : "",
    category: categories.includes(category) ? category : "",
  };
}

function normalize(value: string) {
  return value.normalize("NFKD").replace(/\p{M}/gu, "").toLocaleLowerCase("en");
}

export function matchRecords(
  records: readonly FilterRecord[],
  state: RecordFilterState,
): string[] {
  const terms = [...normalize(state.q).matchAll(/"([^"]+)"|(\S+)/g)]
    .map((match) => (match[1] ?? match[2] ?? "").replace(/^"+|"+$/g, ""))
    .filter(Boolean);
  return records
    .filter((record) => {
      if (state.category && record.category !== state.category) return false;
      const text = normalize(record.text);
      return terms.every((term) =>
        term.length === 1 ? namesTerm(text, term) : text.includes(term),
      );
    })
    .map((record) => record.id);
}

/** Chronological technology exposure derived from published career records. */
export function careerTechnologies(content: SiteContent) {
  return [...publishedExperience(content.experience)]
    .sort((a, b) => a.start.localeCompare(b.start))
    .map((role) => {
      const text = [role.summary, ...role.contribution].join("\n");
      return {
        id: role.id,
        organization: role.organization,
        period: `${role.start} — ${role.end ?? "Open"}`,
        technologies: content.technologies.filter((technology) =>
          namesTerm(text, technology.name),
        ),
      };
    })
    .filter((entry) => entry.technologies.length > 0);
}
