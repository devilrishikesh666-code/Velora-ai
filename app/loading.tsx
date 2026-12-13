import Skeleton from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="vl-loading" role="status" aria-label="Loading Velora">
      <div className="vl-container" style={{ display: "grid", gap: 18, maxWidth: 720 }}>
        <Skeleton height={28} width="42%" />
        <Skeleton height={72} />
        <Skeleton height={20} width="78%" />
        <Skeleton height={20} width="58%" />
        <p className="vl-lead">Velora is taking the stage…</p>
      </div>
    </div>
  );
}
