import type { Metadata } from "next";
import { site } from "@/content/site";
import { canonicalPath } from "@/lib/seo/canonical";

const siteUrl = "https://makripon.com";
const brand = site.profile.name ?? "Profile";
const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "M.A.K. Ripon, software engineer",
};

export function pageMetadata(
  path: string,
  title: string,
  description: string,
): Metadata {
  const canonical = canonicalPath(path);
  const url = canonical === "/" ? `${siteUrl}/` : `${siteUrl}${canonical}`;
  const socialTitle = `${title} · ${brand}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: brand,
      type: "website",
      locale: "en",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [
        {
          url: "/og.png",
          alt: `${brand}, software engineer`,
        },
      ],
    },
  };
}
