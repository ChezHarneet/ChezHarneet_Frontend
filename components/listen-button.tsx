"use client";

import { useEffect, useRef, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import { speakFrench } from "../lib/speech";

const copy = {
  fr: { listen: "Écouter", stop: "Arrêter" },
  en: { listen: "Listen", stop: "Stop" },
};

export default function ListenButton({
  text,
  subject,
  language,
  compact = false,
  caption,
}: {
  text: string;
  /** What will be read, for screen readers. */
  subject: string;
  language: "fr" | "en";
  compact?: boolean;
  caption?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const stop = useRef<(() => void) | null>(null);

  // Stop when the text changes or the learner leaves the page.
  useEffect(() => () => stop.current?.(), [text]);

  const labels = copy[language];
  const toggle = () => {
    if (playing) {
      stop.current?.();
      return;
    }
    setPlaying(true);
    stop.current = speakFrench(text, () => {
      stop.current = null;
      setPlaying(false);
    });
  };

  return (
    <button
      type="button"
      className={`listen-button${compact ? " is-compact" : ""}${playing ? " is-playing" : ""}`}
      aria-label={`${playing ? labels.stop : labels.listen} : ${subject}`}
      title={playing ? labels.stop : labels.listen}
      onClick={toggle}
    >
      {playing ? (
        <Square size={14} aria-hidden="true" />
      ) : (
        <Volume2 size={15} aria-hidden="true" />
      )}
      {!compact && (playing ? labels.stop : (caption ?? labels.listen))}
    </button>
  );
}
