import { forwardRef, type TextareaHTMLAttributes } from "react";
interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> { label?: string; id: string; }
const Textarea = forwardRef<HTMLTextAreaElement, Props>(function Textarea({ label, id, ...rest }, ref) {
  const field = <textarea ref={ref} id={id} className="vl-textarea" {...rest} />;
  if (!label) return field;
  return <div className="vl-field"><label className="vl-label" htmlFor={id}>{label}</label>{field}</div>;
});
export default Textarea;
