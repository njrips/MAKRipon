import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";

export const metadata: Metadata = {
  title: "Labs",
  description:
    "Synthetic engineering models. Results are worked examples, not production measurements.",
};

const labs = [
  {
    href: "/labs/architecture",
    title: "Architecture",
    summary: "A constant-rate comparison of a queue and a synchronous service.",
    available: true,
  },
  {
    href: "/labs/experimentation",
    title: "Experimentation",
    summary: "Not built yet.",
    available: false,
  },
  {
    href: "/labs/automation",
    title: "Automation",
    summary: "Not built yet.",
    available: false,
  },
];

export default function LabsPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Synthetic"
        title="Labs"
        lede="These models explain a mechanism with made-up inputs. They do not describe a client system or a measured outcome."
      />
      <ul className="mx-auto w-full max-w-5xl divide-y divide-line border-y border-line px-6">
        {labs.map((lab) => (
          <li key={lab.title} className="py-6">
            <h2 className="text-xl font-semibold tracking-tight">
              {lab.available ? (
                <Link
                  href={lab.href}
                  className="underline-offset-4 hover:underline"
                >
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
