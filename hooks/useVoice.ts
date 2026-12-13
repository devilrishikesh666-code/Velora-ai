"use client";
import { useCallback, useEffect, useRef, useState } from "react";

interface RecognitionAlternative { transcript: string }
interface RecognitionResult { isFinal: boolean; 0: RecognitionAlternative }
interface RecognitionEvent { results: ArrayLike<RecognitionResult>; resultIndex: number }
interface RecognitionErrorEvent { error: string }
interface SpeechRecognitionLike {
  lang: string; interimResults: boolean; continuous: boolean;
  onresult: ((e: RecognitionEvent) => void) | null;
  onerror: ((e: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void; stop: () => void; abort: () => void;
}
type RecognitionCtor = new () => SpeechRecognitionLike;

function getCtor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as Record<string, unknown>;
  const ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return typeof ctor === "function" ? (ctor as RecognitionCtor) : null;
}

export function useVoice(onTranscript: (text: string, isFinal: boolean) => void) {
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const cbRef = useRef(onTranscript);
  cbRef.current = onTranscript;

  useEffect(() => {
    setSupported(getCtor() !== null);
    return () => { recRef.current?.abort(); };
  }, []);

  const stop = useCallback(() => { recRef.current?.stop(); setListening(false); }, []);

  const start = useCallback(() => {
    const Ctor = getCtor();
    if (!Ctor) { setError("Voice input is not supported in this browser. Try Chrome."); return; }
    setError(null);
    const rec = new Ctor();
    rec.lang = "en-US"; rec.interimResults = true; rec.continuous = false;
    rec.onresult = (e) => {
      let text = ""; let isFinal = false;
      for (let i = e.resultIndex; i < e.results.length; i++) {
        text += e.results[i][0].transcript;
        if (e.results[i].isFinal) isFinal = true;
      }
      if (text) cbRef.current(text, isFinal);
    };
    rec.onerror = (e) => { setError(e.error === "not-allowed" ? "Microphone permission was denied." : "Voice input stopped. Please try again."); setListening(false); };
    rec.onend = () => setListening(false);
    recRef.current = rec;
    try { rec.start(); setListening(true); } catch { setError("Could not start voice input."); }
  }, []);

  const toggle = useCallback(() => { if (listening) stop(); else start(); }, [listening, start, stop]);
  return { listening, supported, error, start, stop, toggle };
}
export default useVoice;
