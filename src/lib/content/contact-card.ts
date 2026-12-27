import type { SiteContent } from "@/schemas/content";

function escape(value: string) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r\n|\r|\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

function fold(line: string) {
  const encoder = new TextEncoder();
  const lines: string[] = [];
  let current = "";
  for (const char of line) {
    if (encoder.encode(current + char).length > 75) {
      lines.push(current);
      current = " ";
    }
    current += char;
  }
  lines.push(current);
  return lines.join("\r\n");
}

/** A contact card containing only the approved public profile fields. */
export function contactCard(profile: SiteContent["profile"]): string | null {
  if (!profile.name || !profile.contact || !profile.contact.includes("@")) {
    return null;
  }
  return (
    [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `N:${escape(profile.name)};;;;`,
      `FN:${escape(profile.name)}`,
      ...(profile.role ? [`TITLE:${escape(profile.role)}`] : []),
      `EMAIL;TYPE=INTERNET:${escape(profile.contact)}`,
      "URL:https://makripon.com/",
      "END:VCARD",
    ]
      .map(fold)
      .join("\r\n") + "\r\n"
  );
}
