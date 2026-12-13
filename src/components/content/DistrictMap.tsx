import type { District } from "@/schemas/content";

type DistrictAction = { href: string; label: string };

/** Distinct silhouettes: shape alone identifies the district; color is secondary. */
const layouts: Record<
  string,
  {
    x: number;
    y: number;
    path: string;
  }
> = {
  core: {
    x: 320,
    y: 200,
    path: "M0,-42 L36,-21 L36,21 L0,42 L-36,21 L-36,-21 Z",
  },
  systems: {
    x: 320,
    y: 58,
    path: "M-48,-28 H48 V28 H-48 Z",
  },
  product: {
    x: 500,
    y: 130,
    path: "M0,-40 L44,32 H-44 Z",
  },
  commerce: {
    x: 500,
    y: 270,
    path: "M0,-36 L34,0 L0,36 L-34,0 Z",
  },
  automation: {
    x: 140,
    y: 270,
    path: "M-40,-30 L40,-30 L24,30 H-24 Z",
  },
  leadership: {
    x: 140,
    y: 130,
    path: "M0,-38 L28,-12 L18,34 H-18 L-28,-12 Z",
  },
};

const shortLabels: Record<string, string> = {
  core: "Core",
  systems: "Systems",
  product: "Product",
  commerce: "Commerce",
  automation: "Automation",
  leadership: "Leadership",
};

export function DistrictMap({
  districts,
  actions,
}: {
  districts: readonly District[];
  actions: Record<string, DistrictAction>;
}) {
  const entries = districts.flatMap((district) => {
    const layout = layouts[district.id];
    const action = actions[district.id];
    if (!layout || !action) return [];
    return [{ district, layout, action }];
  });

  return (
    <figure className="mb-10 border border-line p-4 sm:p-6">
      <figcaption id="district-map-title" className="text-lg font-semibold">
        District map
      </figcaption>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Six problem areas around Nexus Core. Each shape opens the same route as
        the card below. Shape, label, and position identify a district; color
        alone does not.
      </p>
      <svg
        className="district-map mt-6 h-auto w-full max-w-3xl"
        viewBox="0 0 640 400"
        aria-labelledby="district-map-title district-map-desc"
      >
        <desc id="district-map-desc">
          Nexus Core in the center, connected to Systems, Product, Commerce,
          Automation, and Leadership. Each district is a link.
        </desc>
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-line"
          aria-hidden="true"
        >
          <line x1="320" y1="200" x2="320" y2="86" />
          <line x1="320" y1="200" x2="468" y2="146" />
          <line x1="320" y1="200" x2="468" y2="254" />
          <line x1="320" y1="200" x2="172" y2="254" />
          <line x1="320" y1="200" x2="172" y2="146" />
        </g>
        {entries.map(({ district, layout, action }) => (
          <a
            key={district.id}
            href={action.href}
            className="district-map-node focus:outline-none"
            aria-label={`${district.name}. ${action.label}`}
          >
            <g transform={`translate(${layout.x} ${layout.y})`}>
              <path
                d={layout.path}
                className="fill-paper stroke-accent"
                strokeWidth="2"
              />
              <text
                y="4"
                textAnchor="middle"
                className="fill-ink"
                style={{ fontSize: "13px", fontWeight: 600 }}
              >
                {shortLabels[district.id] ?? district.name}
              </text>
            </g>
          </a>
        ))}
      </svg>
      <ol className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
        {entries.map(({ district, action }, index) => (
          <li
            key={district.id}
            className="flex flex-wrap items-baseline gap-x-2"
          >
            <span className="font-mono text-xs text-muted" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <a
              href={`#${district.id}`}
              className="inline-flex min-h-11 items-center font-medium text-ink underline underline-offset-4"
            >
              {district.name}
            </a>
            <span className="text-muted">
              → {action.label.replace(/^Open the /i, "")}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
