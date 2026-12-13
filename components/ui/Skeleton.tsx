export default function Skeleton({ height = 20, width = "100%" }: { height?: number; width?: string }) {
  return <div className="vl-skeleton" style={{ height, width }} aria-hidden="true" />;
}
