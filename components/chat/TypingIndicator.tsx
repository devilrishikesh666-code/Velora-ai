export default function TypingIndicator() {
  return (
    <div className="vl-msg vl-msg--assistant" role="status" aria-label="Velora is typing">
      <div className="vl-bubble vl-typing" aria-hidden="true"><span /><span /><span /></div>
    </div>
  );
}
