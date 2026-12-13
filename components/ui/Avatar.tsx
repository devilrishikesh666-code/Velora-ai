export default function Avatar({ name, variant = "assistant", size = 40 }: { name: string; variant?: "assistant" | "user"; size?: number }) {
  const initial = name.trim().charAt(0).toUpperCase() || "V";
  return (
    <span className={`vl-avatar${variant === "user" ? " vl-avatar--user" : ""}`} style={{ width: size, height: size, fontSize: size * 0.42 }} role="img" aria-label={name}>
      {initial}
    </span>
  );
}
