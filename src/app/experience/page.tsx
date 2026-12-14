import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExperienceList } from "@/components/content/ExperienceList";
import { RoleAnchorScroll } from "@/components/content/RoleAnchorScroll";
import { PageIntro } from "@/components/content/PageIntro";
import { RecordOutline } from "@/components/content/RecordOutline";
import { Main } from "@/components/layout/Main";
import { portraits } from "@/content/portraits";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Verified roles and contributions. The CV is generated from these records.",
};

export default function ExperiencePage() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Career record"
        title="Experience"
        lede="Roles appear here only after the organization, dates, and individual contribution are verified. Technology exposure is not listed as mastery."
        portrait={portraits.hero}
        mark="experience"
      />
      <RoleAnchorScroll />
      <div className="field-ledger mx-auto w-full max-w-[76rem] px-6 py-8">
        <figure className="mb-8 max-w-xs overflow-hidden rounded-2xl border border-accent/25">
          <Image
            src={portraits.desk.src}
            alt={portraits.desk.alt}
            width={portraits.desk.width}
            height={portraits.desk.height}
            className="aspect-[3/4] w-full object-cover object-top"
          />
        </figure>
        <p>
          <Link
            href="/cv"
            className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
          >
            Open the CV
          </Link>
        </p>
        <div className="mt-8">
          <h2 className="text-lg font-semibold tracking-tight">
            Technology exposure
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Named in the published roles. This is exposure, not a mastery claim.
          </p>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {(
              [
                ["2008–2010", ["Joomla", "WordPress"]],
                ["2012–2013", ["PHP", "Zend"]],
                [
                  "2014–2015",
                  [
                    "CodeIgniter",
                    "jQuery",
                    "Ruby on Rails",
                    "Android",
                    "Node.js",
                    "ExtJS",
                    "Symfony",
                    "Yii",
                    "Proteus",
                    "C",
                  ],
                ],
                [
                  "2015–2021",
                  [
                    "Node.js",
                    "Express",
                    "JavaScript",
                    "ExtJS",
                    "Laravel",
                    "Bootstrap",
                    "CodeIgniter",
                    "HTML",
                    "CSS",
                    "Android",
                  ],
                ],
                [
                  "2021–Open",
                  [
                    "Laravel",
                    "Shopify",
                    "Intelligems",
                    "Google Tag Manager",
                    "Google Analytics 4",
                    "Google Optimize",
                    "VWO",
                    "Convert",
                  ],
                ],
              ] as const
            ).map(([period, tools]) => (
              <li
                key={period}
                className="grid gap-3 py-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:items-start"
              >
                <p className="font-mono text-xs text-muted">{period}</p>
                <ul className="flex flex-wrap gap-2">
                  {tools.map((tool) => (
                    <li
                      key={tool}
                      className="border border-line px-2 py-1 font-mono text-xs text-muted"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-8">
          <ExperienceList items={site.experience} />
        </div>
        {site.experience.length === 0 ? (
          <RecordOutline
            title="What a published role contains"
            items={[
              "The role title.",
              "The organization.",
              "The start, and the end or that the end is open.",
              "A summary of the work.",
              "The individual contribution, kept separate from the team's outcome.",
            ]}
          />
        ) : null}
      </div>
    </Main>
  );
}
