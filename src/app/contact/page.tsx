import Link from "next/link";
import { ContactAddress } from "@/components/content/ContactAddress";
import { ContactCard } from "@/components/content/ContactCard";
import { contactCard } from "@/lib/content/contact-card";
import { CopyEmail } from "@/components/content/ProfileActions";
import { PageIntro } from "@/components/content/PageIntro";
import { SectionMark } from "@/components/content/SectionMark";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo/page-metadata";

const routes = [
  { href: "/about/", label: "About", mark: "experience" },
  { href: "/projects/", label: "Work", mark: "work" },
  { href: "/experience/", label: "Experience", mark: "experience" },
  { href: "/capabilities/", label: "Capabilities", mark: "capabilities" },
  { href: "/cv/", label: "CV", mark: "cv" },
  { href: "/insights/", label: "Insights", mark: "evidence" },
  { href: "/search/", label: "Search", mark: "capabilities" },
  { href: "/decisions/", label: "Decisions", mark: "decisions" },
  { href: "/labs/", label: "Labs", mark: "labs" },
  { href: "/guide/", label: "Guided tours", mark: "trace" },
];

export const metadata = pageMetadata(
  "/contact",
  "Contact",
  "Public email for M.A.K. Ripon. This page does not collect messages.",
);

export default function ContactPage() {
  const card = contactCard(site.profile);
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Reach"
        title="Contact"
        lede={`Email ${site.profile.name ?? "the site owner"} directly, or review the CV and published work.`}
        mark="contact"
      />
      <div className="field-close profile-content mx-auto w-full max-w-[76rem] px-6 py-10">
        {site.profile.contact ? (
          <section
            aria-labelledby="contact-email"
            className="contact-primary grid gap-6 rounded-2xl border border-line/60 bg-paper p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-8"
          >
            <div className="min-w-0">
              <h2
                id="contact-email"
                className="font-display text-2xl font-semibold tracking-tight"
              >
                Email
              </h2>
              <p className="mt-2 text-sm text-muted">
                Select the address to open your email application.
              </p>
              <div className="mt-3 text-xl font-medium [overflow-wrap:anywhere]">
                <ContactAddress contact={site.profile.contact} />
              </div>
              <div className="mt-3">
                <CopyEmail email={site.profile.contact} />
              </div>
            </div>
            <div className="flex flex-col gap-3 border-t border-line/60 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <Link href="/cv/" className="portfolio-button">
                View CV
              </Link>
              <a href="/cv.pdf" className="portfolio-button">
                Download CV (PDF)
              </a>
              {card ? <ContactCard card={card} /> : null}
            </div>
          </section>
        ) : (
          <p className="max-w-2xl text-sm leading-6 text-muted">
            No public contact address is approved yet.
          </p>
        )}
        {site.profile.contact?.includes("@") ? (
          <section aria-labelledby="contact-topics" className="mt-10">
            <h2
              id="contact-topics"
              className="text-lg font-semibold tracking-tight"
            >
              Start an email about a topic
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Choose a topic to open your email application with a subject
              filled in. You write and send the message there.
            </p>
            <ul className="mt-4 grid gap-4 md:grid-cols-3">
              {[
                {
                  title: "A role or interview",
                  subject: "Role or interview",
                  href: "/cv/",
                  link: "Review the CV",
                },
                {
                  title: "A project or collaboration",
                  subject: "Project or collaboration",
                  href: "/projects/",
                  link: "Review the engineering work",
                },
                {
                  title: "A technical question",
                  subject: "Technical question",
                  href: "/labs/",
                  link: "Explore the labs",
                },
              ].map((topic) => (
                <li
                  key={topic.title}
                  className="visual-card flex flex-col rounded-2xl border border-line/60 bg-paper p-5"
                >
                  <h3 className="font-semibold">{topic.title}</h3>
                  <div className="mt-4">
                    <a
                      className="portfolio-button"
                      href={`mailto:${site.profile.contact}?subject=${encodeURIComponent(topic.subject)}`}
                      aria-label={`Write an email about ${topic.title.toLowerCase()}`}
                    >
                      Write an email
                    </a>
                  </div>
                  <Link
                    href={topic.href}
                    className="mt-2 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
                  >
                    {topic.link}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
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
