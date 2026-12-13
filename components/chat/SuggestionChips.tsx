import { SUGGESTIONS } from "@/lib/constants";
export default function SuggestionChips({ onPick, disabled }: { onPick: (text: string) => void; disabled?: boolean }) {
  return (
    <div className="vl-chips" aria-label="Suggested prompts">
      {SUGGESTIONS.map((s) => (
        <button key={s} type="button" className="vl-chip" disabled={disabled} onClick={() => onPick(s)}>{s}</button>
      ))}
    </div>
  );
}
