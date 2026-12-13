import type { Metadata } from "next";
import Link from "next/link";
import { ContactAddress } from "@/components/content/ContactAddress";
import { PageIntro } from "@/components/content/PageIntro";
import { SectionMark } from "@/components/content/SectionMark";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";

const routes = [
  { href: "/projects", label: "Work", mark: "work" },
  { href: "/experience", label: "Experience", mark: "experience" },
  { href: "/capabilities", label: "Capabilities", mark: "capabilities" },
  { href: "/decisions", label: "Decisions", mark: "decisions" },
  { href: "/labs", label: "Labs", mark: "labs" },
];

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Public email for M.A.K. Ripon. This page does not collect messages.",
};

export default function ContactPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Reach"
        title="Contact"
        lede="This page does not collect messages. A static site has no server to receive them."
        mark="contact"
      />
      <div className="field-close mx-auto w-full max-w-[76rem] px-6 py-10">
        {site.profile.contact ? (
          <ContactAddress contact={site.profile.contact} />
        ) : (
          <p className="max-w-2xl text-sm leading-6 text-muted">
            No public contact address is approved yet.
          </p>
        )}
        <h2 className="mt-10 text-lg font-semibold tracking-tight">
          Published routes
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          The rest of the record is on these pages.
        </p>
        <ul className="mt-4 flex flex-col gap-1 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
          {routes.map((route) => (
            <li key={route.href}>
              <Link
                href={route.href}
                className="inline-flex min-h-11 items-center gap-2 text-ink underline underline-offset-4"
              >
                <SectionMark id={route.mark} />
                {route.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Main>
  );
}
