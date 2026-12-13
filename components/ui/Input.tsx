import type { InputHTMLAttributes } from "react";
interface Props extends InputHTMLAttributes<HTMLInputElement> { label: string; id: string; }
export default function Input({ label, id, ...rest }: Props) {
  return (
    <div className="vl-field">
      <label className="vl-label" htmlFor={id}>{label}</label>
      <input id={id} className="vl-input" {...rest} />
    </div>
  );
}
