import { describe, expect, it } from "vitest";
import { jsonLdScript } from "@/components/seo/SiteJsonLd";

describe("jsonLdScript", () => {
  it("escapes angle brackets so the payload cannot close the script", () => {
    expect(jsonLdScript({ description: "</script><script>" })).not.toContain(
      "</script>",
    );
  });
});
