import { canonicalPath } from "@/lib/seo/canonical";

const siteUrl = "https://makripon.com";

export type BreadcrumbCrumb = {
  href: string;
  label: string;
};

export function breadcrumbJsonLd(
  title: string,
  crumbs: readonly BreadcrumbCrumb[] = [],
) {
  const trail = [
    { href: "/", label: "Home" },
    ...crumbs,
    { href: "", label: title },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => {
      const item: {
        "@type": "ListItem";
        position: number;
        name: string;
        item?: string;
      } = {
        "@type": "ListItem",
        position: index + 1,
        name: crumb.label,
      };
      if (crumb.href) {
        const path = canonicalPath(crumb.href);
        item.item = path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;
      }
      return item;
    }),
  };
}
