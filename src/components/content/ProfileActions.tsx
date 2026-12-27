"use client";

import { useEffect, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  return (
    <span className="portfolio-enhanced inline-flex flex-wrap items-center gap-3">
      <button
        type="button"
        className="portfolio-button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setStatus("Email address copied.");
          } catch {
            setStatus(`Copy failed. The email address is ${email}.`);
          }
        }}
      >
        Copy email address
      </button>
      <span role="status" className="text-sm text-muted">
        {status}
      </span>
    </span>
  );
}

export function PrintCv() {
  useEffect(() => {
    let closed: HTMLDetailsElement[] = [];
    const before = () => {
      closed = [
        ...document.querySelectorAll<HTMLDetailsElement>(
          "details.earlier-career:not([open])",
        ),
      ];
      for (const detail of closed) detail.open = true;
    };
    const after = () => {
      for (const detail of closed) detail.open = false;
      closed = [];
    };
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);

  return (
    <button
      type="button"
      className="portfolio-button portfolio-enhanced print:hidden"
      onClick={() => window.print()}
    >
      Print CV
    </button>
  );
}
