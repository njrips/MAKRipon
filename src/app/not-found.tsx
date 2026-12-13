import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";

export const metadata: Metadata = {
  title: "Page not found",
};

const routes = [
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/decisions", label: "Decisions" },
  { href: "/labs", label: "Labs" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="404"
        title="This page is not on the site"
        lede="The address does not match a published page. Work, experience, capabilities, decisions, labs, and contact are the routes that exist today."
      />
      <ul className="mx-auto flex w-full max-w-5xl flex-col gap-1 px-6 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
        {routes.map((route) => (
          <li key={route.href}>
            <Link
              href={route.href}
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              {route.label}
            </Link>
          </li>
        ))}
      </ul>
    </Main>
  );
}
