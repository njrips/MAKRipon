export function ContactAddress({ contact }: { contact: string }) {
  const href = contact.includes("@") ? `mailto:${contact}` : contact;

  return (
    <a
      href={href}
      className="inline-flex min-h-11 items-center text-ink underline underline-offset-4"
    >
      {contact}
    </a>
  );
}
