import type { Metadata } from "next";
import { PageIntro } from "@/components/content/PageIntro";
import { Main } from "@/components/layout/Main";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Public contact details, published only after approval.",
};

export default function ContactPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="Reach"
        title="Contact"
        lede={
          site.profile.contact ??
          "No public contact address is approved yet. This page does not collect messages, because a static site has no server to receive them."
        }
      />
      <div className="mx-auto w-full max-w-5xl px-6">
        <p className="max-w-2xl text-sm leading-6 text-muted">
          When an address is approved, it will be written into the canonical
          profile and shown here as a normal link. It will not be invented for
          the sake of a complete layout.
        </p>
      </div>
    </Main>
  );
}
