import type { Metadata } from "next";
import Link from "next/link";
import { NotFoundSearch } from "@/components/content/NotFoundSearch";
import { PageIntro } from "@/components/content/PageIntro";
import { SectionMark } from "@/components/content/SectionMark";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";

const brand = site.profile.name ?? "Profile";
const description = "The address does not match a published page.";

export const metadata: Metadata = {
  title: "Page not found",
  description,
  robots: { index: false, follow: true },
  openGraph: {
    title: `Page not found · ${brand}`,
    description,
    siteName: brand,
    type: "website",
    locale: "en",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "M.A.K. Ripon, software engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Page not found · ${brand}`,
    description,
    images: [
      {
        url: "/og.png",
        alt: `${brand}, software engineer`,
      },
    ],
  },
};

const routes = [
  { href: "/about/", label: "About", mark: "experience" },
  { href: "/projects/", label: "Work", mark: "work" },
  { href: "/experience/", label: "Experience", mark: "experience" },
  { href: "/capabilities/", label: "Capabilities", mark: "capabilities" },
  { href: "/insights/", label: "Insights", mark: "evidence" },
  { href: "/search/", label: "Search", mark: "capabilities" },
  { href: "/decisions/", label: "Decisions", mark: "decisions" },
  { href: "/labs/", label: "Labs", mark: "labs" },
  { href: "/cv/", label: "CV", mark: "cv" },
  { href: "/contact/", label: "Contact", mark: "contact" },
  { href: "/universe/", label: "Explore in 3D", mark: "universe" },
];

export default function NotFound() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="404"
        title="This page is not on the site"
        lede="The address does not match a published page. Search for what you need or choose a page below."
      />
      <NotFoundSearch />
      <ul className="mx-auto mt-6 grid w-full max-w-[76rem] gap-3 px-6 text-sm sm:grid-cols-2 lg:grid-cols-5">
        {routes.map((route) => (
          <li key={route.href}>
            <Link
              href={route.href}
              className="visual-card flex h-full min-h-14 items-center gap-2 rounded-xl border border-line/60 bg-paper px-4 py-3 underline-offset-4 hover:underline"
            >
              <SectionMark id={route.mark} />
              {route.label}
            </Link>
          </li>
        ))}
      </ul>
    </Main>
  );
}
