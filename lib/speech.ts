/** Some browsers stop a single long utterance after about 15 seconds. */
const MAX_CHUNK_LENGTH = 180;

let currentPlayback = 0;

/** Removes notation that should be seen but not read aloud. */
export function textForSpeech(text: string) {
  return text
    // "indienne (F) / indien (M)" → read one form, not both.
    .replace(/\s*\(F\)\s*\/\s*[^()/]*\(M\)/g, "")
    .replace(/\s*\([FM]\)/g, "")
    // "végétarien(ne)" → "végétarien"
    .replace(/(\p{L})\((?:e|ne|le|s|se|es|trice|euse)\)/gu, "$1")
    .replace(/[-–—_=]{3,}/g, " ")
    .replace(/\s*[→•*]\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

export function speechChunks(text: string) {
  const sentences =
    textForSpeech(text).match(/[^.!?…]+(?:[.!?…]+["»”]?|$)/g) ?? [];
  return sentences.flatMap((sentence) => {
    const chunks: string[] = [];
    let current = "";
    for (const part of sentence.trim().split(/(?<=[,;:])\s+/)) {
      if (current && current.length + part.length > MAX_CHUNK_LENGTH) {
        chunks.push(current);
        current = part;
      } else current = current ? `${current} ${part}` : part;
    }
    if (current) chunks.push(current);
    return chunks;
  });
}

function frenchVoice() {
  const voices = window.speechSynthesis
    .getVoices()
    .filter((voice) => voice.lang.toLocaleLowerCase().startsWith("fr"));
  const withLanguage = (language: string) =>
    voices.find(
      (voice) => voice.lang.replace("_", "-").toLocaleLowerCase() === language,
    );
  return withLanguage("fr-ca") ?? withLanguage("fr-fr") ?? voices[0];
}

export function stopSpeaking() {
  currentPlayback += 1;
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
}

/**
 * Reads French text aloud, replacing anything already playing. Returns a
 * function that stops this playback only; onEnd runs when it finishes.
 */
export function speakFrench(text: string, onEnd?: () => void) {
  const chunks = speechChunks(text);
  if (
    typeof window === "undefined" ||
    !window.speechSynthesis ||
    !chunks.length
  ) {
    onEnd?.();
    return () => {};
  }
  stopSpeaking();
  const playback = currentPlayback;
  const voice = frenchVoice();
  let ended = false;
  const end = () => {
    if (ended) return;
    ended = true;
    onEnd?.();
  };
  const speakFrom = (index: number) => {
    if (playback !== currentPlayback || index >= chunks.length) return end();
    const utterance = new SpeechSynthesisUtterance(chunks[index]);
    utterance.lang = voice?.lang ?? "fr-CA";
    if (voice) utterance.voice = voice;
    utterance.onend = () => speakFrom(index + 1);
    utterance.onerror = end;
    window.speechSynthesis.speak(utterance);
  };
  speakFrom(0);
  return () => {
    if (playback === currentPlayback) stopSpeaking();
    end();
  };
}
