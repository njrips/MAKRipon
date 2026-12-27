import Link from "next/link";
import { LabIllustration } from "@/components/labs/LabIllustration";
import { PageIntro } from "@/components/content/PageIntro";
import { SectionMark } from "@/components/content/SectionMark";
import { StatusChip } from "@/components/content/StatusChip";
import { Main } from "@/components/layout/Main";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata = pageMetadata(
  "/labs",
  "Labs",
  "Synthetic engineering models. Results are worked examples, not production measurements.",
);

const labs = [
  {
    href: "/labs/architecture/",
    mark: "architecture",
    title: "Architecture",
    summary:
      "Change traffic, workers, and caching to compare queued and synchronous service.",
    features: [
      "Request flow and overload calculations",
      "Side-by-side scenario comparison",
      "Queue and rejection over time",
    ],
    scenarios: [
      {
        label: "See what happens when a queue falls behind",
        href: "/labs/architecture/?architecture.service=4#interactive-architecture",
      },
      {
        label: "Reduce demand with a cache",
        href: "/labs/architecture/?architecture.service=6&architecture.cache=0.5#interactive-architecture",
      },
    ],
  },
  {
    href: "/labs/experimentation/",
    mark: "experimentation",
    title: "Experimentation",
    summary:
      "Plan a sample size and analyze synthetic A/B test counts, including early reads and uneven assignment.",
    features: [
      "Sample-size planning",
      "Conversion rates and confidence intervals",
      "Assignment and early-reading checks",
    ],
    scenarios: [
      {
        label: "Analyze a completed experiment",
        href: "/labs/experimentation/#interactive-experiment",
      },
      {
        label: "See the effect of an early read",
        href: "/labs/experimentation/?experiment.peeked=true#interactive-experiment",
      },
    ],
  },
  {
    href: "/labs/automation/",
    mark: "automation",
    title: "Automation",
    summary:
      "Step through a workflow with validation, bounded retries, error handling, and human approval.",
    features: [
      "Selectable workflow steps",
      "Idempotent and non-idempotent actions",
      "Dead-letter and discard policies",
    ],
    scenarios: [
      {
        label: "Follow a workflow to approval",
        href: "/labs/automation/#interactive-automation",
      },
      {
        label: "See an exhausted retry limit",
        href: "/labs/automation/?automation.failures=5&automation.retries=1#interactive-automation",
      },
    ],
  },
];

export default function LabsPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Synthetic"
        title="Labs"
        lede="These models explain a mechanism with made-up inputs. They do not describe a client system or a measured outcome."
        mark="labs"
      />
      {labs.length === 0 ? (
        <p className="mx-auto mt-10 w-full max-w-[76rem] border border-dashed border-line px-5 py-8 text-sm text-muted">
          No labs are published yet.
        </p>
      ) : (
        <div className="mx-auto w-full max-w-[76rem] px-6 py-10">
          <ul className="grid gap-5 lg:grid-cols-3">
            {labs.map((lab) => (
              <li
                key={lab.title}
                className="visual-card flex min-w-0 flex-col rounded-2xl border border-line bg-paper p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <SectionMark id={lab.mark} className="size-6 shrink-0" />
                  <StatusChip>Synthetic</StatusChip>
                </div>
                <div className="mt-5">
                  <LabIllustration
                    kind={
                      lab.mark as
                        "architecture" | "experimentation" | "automation"
                    }
                  />
                </div>
                <h2 className="mt-5 font-display text-2xl font-semibold tracking-tight">
                  <Link
                    href={lab.href}
                    className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                  >
                    {lab.title}
                  </Link>
                </h2>
                <p className="mt-2 leading-7 text-muted">{lab.summary}</p>
                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm">
                  {lab.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <Link
                    href={lab.href}
                    className="portfolio-button portfolio-button-primary w-full"
                  >
                    Open {lab.title.toLowerCase()} lab
                  </Link>
                  <ul className="mt-4 border-t border-line/60 pt-3">
                    {lab.scenarios.map((scenario) => (
                      <li key={scenario.href}>
                        <Link
                          href={scenario.href}
                          className="flex min-h-11 items-center py-2 text-sm underline underline-offset-4"
                        >
                          {scenario.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-sm leading-6 text-muted">
            Every lab runs in your browser. Share a scenario by copying its
            link, download a JSON report or CSV spreadsheet, or import a saved
            JSON report to continue. Undo and redo restore changes made during
            your visit. The worked examples remain available without JavaScript.
          </p>
        </div>
      )}
    </Main>
  );
}
