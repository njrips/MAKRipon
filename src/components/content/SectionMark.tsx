const marks = {
  evidence: "M4 7h16M4 12h11M4 17h7",
  work: "M5 8h14v4H5zM7 12h12v4H7z",
  capabilities: "M12 4l7 4v8l-7 4-7-4V8z",
  approach: "M5 17V7h6v5h8",
  experience: "M8 4v16M8 9h8M8 15h5",
  universe: "M12 8a4 4 0 1 0 0.01 0M12 4v2M18.5 16.5l-1.5-1M5.5 16.5l1.5-1",
  "universe-map":
    "M12 8a4 4 0 1 0 0.01 0M12 4v2M18.5 16.5l-1.5-1M5.5 16.5l1.5-1",
  contact: "M5 7h14v10H5zM5 8l7 5 7-5",
  decisions: "M6 5h12v14H6zM9 9h6M9 13h6M9 17h3",
  labs: "M6 6h4v4H6zM14 6h4v4h-4zM10 14h4v4h-4z",
  cv: "M7 4h7l4 4v12H7zM14 4v4h4",
  examples: "M4 6h16v12H4zM4 10h16M10 10v8",
  assumptions: "M6 7h2v2H6zM6 12h2v2H6zM6 17h2v2H6zM11 8h8M11 13h8M11 18h5",
  trace: "M6 5v14M6 8h7l3 4-3 4H6",
  architecture: "M5 5h7v6H5zM12 13h7v6h-7z",
  experimentation: "M6 17V8M12 17V5M18 17v-6",
  automation: "M4 7h7v4H4zM13 13h7v4h-7zM11 9l2 4",
} as const;

export function SectionMark({
  id,
  className = "size-4 shrink-0",
}: {
  id: string;
  className?: string;
}) {
  const d = marks[id as keyof typeof marks];
  if (!d) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      strokeLinejoin="miter"
    >
      <path d={d} />
    </svg>
  );
}
