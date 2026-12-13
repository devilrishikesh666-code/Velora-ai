export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="vl-marquee" aria-label={items.join(", ")}>
      <div className="vl-marquee__track" aria-hidden="true">
        {row.map((item, i) => <span className="vl-marquee__item" key={`${item}-${i}`}>{item}</span>)}
      </div>
    </div>
  );
}
