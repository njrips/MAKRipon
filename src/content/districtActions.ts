/** Same routes the capability cards and the district map open. */
export const districtActions: Record<string, { href: string; label: string }> =
  {
    core: { href: "/experience/", label: "Open the career record" },
    systems: {
      href: "/labs/architecture/",
      label: "Open the architecture lab",
    },
    product: { href: "/projects/", label: "Open the project index" },
    commerce: {
      href: "/labs/experimentation/",
      label: "Open the experimentation lab",
    },
    automation: {
      href: "/labs/automation/",
      label: "Open the automation lab",
    },
    leadership: { href: "/decisions/", label: "Open the decision archive" },
  };
