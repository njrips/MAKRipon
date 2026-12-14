export function StatusChip({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center border border-accent px-2 py-1 font-mono text-xs text-accent">
      {children}
    </span>
  );
}
