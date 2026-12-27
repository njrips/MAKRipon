import { z } from "zod";

export const searchGroups = [
  "Pages",
  "Labs",
  "Work",
  "Districts",
  "Experience",
  "Capabilities",
  "Technologies",
  "Principles",
  "Evidence",
  "Approach",
] as const;

export type SearchState = {
  q: string;
  type: "all" | (typeof searchGroups)[number];
  sort?: "relevance" | "title" | "category";
};

const querySchema = z.string().max(120);
const typeSchema = z.enum(["all", ...searchGroups]);

export function parseSearch(search: string): SearchState {
  const params = new URLSearchParams(search);
  const queries = params.getAll("q");
  const types = params.getAll("type");
  const q = querySchema.safeParse(queries.length === 1 ? queries[0] : "");
  const type = typeSchema.safeParse(types.length === 1 ? types[0] : "all");
  const sorts = params.getAll("sort");
  const sort = z
    .enum(["title", "category"])
    .safeParse(sorts.length === 1 ? sorts[0] : "");
  return {
    q: q.success ? q.data : "",
    type: type.success ? type.data : "all",
    ...(sort.success ? { sort: sort.data } : {}),
  };
}

export function searchHref(state: SearchState, existing = "") {
  const params = new URLSearchParams(existing);
  params.delete("q");
  params.delete("type");
  params.delete("sort");
  if (state.sort && state.sort !== "relevance") params.set("sort", state.sort);
  if (state.q) params.set("q", state.q.slice(0, 120));
  if (state.type !== "all") params.set("type", state.type);
  const query = params.toString();
  return `/search/${query ? `?${query}` : ""}`;
}
