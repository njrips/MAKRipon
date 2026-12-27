import type { ReactNode } from "react";
import { GuideNavigation } from "@/components/layout/GuideNavigation";
import { site } from "@/content/site";
import { buildGuides } from "@/lib/navigation/guides";

const guides = buildGuides(site);

export function Main({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <main id="content" tabIndex={-1} className={className}>
      <GuideNavigation position="start" guides={guides} />
      {children}
      <GuideNavigation position="end" guides={guides} />
    </main>
  );
}
