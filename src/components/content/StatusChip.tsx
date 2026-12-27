export function StatusChip({ children }: { children: string }) {
  return (
    <span className="status-chip inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/60 bg-accent/5 px-2.5 py-1 font-mono text-xs text-accent">
      {children}
    </span>
  );
}
