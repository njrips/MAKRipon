import type { ReactNode } from "react";

export function Main({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <main id="content" tabIndex={-1} className={className}>
      {children}
    </main>
  );
}
