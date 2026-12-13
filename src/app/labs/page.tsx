import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/content/PageIntro";
import { SectionMark } from "@/components/content/SectionMark";
import { Main } from "@/components/layout/Main";

export const metadata: Metadata = {
  title: "Labs",
  description:
    "Synthetic engineering models. Results are worked examples, not production measurements.",
};

const labs = [
  {
    href: "/labs/architecture",
    mark: "architecture",
    title: "Architecture",
    summary: "A constant-rate comparison of a queue and a synchronous service.",
    available: true,
  },
  {
    href: "/labs/experimentation",
    mark: "experimentation",
    title: "Experimentation",
    summary:
      "A sample-size plan, a 95% interval, and a sample-ratio check on synthetic counts.",
    available: true,
  },
  {
    href: "/labs/automation",
    mark: "automation",
    title: "Automation",
    summary:
      "A fixed trace with a condition, a bounded retry, an error handler, and a human approval.",
    available: true,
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
      <ul className="field-grid mx-auto w-full max-w-[76rem] divide-y divide-line border-y border-line px-6">
        {labs.map((lab) => (
          <li
            key={lab.title}
            className="relative py-6 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent"
          >
            <h2 className="text-xl font-semibold tracking-tight">
              {lab.available ? (
                <Link
                  href={lab.href}
                  className="inline-flex min-h-11 items-center gap-3 underline underline-offset-4 after:absolute after:inset-0"
                >
                  <SectionMark id={lab.mark} className="size-5 shrink-0" />
                  {lab.title}
                </Link>
              ) : (
                lab.title
              )}
            </h2>
            <p className="mt-2 max-w-2xl text-muted">{lab.summary}</p>
          </li>
        ))}
      </ul>
    </Main>
  );
}
