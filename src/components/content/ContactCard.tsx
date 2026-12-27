"use client";

import { useState } from "react";

export function ContactCard({ card }: { card: string }) {
  const [status, setStatus] = useState("");
  return (
    <>
      <button
        type="button"
        className="portfolio-button portfolio-enhanced"
        onClick={() => {
          const url = URL.createObjectURL(
            new Blob([card], { type: "text/vcard;charset=utf-8" }),
          );
          const link = document.createElement("a");
          link.href = url;
          link.download = "contact.vcf";
          document.body.appendChild(link);
          link.click();
          link.remove();
          window.setTimeout(() => URL.revokeObjectURL(url), 1000);
          setStatus("Contact card downloaded.");
        }}
      >
        Save contact card
      </button>
      <span role="status" className="text-sm text-muted">
        {status}
      </span>
    </>
  );
}
