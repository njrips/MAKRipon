import { PageIntro } from "@/components/content/PageIntro";
import { AutomationExamples } from "@/components/labs/AutomationExamples";
import { Main } from "@/components/layout/Main";
import { pageMetadata } from "@/lib/seo/page-metadata";

export const metadata = pageMetadata(
  "/labs/automation",
  "Automation lab",
  "Synthetic workflow trace with a bounded retry and a human approval. Not a production system.",
);

export default function AutomationLabPage() {
  return (
    <Main className="pb-16">
      <PageIntro
        crumbs={[{ href: "/labs/", label: "Labs" }]}
        eyebrow="Synthetic model"
        title="Automation lab"
        lede="A check or a condition can stop an event, a retry can run out, and a successful call can still wait for a person."
        mark="automation"
      />
      <AutomationExamples />
    </Main>
  );
}
