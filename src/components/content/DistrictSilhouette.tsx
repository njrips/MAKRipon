import { districtLayouts } from "@/components/content/districtGeometry";

export function DistrictSilhouette({
  id,
  className = "h-10 w-12 shrink-0",
}: {
  id: string;
  className?: string;
}) {
  const layout = districtLayouts[id];
  if (!layout) return null;

  return (
    <svg viewBox="-52 -46 104 92" className={className} aria-hidden="true">
      <path
        d={layout.path}
        className="fill-none stroke-accent"
        strokeWidth="3"
      />
    </svg>
  );
}
