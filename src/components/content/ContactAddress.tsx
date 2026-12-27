export function ContactAddress({
  contact,
  className = "text-ink",
}: {
  contact: string;
  className?: string;
}) {
  const href = contact.includes("@") ? `mailto:${contact}` : contact;

  return (
    <a
      href={href}
      className={[
        "inline-flex min-h-11 items-center underline underline-offset-4",
        className,
      ].join(" ")}
    >
      {contact}
    </a>
  );
}
