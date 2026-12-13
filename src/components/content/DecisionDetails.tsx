import { site } from "@/content/site";
import type { Decision } from "@/schemas/content";

function NamedList({
  title,
  items,
  heading,
}: {
  title: string;
  items: readonly string[];
  heading: "h3" | "h4";
}) {
  if (items.length === 0) return null;
  const Title = heading;

  return (
    <section className="mt-4">
      <Title className="text-sm font-medium">{title}</Title>
      <ul className="mt-2 max-w-2xl list-disc space-y-1 pl-5 text-sm leading-6 text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function DecisionDetails({
  decision,
  heading = "h3",
}: {
  decision: Decision;
  heading?: "h3" | "h4";
}) {
  const Title = heading;
  const evidence =
    decision.evidenceIds?.flatMap((id) => {
      const record = site.evidence.find((item) => item.id === id);
      if (!record || record.approvalStatus === "not-for-publication") {
        return [];
      }
      return [record.title];
    }) ?? [];

  return (
    <div>
      <p className="mt-3 max-w-2xl text-muted">{decision.context}</p>
      <NamedList
        title="Constraints"
        items={decision.constraints ?? []}
        heading={heading}
      />
      <NamedList
        title="Options"
        items={decision.options ?? []}
        heading={heading}
      />
      <p className="mt-3 max-w-2xl">{decision.decision}</p>
      <p className="mt-3 max-w-2xl text-muted">{decision.rationale}</p>
      <NamedList
        title="Trade-offs"
        items={decision.tradeoffs ?? []}
        heading={heading}
      />
      <NamedList
        title="Consequences"
        items={decision.consequences ?? []}
        heading={heading}
      />
      <NamedList title="Evidence" items={evidence} heading={heading} />
      {decision.retrospective ? (
        <section className="mt-4">
          <Title className="text-sm font-medium">Retrospective</Title>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            {decision.retrospective}
          </p>
        </section>
      ) : null}
    </div>
  );
}
