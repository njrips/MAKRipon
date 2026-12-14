"use client";

import { useMemo, useState } from "react";
import { ProjectList } from "@/components/content/ProjectList";
import type { District, Project } from "@/schemas/content";

export function ProjectFilter({
  projects,
  districts,
}: {
  projects: readonly Project[];
  districts: readonly District[];
}) {
  const [districtId, setDistrictId] = useState("all");
  const used = useMemo(
    () =>
      districts.filter((district) =>
        projects.some((project) => project.districtIds.includes(district.id)),
      ),
    [districts, projects],
  );
  const visible =
    districtId === "all"
      ? projects
      : projects.filter((project) => project.districtIds.includes(districtId));

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="District">
        <FilterButton
          pressed={districtId === "all"}
          onClick={() => setDistrictId("all")}
        >
          All
        </FilterButton>
        {used.map((district) => (
          <FilterButton
            key={district.id}
            pressed={districtId === district.id}
            onClick={() => setDistrictId(district.id)}
          >
            {district.name}
          </FilterButton>
        ))}
      </div>
      <div className="mt-8">
        {visible.length === 0 ? (
          <p className="border border-dashed border-line px-5 py-8 text-sm text-muted">
            No study is filed under this district.
          </p>
        ) : (
          <ProjectList projects={visible} />
        )}
      </div>
    </div>
  );
}

function FilterButton({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={[
        "inline-flex min-h-11 items-center border px-3 text-sm",
        pressed ? "border-accent bg-accent text-header-text" : "border-line",
      ].join(" ")}
    >
      {children}
    </button>
  );
}
