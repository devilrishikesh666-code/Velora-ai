const DOTS = Array.from({ length: 36 }, (_, i) => ({
  left: (i * 37.7) % 100,
  top: 18 + ((i * 23.3) % 72),
  size: 2 + (i % 3),
  duration: 7 + (i % 7),
  delay: (i % 9) * 0.7,
}));
export default function Particles() {
  return (
    <div className="vl-particles" aria-hidden="true">
      {DOTS.map((d, i) => (
        <span key={i} className="vl-particle" style={{ left: `${d.left}%`, top: `${d.top}%`, width: d.size, height: d.size, animationDuration: `${d.duration}s`, animationDelay: `${d.delay}s` }} />
      ))}
    </div>
  );
}
