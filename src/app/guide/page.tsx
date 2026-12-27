import Link from "next/link";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";
import { publishedProjects } from "@/lib/content/publish";
import { buildGuides, guideHref } from "@/lib/navigation/guides";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata = pageMetadata(
  "/guide",
  "Guided tours",
  "Choose a guided path through the published career record, case studies, and synthetic labs.",
);

export default function GuidePage() {
  const guides = buildGuides(site);
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Explore"
        title="Guided tours"
        lede="Choose what you want to see. Each tour links to published pages, and you can move between stops at your own pace."
        mark="trace"
      />
      <div className="mx-auto w-full max-w-[76rem] px-6 py-10">
        {guides.length > 0 ? (
          <>
            <nav aria-label="Available tours" className="mb-8">
              <ul className="flex flex-wrap gap-2">
                {guides.map((guide) => (
                  <li key={guide.id}>
                    <a href={`#${guide.id}`} className="portfolio-button">
                      {guide.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="grid gap-6 lg:grid-cols-2">
              {guides.map((guide) => (
                <section
                  key={guide.id}
                  id={guide.id}
                  aria-labelledby={`${guide.id}-guide-title`}
                  className="guide-card flex min-w-0 flex-col rounded-2xl border border-line bg-paper p-5 sm:p-6"
                >
                  <p className="font-mono text-xs text-accent">
                    {guide.stops.length} stops
                  </p>
                  <h2
                    id={`${guide.id}-guide-title`}
                    className="mt-2 font-display text-2xl font-semibold tracking-tight"
                  >
                    {guide.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {guide.description}
                  </p>
                  <ol className="mt-4 mb-5 divide-y divide-line border-y border-line">
                    {guide.stops.map((stop, index) => (
                      <li
                        key={`${stop.href}-${index}`}
                        className="grid grid-cols-[2rem_minmax(0,1fr)] gap-2 py-3"
                      >
                        <span
                          aria-hidden="true"
                          className="flex min-h-11 items-center font-mono text-xs text-muted"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-medium">
                            <Link
                              href={guideHref(guide, index)}
                              className="inline-flex min-h-11 items-center underline underline-offset-4"
                            >
                              {stop.title}
                            </Link>
                          </h3>
                          <p className="text-sm leading-6 text-muted">
                            {stop.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-auto">
                    <Link
                      href={guideHref(guide, 0)}
                      className="portfolio-button portfolio-button-primary"
                      aria-label={`Start tour: ${guide.title}`}
                    >
                      Start tour
                    </Link>
                  </div>
                </section>
              ))}
            </div>
          </>
        ) : (
          <p className="text-muted">No guided tours are available yet.</p>
        )}

        <section aria-labelledby="site-directory" className="mt-14">
          <h2
            id="site-directory"
            className="font-display text-2xl font-semibold tracking-tight"
          >
            Site directory
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-3">
            <Directory
              title="Pages"
              items={[
                ["Home", "/"],
                ["About", "/about/"],
                ["Engineering work", "/projects/"],
                ["Reading list", "/collection/"],
                ["Experience", "/experience/"],
                ["Capabilities", "/capabilities/"],
                ["CV", "/cv/"],
                ["Insights", "/insights/"],
                ["Decisions", "/decisions/"],
                ["Search", "/search/"],
                ["Contact", "/contact/"],
              ].map(([title, href]) => ({ title, href }))}
            />
            <Directory title="Case studies" items={publishedStudies()} />
            <Directory
              title="Districts and labs"
              items={[
                ...site.districts.map((district) => ({
                  title: district.name,
                  href: `/capabilities/${district.id}/`,
                })),
                { title: "All labs", href: "/labs/" },
                { title: "Architecture lab", href: "/labs/architecture/" },
                {
                  title: "Experimentation lab",
                  href: "/labs/experimentation/",
                },
                { title: "Automation lab", href: "/labs/automation/" },
                { title: "Universe 2D map", href: "/universe/?view=2d" },
              ]}
            />
          </div>
        </section>
      </div>
    </Main>
  );
}

function publishedStudies() {
  return publishedProjects(site.projects).map((project) => ({
    title: project.title,
    href: `/projects/${project.slug}/`,
  }));
}

function Directory({
  title,
  items,
}: {
  title: string;
  items: { title: string; href: string }[];
}) {
  return (
    <div className="visual-panel rounded-2xl border border-line/60 bg-paper p-5">
      <h3 className="text-lg font-semibold">{title}</h3>
      {items.length > 0 ? (
        <ul className="mt-2">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-muted">No published entries yet.</p>
      )}
    </div>
  );
}
