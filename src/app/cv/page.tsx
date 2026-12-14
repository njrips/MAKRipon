import type { Metadata } from "next";
import Link from "next/link";
import { ExperienceList } from "@/components/content/ExperienceList";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";
import { portraits } from "@/content/portraits";
import { site } from "@/content/site";

const name = site.profile.name ?? "Profile";
const role = site.profile.role ?? "Software Engineer";

export const metadata: Metadata = {
  title: "CV",
  description: `The published career record for ${name}. It repeats the verified roles.`,
};

export default function CvPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Career record"
        title="CV"
        lede={`${name}, ${role}. This short record repeats the published roles. The experience page keeps every contribution line.`}
        portrait={portraits.hero}
        mark="cv"
      />
      <div className="field-ledger mx-auto w-full max-w-[76rem] px-6 py-8">
        <ExperienceList items={site.experience} detail="summary" />
        <p className="mt-8 flex flex-col gap-2 sm:flex-row sm:gap-6">
          <a
            href="/cv.pdf"
            className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
          >
            Download CV (PDF)
          </a>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center text-sm text-ink underline underline-offset-4"
          >
            Contact
          </Link>
        </p>
      </div>
    </Main>
  );
}
