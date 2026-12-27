"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { PrintCv } from "@/components/content/ProfileActions";
import { useQueryState } from "@/components/content/useQueryState";
import { parseCvVersion, type CvDocument } from "@/lib/content/cv";

export type CvVersion = {
  id: string;
  label: string;
  description: string;
  href: string;
  document: CvDocument;
  text: string;
};

export function CvExplorer({
  versions,
  children,
}: {
  versions: CvVersion[];
  children: ReactNode;
}) {
  const { search, update } = useQueryState();
  const id = parseCvVersion(
    search,
    versions.map((version) => version.id),
  );
  const selected = versions.find((version) => version.id === id) ?? versions[0];
  if (!selected) return <>{children}</>;

  return (
    <>
      <section
        aria-labelledby="cv-versions"
        className="portfolio-enhanced visual-panel mb-6 rounded-2xl border border-line/60 bg-paper p-5 print:hidden"
      >
        <h2 id="cv-versions" className="text-lg font-semibold tracking-tight">
          Choose a CV version
        </h2>
        <div
          role="group"
          aria-labelledby="cv-versions"
          className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
        >
          {versions.map((version) => (
            <button
              key={version.id}
              type="button"
              className="portfolio-button"
              aria-pressed={version.id === selected.id}
              onClick={() => {
                if (version.id !== selected.id) {
                  update(
                    { version: version.id === "concise" ? "" : version.id },
                    "push",
                    true,
                  );
                }
              }}
            >
              {version.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm leading-6 text-muted" aria-live="polite">
          {selected.description}
        </p>
      </section>

      <div className="mb-4 flex flex-wrap items-center gap-3 print:hidden">
        <a
          href={selected.href}
          className="portfolio-button portfolio-button-primary"
        >
          Download CV (PDF)
        </a>
        <PrintCv />
        <Link href="/contact/" className="portfolio-button">
          Contact
        </Link>
        <Link href="/experience/" className="portfolio-button">
          Read the full experience
        </Link>
      </div>
      <CvTextActions key={selected.id} version={selected} />

      <details className="mb-8 rounded-xl border border-line/60 px-4 print:hidden">
        <summary className="min-h-11 cursor-pointer py-3 text-sm font-medium">
          All CV downloads
        </summary>
        <ul className="grid gap-x-6 pb-3 sm:grid-cols-2 lg:grid-cols-3">
          {versions.map((version) => (
            <li key={version.id}>
              <a
                href={version.href}
                className="inline-flex min-h-11 items-center text-sm underline underline-offset-4"
              >
                {version.label} (PDF)
              </a>
            </li>
          ))}
        </ul>
      </details>

      {selected.document.contact ? (
        <p className="mb-6 hidden text-sm print:block">
          {selected.document.name} · {selected.document.contact}
        </p>
      ) : null}

      {selected.id === "concise" ? (
        children
      ) : (
        <div className="space-y-10">
          <p className="text-sm font-medium text-muted">{selected.label}</p>
          {selected.document.sections.map((section, sectionIndex) => (
            <section
              key={section.title}
              aria-labelledby={`cv-section-${sectionIndex}`}
            >
              <h2
                id={`cv-section-${sectionIndex}`}
                className="font-display text-2xl font-semibold tracking-tight"
              >
                {section.title}
              </h2>
              {section.entries.length > 0 ? (
                <ol className="mt-4 divide-y divide-line border-y border-line">
                  {section.entries.map((entry, index) => (
                    <li
                      key={`${entry.title}-${index}`}
                      id={entry.anchor}
                      className="cv-entry py-5"
                    >
                      <h3 className="text-xl font-semibold tracking-tight">
                        {entry.href ? (
                          <Link
                            href={new URL(entry.href).pathname}
                            className="inline-flex min-h-11 items-center underline underline-offset-4"
                          >
                            {entry.title}
                          </Link>
                        ) : (
                          entry.title
                        )}
                      </h3>
                      {entry.meta ? (
                        <p className="mt-1 font-mono text-xs text-muted">
                          {entry.meta}
                        </p>
                      ) : null}
                      <p className="mt-2 max-w-3xl text-muted">
                        {entry.summary}
                      </p>
                      {entry.bullets.length > 0 ? (
                        <ul className="mt-3 max-w-3xl list-disc space-y-1 pl-6 text-sm leading-6 text-muted">
                          {entry.bullets.map((bullet, bulletIndex) => (
                            <li key={bulletIndex}>{bullet}</li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-4 text-sm text-muted">
                  No published records in this section.
                </p>
              )}
            </section>
          ))}
          {selected.document.technologies.length > 0 ? (
            <section aria-labelledby="cv-technologies">
              <h2
                id="cv-technologies"
                className="font-display text-2xl font-semibold tracking-tight"
              >
                Technology exposure
              </h2>
              <p className="mt-3 leading-7 text-muted">
                {selected.document.technologies.join(", ")}
              </p>
              <p className="mt-2 text-sm text-muted">
                Exposure, not a mastery claim.
              </p>
            </section>
          ) : null}
        </div>
      )}
    </>
  );
}

function CvTextActions({ version }: { version: CvVersion }) {
  const [status, setStatus] = useState("");

  async function copy(kind: "text" | "link") {
    try {
      const url = new URL("/cv/", window.location.origin);
      if (version.id !== "concise") url.searchParams.set("version", version.id);
      await navigator.clipboard.writeText(
        kind === "text" ? version.text : url.toString(),
      );
      setStatus(kind === "text" ? "CV text copied." : "CV link copied.");
    } catch {
      setStatus("Copy failed. Use the PDF download or print this page.");
    }
  }

  function download() {
    const url = URL.createObjectURL(
      new Blob([version.text], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `cv-${version.id}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("CV text downloaded.");
  }

  return (
    <div className="portfolio-enhanced mb-6 flex flex-wrap items-center gap-2 print:hidden">
      <button
        type="button"
        className="portfolio-button"
        onClick={() => copy("text")}
      >
        Copy CV text
      </button>
      <button type="button" className="portfolio-button" onClick={download}>
        Download CV text
      </button>
      <button
        type="button"
        className="portfolio-button"
        onClick={() => copy("link")}
      >
        Copy CV link
      </button>
      <span role="status" className="text-sm text-muted">
        {status}
      </span>
    </div>
  );
}
