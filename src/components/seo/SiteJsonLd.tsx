import { site } from "@/content/site";

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function PersonJsonLd() {
  const { name, role, contact } = site.profile;
  if (!name || !role || !contact) return null;

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle: role,
    email: `mailto:${contact}`,
    url: "https://makripon.com/",
    image: "https://makripon.com/portraits/hero.png",
    knowsAbout: [
      "Backend systems",
      "ERP",
      "A/B testing",
      "Laravel",
      "Node.js",
      "E-commerce",
      "Shopify",
    ],
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdScript(data) }}
    />
  );
}

export function SiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.profile.name ?? "Profile",
    description: site.profile.promise,
    url: "https://makripon.com/",
    inLanguage: "en",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdScript(data) }}
    />
  );
}
