"use client";

import Link from "next/link";
import { useState } from "react";
import { readingListHref } from "@/lib/content/reading-list";

export function StudyActions({ slug, brief }: { slug: string; brief: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      const url = new URL(`/projects/${slug}/`, window.location.origin);
      await navigator.clipboard.writeText(url.toString());
      setStatus("Case study link copied.");
    } catch {
      setStatus("Copy failed. Copy the address from your browser.");
    }
  }

  function download() {
    const url = URL.createObjectURL(
      new Blob([brief], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `${slug}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus("Case study downloaded.");
  }

  return (
    <div className="portfolio-enhanced mt-4 flex flex-wrap items-center gap-2 print:hidden">
      <button type="button" className="portfolio-button" onClick={copy}>
        Copy case study link
      </button>
      <button type="button" className="portfolio-button" onClick={download}>
        Download case study
      </button>
      <button
        type="button"
        className="portfolio-button"
        onClick={() => window.print()}
      >
        Print case study
      </button>
      <Link href={readingListHref([slug])} className="portfolio-button">
        Start a reading list with this study
      </Link>
      <span role="status" className="text-sm text-muted">
        {status}
      </span>
    </div>
  );
}
