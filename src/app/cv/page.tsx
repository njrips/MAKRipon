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
        lede={`${name}, ${role}. This page repeats the verified roles. It is the same record as the experience page.`}
        portrait={portraits.hero}
        mark="cv"
      />
      <div className="field-ledger mx-auto w-full max-w-[76rem] px-6 py-8">
        <ExperienceList items={site.experience} />
        <p className="mt-8">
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
