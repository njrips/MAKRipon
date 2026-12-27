import Link from "next/link";
import { ExperienceList } from "@/components/content/ExperienceList";
import { CvExplorer } from "@/components/content/CvExplorer";
import { buildCv, cvOptions, cvText } from "@/lib/content/cv";
import { RoleAnchorScroll } from "@/components/content/RoleAnchorScroll";
import { buildPortfolioGraph } from "@/lib/content/portfolio-graph";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";
import { portraits } from "@/content/portraits";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo/page-metadata";

const name = site.profile.name ?? "Profile";
const role = site.profile.role ?? "Software Engineer";

export const metadata = pageMetadata(
  "/cv",
  "CV",
  `The published career record for ${name}, available as concise, full, and focused versions.`,
);

export default function CvPage() {
  const graph = buildPortfolioGraph(site);
  const versions = cvOptions(site).map((option) => {
    const document = buildCv(site, option.id);
    return { ...option, document, text: cvText(document) };
  });
  const featured = graph.featured.flatMap((slug) =>
    graph.studies.filter((study) => study.slug === slug),
  );

  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Career record"
        title="CV"
        lede={`${name}, ${role}. Choose a concise, full, or focused version of the published career record.`}
        portrait={portraits.hero}
        mark="cv"
      />
      <RoleAnchorScroll />
      <div className="field-ledger mx-auto w-full max-w-[76rem] px-6 py-8">
        <CvExplorer versions={versions}>
          <ExperienceList items={site.experience} detail="summary" />
          <section aria-labelledby="cv-work" className="mt-10">
            <h2
              id="cv-work"
              className="font-display text-2xl font-semibold tracking-tight"
            >
              Featured work
            </h2>
            {featured.length > 0 ? (
              <ul className="mt-4 grid gap-4 md:grid-cols-3 print:block">
                {featured.map((study) => (
                  <li
                    key={study.id}
                    className="profile-card rounded-2xl border border-line/60 bg-paper p-5"
                  >
                    <h3 className="font-semibold">
                      <Link
                        href={study.href}
                        className="inline-flex min-h-11 items-center underline underline-offset-4"
                      >
                        {study.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {study.summary}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-muted">
                No approved case studies yet.
              </p>
            )}
          </section>
        </CvExplorer>
        <nav
          aria-label="Continue from the CV"
          className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6 print:hidden"
        >
          <Link href="/projects/?layout=timeline" className="portfolio-button">
            View the project timeline
          </Link>
          <Link href="/guide/" className="portfolio-button">
            Choose a guided tour
          </Link>
          <Link href="/contact/" className="portfolio-button">
            Contact
          </Link>
        </nav>
      </div>
    </Main>
  );
}
