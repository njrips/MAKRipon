import { site } from "@/content/site";

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function personData() {
  const { name, role, contact, promise } = site.profile;
  if (!name || !role || !contact) return null;
  return {
    "@type": "Person",
    name,
    jobTitle: role,
    description: promise,
    email: `mailto:${contact}`,
    url: "https://makripon.com/about/",
    image: "https://makripon.com/portraits/hero.png",
  };
}

export function ProfileJsonLd() {
  const person = personData();
  if (!person) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: jsonLdScript({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: "https://makripon.com/about/",
          inLanguage: "en",
          isPartOf: { "@id": "https://makripon.com/#website" },
          mainEntity: { ...person, "@id": "https://makripon.com/#person" },
        }),
      }}
    />
  );
}

export function SiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://makripon.com/#website",
    name: site.profile.name ?? "Profile",
    ...(site.profile.name
      ? {
          publisher: {
            "@type": "Person",
            "@id": "https://makripon.com/#person",
            name: site.profile.name,
            url: "https://makripon.com/about/",
          },
        }
      : {}),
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
