export default function Separator({ pixel = false }: { pixel?: boolean }) {
  return pixel ? <div className="vl-pixel-divider" role="separator" aria-hidden="true" /> : <hr className="vl-separator" />;
}
