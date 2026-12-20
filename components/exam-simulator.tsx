"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Download,
  Eye,
  Flame,
  LockKeyhole,
  MessageCircle,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  SkipForward,
  Sparkles,
  Trophy,
  UserRound,
  Volume2,
  VolumeX,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Content types (a subset of the speaking content the page loads)     */
/* ------------------------------------------------------------------ */

type SimTopic = {
  slug: string;
  title: string;
  situation: string | null;
  question: string | null;
  modelAnswer: string | null;
};
type SimEssay = {
  slug: string;
  title: string;
  versions: Array<{
    versionLabel: string;
    sortOrder: number;
    sections: Array<{ content: string; sortOrder: number }>;
  }>;
};
export type SimContent = {
  modules: Array<{
    tasks: Array<{
      type: string;
      themes: Array<{ topics: SimTopic[] }>;
      essays: SimEssay[];
    }>;
  }>;
};

type TaskKey = "t1" | "t2" | "t3";
type Mode = TaskKey | "full";

type Phase = { label: string; seconds: number; kind: "prep" | "speak" };

/* Official TCF Canada oral timings */
const TASK_INFO: Record<
  TaskKey,
  { name: string; short: string; phases: Phase[]; tip: string; checks: string[] }
> = {
  t1: {
    name: "Tâche 1 · Entretien dirigé",
    short: "Entretien dirigé",
    phases: [{ label: "À vous de parler", seconds: 150, kind: "speak" }],
    tip: "Répondez directement, donnez une raison, puis un petit exemple personnel.",
    checks: [
      "J'ai répondu à chaque question avec au moins 3 phrases.",
      "J'ai donné un exemple personnel.",
      "J'ai utilisé le passé composé ou l'imparfait.",
      "J'ai parlé sans longues pauses.",
    ],
  },
  t2: {
    name: "Tâche 2 · Exercice en interaction",
    short: "Interaction",
    phases: [
      { label: "Préparation", seconds: 120, kind: "prep" },
      { label: "À vous de parler", seconds: 230, kind: "speak" },
    ],
    tip: "Saluez, expliquez votre situation, posez une question à la fois et réagissez aux réponses.",
    checks: [
      "J'ai commencé par une salutation et une phrase de contexte.",
      "J'ai posé au moins 10 questions différentes.",
      "J'ai gardé le même registre (tu ou vous) du début à la fin.",
      "J'ai utilisé des connecteurs : tout d'abord, ensuite, pour terminer…",
    ],
  },
  t3: {
    name: "Tâche 3 · Expression d'un point de vue",
    short: "Point de vue",
    phases: [{ label: "À vous de parler", seconds: 270, kind: "speak" }],
    tip: "Donnez votre position, deux arguments avec un exemple, un contre-argument, puis une conclusion.",
    checks: [
      "J'ai annoncé clairement ma position dans l'introduction.",
      "J'ai donné au moins deux arguments avec un exemple.",
      "J'ai présenté un contre-argument (Cependant…).",
      "J'ai terminé par une vraie conclusion.",
    ],
  },
};

const MODES: Array<{
  key: Mode;
  title: string;
  subtitle: string;
  time: string;
  accent: "blue" | "white" | "red" | "flag";
  icon: typeof UserRound;
}> = [
  { key: "t1", title: "Tâche 1", subtitle: "Entretien dirigé", time: "2 min 30", accent: "blue", icon: UserRound },
  { key: "t2", title: "Tâche 2", subtitle: "Interaction", time: "2 min + 3 min 50", accent: "white", icon: MessageCircle },
  { key: "t3", title: "Tâche 3", subtitle: "Point de vue", time: "4 min 30", accent: "red", icon: Mic },
  { key: "full", title: "Examen complet", subtitle: "Les 3 tâches à la suite", time: "≈ 13 min", accent: "flag", icon: Trophy },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function pick<T>(items: T[]): T | null {
  return items.length ? items[Math.floor(Math.random() * items.length)] : null;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function uniqueByTitle<T extends { title: string; slug: string }>(items: T[]) {
  const map = new Map<string, T>();
  for (const item of items) {
    const key = item.title.trim().toLowerCase();
    const current = map.get(key);
    // Prefer the most recent corrected copy (slug ending in -v2).
    if (!current || /-v2$/.test(item.slug)) map.set(key, item);
  }
  return [...map.values()];
}

function numberedLines(text: string | null) {
  return (text ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => /^\d{1,2}[.)]\s+/.test(line))
    .map((line) => line.replace(/^\d{1,2}[.)]\s+/, ""));
}

/** Task 1 answers are stored as "1. Question" followed by the answer. */
function taskOneAnswers(text: string | null) {
  const answers = new Map<string, string>();
  let current = "";
  let lines: string[] = [];
  for (const raw of (text ?? "").split(/\r?\n/)) {
    const line = raw.trim();
    const numbered = line.match(/^\d{1,2}[.)]\s+(.*)$/);
    if (numbered) {
      if (current) answers.set(current, lines.join(" ").trim());
      current = numbered[1].trim();
      lines = [];
    } else if (line && current) {
      lines.push(line);
    }
  }
  if (current) answers.set(current, lines.join(" ").trim());
  return answers;
}

function formatTime(seconds: number) {
  const safe = Math.max(0, Math.ceil(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

const HISTORY_KEY = "chez-sim-history";
type History = { sessions: number; days: string[] };

function readHistory(): History {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? (JSON.parse(raw) as History) : null;
    if (parsed && Array.isArray(parsed.days)) return parsed;
  } catch {
    /* storage unavailable */
  }
  return { sessions: 0, days: [] };
}

function writeHistory(history: History) {
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    /* storage unavailable */
  }
}

function streakOf(days: string[]) {
  const set = new Set(days);
  let streak = 0;
  const day = new Date();
  for (;;) {
    const key = day.toISOString().slice(0, 10);
    if (!set.has(key)) {
      if (streak === 0) {
        day.setDate(day.getDate() - 1);
        if (!set.has(day.toISOString().slice(0, 10))) return 0;
        continue;
      }
      return streak;
    }
    streak += 1;
    day.setDate(day.getDate() - 1);
  }
}

/* ------------------------------------------------------------------ */
/* Draws: what the candidate gets for each task                        */
/* ------------------------------------------------------------------ */

type Draw =
  | { task: "t1"; title: string; questions: string[]; answers: string[] }
  | { task: "t2"; title: string; prompt: string; model: string }
  | { task: "t3"; title: string; model: string };

function useDecks(content: SimContent | null) {
  return useMemo(() => {
    const tasks = content?.modules.flatMap((m) => m.tasks) ?? [];
    const t1Topics = uniqueByTitle(
      tasks.filter((t) => t.type === "TASK1").flatMap((t) => t.themes.flatMap((th) => th.topics)),
    );
    const t1Pool: Array<{ question: string; answer: string; topic: string }> = [];
    for (const topic of t1Topics) {
      const answers = taskOneAnswers(topic.modelAnswer);
      for (const question of numberedLines(topic.question)) {
        if (/présenter/i.test(question)) continue;
        t1Pool.push({ question, answer: answers.get(question) ?? "", topic: topic.title });
      }
    }
    const t2Topics = uniqueByTitle(
      tasks.filter((t) => t.type === "TASK2").flatMap((t) => t.themes.flatMap((th) => th.topics)),
    ).filter((topic) => topic.situation && topic.question);
    const t3Essays = uniqueByTitle(tasks.filter((t) => t.type === "TASK3").flatMap((t) => t.essays));
    return { t1Pool, t2Topics, t3Essays };
  }, [content]);
}

/** Picks a topic for a task. With `preferTitle`, that exact topic is used when it exists. */
function drawFor(
  task: TaskKey,
  decks: ReturnType<typeof useDecks>,
  preferTitle?: string,
): Draw | null {
  const same = (title: string) =>
    Boolean(preferTitle) && title.trim().toLowerCase() === preferTitle!.trim().toLowerCase();
  if (task === "t1") {
    const fromTopic = decks.t1Pool.filter((item) => same(item.topic));
    const chosen = (fromTopic.length ? fromTopic : shuffle(decks.t1Pool)).slice(0, 4);
    if (!chosen.length) return null;
    return {
      task,
      title: "Présentez-vous, puis répondez aux questions de l'examinateur.",
      questions: chosen.map((c) => c.question),
      answers: chosen.map((c) => c.answer),
    };
  }
  if (task === "t2") {
    const topic = decks.t2Topics.find((item) => same(item.title)) ?? pick(decks.t2Topics);
    if (!topic) return null;
    return {
      task,
      title: topic.title,
      prompt: (topic.situation ?? "").replace(/[«»➡]/g, "").trim(),
      model: topic.question ?? "",
    };
  }
  const essay = decks.t3Essays.find((item) => same(item.title)) ?? pick(decks.t3Essays);
  if (!essay) return null;
  const version =
    essay.versions.find((v) => /clb\s*7/i.test(v.versionLabel)) ?? essay.versions[0];
  const model = version
    ? [...version.sections]
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((s) => s.content.trim())
        .filter((c) => c && !/^_+$/.test(c))
        .join("\n")
    : "";
  return { task, title: essay.title, model };
}

/* ------------------------------------------------------------------ */
/* Sound                                                               */
/* ------------------------------------------------------------------ */

function useBeep(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  return useCallback(
    (tones: number[] = [880]) => {
      if (!enabled) return;
      try {
        const Ctor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return;
        ctx.current = ctx.current ?? new Ctor();
        const audio = ctx.current;
        tones.forEach((freq, i) => {
          const osc = audio.createOscillator();
          const gain = audio.createGain();
          osc.frequency.value = freq;
          osc.type = "sine";
          const start = audio.currentTime + i * 0.18;
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.exponentialRampToValueAtTime(0.2, start + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);
          osc.connect(gain).connect(audio.destination);
          osc.start(start);
          osc.stop(start + 0.17);
        });
      } catch {
        /* audio not available */
      }
    },
    [enabled],
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

type Stage = "home" | "ready" | "running" | "review" | "done";

type RecStatus = "idle" | "asking" | "ready" | "denied" | "unsupported";
type Recording = { url: string; ext: string; seconds: number };

const REC_PREF_KEY = "chez-sim-record";

function pickMime() {
  if (typeof MediaRecorder === "undefined") return "";
  const options = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"];
  return options.find((t) => MediaRecorder.isTypeSupported?.(t)) ?? "";
}

/** Records the student's voice with the browser microphone. Nothing is uploaded. */
function useRecorder() {
  const stream = useRef<MediaStream | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const startedAt = useRef(0);
  const pausedFor = useRef(0);
  const pausedAt = useRef(0);
  const [status, setStatus] = useState<RecStatus>("idle");
  const [live, setLive] = useState(false);

  useEffect(() => {
    const ok =
      typeof window !== "undefined" &&
      !!navigator.mediaDevices?.getUserMedia &&
      typeof MediaRecorder !== "undefined";
    if (!ok) setStatus("unsupported");
  }, []);

  const prepare = useCallback(async () => {
    if (stream.current) return true;
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setStatus("unsupported");
      return false;
    }
    setStatus("asking");
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      });
      setStatus("ready");
      return true;
    } catch {
      setStatus("denied");
      return false;
    }
  }, []);

  const discard = useCallback(() => {
    const rec = recorder.current;
    recorder.current = null;
    chunks.current = [];
    if (rec && rec.state !== "inactive") {
      rec.ondataavailable = null;
      rec.onstop = null;
      try {
        rec.stop();
      } catch {
        /* already stopped */
      }
    }
    setLive(false);
  }, []);

  const start = useCallback(() => {
    if (!stream.current) return;
    discard();
    const mime = pickMime();
    let rec: MediaRecorder;
    try {
      rec = mime ? new MediaRecorder(stream.current, { mimeType: mime }) : new MediaRecorder(stream.current);
    } catch {
      return;
    }
    chunks.current = [];
    rec.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.current.push(e.data);
    };
    rec.start(1000);
    recorder.current = rec;
    startedAt.current = Date.now();
    pausedFor.current = 0;
    setLive(true);
  }, [discard]);

  const pause = useCallback(() => {
    const rec = recorder.current;
    if (rec && rec.state === "recording") {
      rec.pause();
      pausedAt.current = Date.now();
    }
  }, []);

  const resume = useCallback(() => {
    const rec = recorder.current;
    if (rec && rec.state === "paused") {
      rec.resume();
      pausedFor.current += Date.now() - pausedAt.current;
    }
  }, []);

  const stop = useCallback(
    () =>
      new Promise<Recording | null>((resolve) => {
        const rec = recorder.current;
        if (!rec || rec.state === "inactive") {
          resolve(null);
          return;
        }
        if (rec.state === "paused") pausedFor.current += Date.now() - pausedAt.current;
        const seconds = Math.max(0, (Date.now() - startedAt.current - pausedFor.current) / 1000);
        rec.onstop = () => {
          const type = rec.mimeType || chunks.current[0]?.type || "audio/webm";
          const blob = new Blob(chunks.current, { type });
          chunks.current = [];
          recorder.current = null;
          setLive(false);
          if (!blob.size) {
            resolve(null);
            return;
          }
          resolve({
            url: URL.createObjectURL(blob),
            ext: type.includes("mp4") ? "m4a" : type.includes("ogg") ? "ogg" : "webm",
            seconds,
          });
        };
        rec.stop();
      }),
    [],
  );

  const release = useCallback(() => {
    discard();
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    setStatus((s) => (s === "unsupported" ? s : "idle"));
  }, [discard]);

  useEffect(() => release, [release]);

  return useMemo(
    () => ({ status, live, prepare, start, pause, resume, stop, discard, release }),
    [status, live, prepare, start, pause, resume, stop, discard, release],
  );
}

export function ExamSimulator({
  content,
  loading,
  signedIn,
  onSignIn,
  preset = null,
  onPresetUsed,
}: {
  content: SimContent | null;
  loading: boolean;
  signedIn: boolean;
  onSignIn: () => void;
  /** Opens the simulator on one specific topic (from a topic page). */
  preset?: { task: TaskKey; title: string } | null;
  onPresetUsed?: () => void;
}) {
  const decks = useDecks(content);
  const [mode, setMode] = useState<Mode>("t2");
  const [stage, setStage] = useState<Stage>("home");
  const [queue, setQueue] = useState<TaskKey[]>([]);
  const [step, setStep] = useState(0);
  const [draw, setDraw] = useState<Draw | null>(null);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(true);
  const [t1Index, setT1Index] = useState(0);
  const [showModel, setShowModel] = useState(false);
  const [checks, setChecks] = useState<Record<string, boolean[]>>({});
  const [history, setHistory] = useState<History>({ sessions: 0, days: [] });
  const endAt = useRef(0);
  const mic = useRecorder();
  const [recordOn, setRecordOn] = useState(true);
  const [recordings, setRecordings] = useState<Partial<Record<TaskKey, Recording>>>({});
  const recordingsRef = useRef(recordings);
  recordingsRef.current = recordings;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(REC_PREF_KEY);
      if (saved === "off") setRecordOn(false);
    } catch {
      /* storage not available */
    }
  }, []);

  const toggleRecord = () => {
    setRecordOn((on) => {
      const next = !on;
      try {
        window.localStorage.setItem(REC_PREF_KEY, next ? "on" : "off");
      } catch {
        /* storage not available */
      }
      if (!next) mic.release();
      return next;
    });
  };

  const clearRecordings = useCallback(() => {
    Object.values(recordingsRef.current).forEach((r) => r && URL.revokeObjectURL(r.url));
    setRecordings({});
  }, []);

  useEffect(
    () => () => {
      Object.values(recordingsRef.current).forEach((r) => r && URL.revokeObjectURL(r.url));
    },
    [],
  );

  const dropRecording = (key: TaskKey) => {
    setRecordings((prev) => {
      const old = prev[key];
      if (old) URL.revokeObjectURL(old.url);
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const quit = () => {
    mic.release();
    clearRecordings();
    setStage("home");
  };
  const beep = useBeep(sound);

  useEffect(() => setHistory(readHistory()), []);

  const task = queue[step];
  const info = task ? TASK_INFO[task] : null;
  const phase = info?.phases[phaseIndex];
  const total = phase?.seconds ?? 1;

  const startPhase = useCallback((seconds: number) => {
    endAt.current = Date.now() + seconds * 1000;
    setRemaining(seconds);
    setPaused(false);
  }, []);

  // Start straight on the topic chosen from a topic page.
  const decksReady =
    decks.t1Pool.length + decks.t2Topics.length + decks.t3Essays.length > 0;
  useEffect(() => {
    if (!preset || !decksReady) return;
    const first = drawFor(preset.task, decks, preset.title);
    onPresetUsed?.();
    if (!first) return;
    setMode(preset.task);
    setQueue([preset.task]);
    setStep(0);
    setDraw(first);
    setChecks({});
    clearRecordings();
    setStage("ready");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [preset, decksReady, decks, onPresetUsed, clearRecordings]);

  const begin = (selected: Mode) => {
    const nextQueue: TaskKey[] = selected === "full" ? ["t1", "t2", "t3"] : [selected];
    const first = drawFor(nextQueue[0], decks);
    if (!first) return;
    setMode(selected);
    setQueue(nextQueue);
    setStep(0);
    setDraw(first);
    setChecks({});
    clearRecordings();
    setStage("ready");
  };

  const launch = async () => {
    if (!info || !task) return;
    dropRecording(task);
    mic.discard();
    if (recordOn) await mic.prepare();
    setPhaseIndex(0);
    setT1Index(0);
    setShowModel(false);
    startPhase(info.phases[0].seconds);
    setStage("running");
    beep([660, 880]);
    if (recordOn && info.phases[0].kind === "speak") mic.start();
  };

  const finishTask = useCallback(() => {
    beep([880, 660, 520]);
    setStage("review");
    const key = task;
    if (!key) return;
    void mic.stop().then((rec) => {
      if (rec) setRecordings((prev) => ({ ...prev, [key]: rec }));
    });
  }, [beep, mic, task]);

  const nextPhase = useCallback(() => {
    if (!info) return;
    if (phaseIndex + 1 < info.phases.length) {
      setPhaseIndex((i) => i + 1);
      startPhase(info.phases[phaseIndex + 1].seconds);
      beep([660, 880]);
      if (recordOn && info.phases[phaseIndex + 1].kind === "speak") mic.start();
    } else {
      finishTask();
    }
  }, [info, phaseIndex, startPhase, beep, finishTask, recordOn, mic]);

  // The countdown is based on a fixed end time, so it stays accurate even
  // when the browser slows timers down.
  useEffect(() => {
    if (stage !== "running" || paused) return;
    const id = window.setInterval(() => {
      const left = (endAt.current - Date.now()) / 1000;
      setRemaining(left);
      if (left <= 0) {
        window.clearInterval(id);
        nextPhase();
      }
    }, 200);
    return () => window.clearInterval(id);
  }, [stage, paused, nextPhase]);

  const togglePause = () => {
    if (paused) {
      endAt.current = Date.now() + remaining * 1000;
      setPaused(false);
      mic.resume();
    } else {
      setPaused(true);
      mic.pause();
    }
  };

  const reshuffle = () => {
    if (!task) return;
    const next = drawFor(task, decks);
    if (next) setDraw(next);
  };

  const continueAfterReview = () => {
    if (step + 1 < queue.length) {
      const nextTask = queue[step + 1];
      const next = drawFor(nextTask, decks);
      setStep((s) => s + 1);
      setDraw(next);
      setShowModel(false);
      setStage("ready");
      return;
    }
    const today = new Date().toISOString().slice(0, 10);
    const updated: History = {
      sessions: history.sessions + 1,
      days: [...new Set([...history.days, today])].slice(-60),
    };
    writeHistory(updated);
    setHistory(updated);
    mic.release();
    setStage("done");
  };

  const toggleCheck = (key: TaskKey, index: number) => {
    setChecks((prev) => {
      const list = [...(prev[key] ?? TASK_INFO[key].checks.map(() => false))];
      list[index] = !list[index];
      return { ...prev, [key]: list };
    });
  };

  const score = useMemo(() => {
    const keys = queue;
    const totalChecks = keys.reduce((n, k) => n + TASK_INFO[k].checks.length, 0);
    const done = keys.reduce((n, k) => n + (checks[k] ?? []).filter(Boolean).length, 0);
    return { done, total: totalChecks };
  }, [queue, checks]);

  const streak = streakOf(history.days);
  const empty =
    !decks.t1Pool.length && !decks.t2Topics.length && !decks.t3Essays.length;

  /* ---------------------------- render ---------------------------- */

  const progress = Math.min(1, Math.max(0, 1 - remaining / total));
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const urgent = stage === "running" && remaining <= 30;

  return (
    <section className="sim" aria-live="polite">
      <div className="sim-flag" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      {stage === "home" && (
        <>
          <header className="sim-hero">
            <div>
              <span className="sim-kicker">
                <Sparkles size={14} /> Salle d&apos;examen · TCF Canada
              </span>
              <h1>
                Entraînez-vous <em>comme le jour J.</em>
              </h1>
              <p>
                Un sujet tiré au hasard, le vrai chronomètre de l&apos;examen,
                puis le modèle de réponse pour vous corriger. Exam simulator
                with real TCF timing.
              </p>
            </div>
            <div className="sim-stats">
              <div>
                <Flame size={18} />
                <strong>{streak}</strong>
                <span>jour{streak === 1 ? "" : "s"} de suite</span>
              </div>
              <div>
                <Trophy size={18} />
                <strong>{history.sessions}</strong>
                <span>simulations</span>
              </div>
            </div>
          </header>

          {loading && <p className="sim-note">Chargement des sujets…</p>}
          {!loading && empty && (
            <p className="sim-note">Aucun sujet publié pour le moment.</p>
          )}

          <div className="sim-modes">
            {MODES.map((m) => {
              const Icon = m.icon;
              const available =
                m.key === "full"
                  ? decks.t1Pool.length && decks.t2Topics.length && decks.t3Essays.length
                  : m.key === "t1"
                    ? decks.t1Pool.length
                    : m.key === "t2"
                      ? decks.t2Topics.length
                      : decks.t3Essays.length;
              return (
                <button
                  key={m.key}
                  type="button"
                  className={`sim-mode sim-mode--${m.accent}`}
                  disabled={!available}
                  onClick={() => begin(m.key)}
                >
                  <span className="sim-mode-icon">
                    <Icon size={22} />
                  </span>
                  <span className="sim-mode-title">{m.title}</span>
                  <span className="sim-mode-sub">{m.subtitle}</span>
                  <span className="sim-mode-time">
                    <Clock3 size={14} /> {m.time}
                  </span>
                  <span className="sim-mode-go">
                    Commencer <ArrowRight size={15} />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="sim-how">
            {[
              ["1", "Tirez un sujet", "Un sujet au hasard parmi tous les sujets du site."],
              ["2", "Parlez à voix haute", "Le chronomètre suit le vrai temps de l'examen."],
              ["3", "Comparez", "Lisez le modèle et cochez ce que vous avez réussi."],
            ].map(([n, title, text]) => (
              <div key={n} className="sim-how-step">
                <span>{n}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {(stage === "ready" || stage === "running" || stage === "review") && info && draw && (
        <div className="sim-stage">
          <div className="sim-topbar">
            <button type="button" className="sim-ghost" onClick={quit}>
              ← Quitter
            </button>
            {queue.length > 1 && (
              <ol className="sim-steps" aria-label="Progression">
                {queue.map((k, i) => (
                  <li
                    key={k}
                    className={i < step ? "is-done" : i === step ? "is-current" : ""}
                  >
                    {i < step ? <CheckCircle2 size={14} /> : i + 1}
                    <span>{TASK_INFO[k].short}</span>
                  </li>
                ))}
              </ol>
            )}
            <button
              type="button"
              className="sim-ghost"
              onClick={() => setSound((s) => !s)}
              aria-label={sound ? "Couper le son" : "Activer le son"}
            >
              {sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
          </div>

          <div className="sim-grid">
            <div className="sim-card sim-prompt">
              <span className="sim-task-name">{info.name}</span>
              <h2>{draw.title}</h2>
              {draw.task === "t2" && <p className="sim-situation">{draw.prompt}</p>}
              {draw.task === "t1" && (
                <ol className="sim-questions">
                  {draw.questions.map((q, i) => (
                    <li
                      key={q}
                      className={
                        stage !== "running"
                          ? ""
                          : i < t1Index
                            ? "is-done"
                            : i === t1Index
                              ? "is-current"
                              : "is-hidden"
                      }
                    >
                      {stage === "running" && i > t1Index ? "Question suivante…" : q}
                    </li>
                  ))}
                </ol>
              )}
              <p className="sim-tip">
                <Sparkles size={14} /> {info.tip}
              </p>
              {stage === "ready" && (
                <div className="sim-actions">
                  <button type="button" className="sim-primary" onClick={launch}>
                    <Play size={16} /> Lancer le chrono
                  </button>
                  <button type="button" className="sim-secondary" onClick={reshuffle}>
                    <Shuffle size={16} /> Autre sujet
                  </button>
                  {mic.status !== "unsupported" && (
                    <button
                      type="button"
                      className={`sim-rec-toggle${recordOn ? " is-on" : ""}`}
                      aria-pressed={recordOn}
                      onClick={toggleRecord}
                    >
                      {recordOn ? <Mic size={16} /> : <MicOff size={16} />}
                      {recordOn ? "Enregistrement activé" : "Enregistrement désactivé"}
                    </button>
                  )}
                </div>
              )}
              {stage === "ready" && recordOn && mic.status === "denied" && (
                <p className="sim-rec-note">
                  <MicOff size={14} /> Le micro est bloqué. Autorisez le micro dans votre navigateur
                  (icône à gauche de l&apos;adresse), puis relancez le chrono.
                </p>
              )}
              {stage === "ready" && recordOn && mic.status !== "denied" && mic.status !== "unsupported" && (
                <p className="sim-rec-note">
                  <Mic size={14} /> Votre voix sera enregistrée pendant la parole, pour la réécouter
                  ensuite. Rien n&apos;est envoyé : l&apos;enregistrement reste sur votre appareil.
                </p>
              )}
              {stage === "running" && draw.task === "t1" && t1Index < draw.questions.length - 1 && (
                <div className="sim-actions">
                  <button
                    type="button"
                    className="sim-secondary"
                    onClick={() => setT1Index((i) => i + 1)}
                  >
                    Question suivante <ArrowRight size={15} />
                  </button>
                </div>
              )}
            </div>

            <div className={`sim-card sim-timer${urgent ? " is-urgent" : ""}${phase?.kind === "prep" ? " is-prep" : ""}`}>
              {stage === "review" ? (
                <div className="sim-timer-done">
                  <CheckCircle2 size={44} />
                  <strong>Temps écoulé !</strong>
                  <span>Comparez maintenant avec le modèle.</span>
                </div>
              ) : (
                <>
                  <span className="sim-phase">
                    {stage === "ready" ? "Prêt(e) ?" : phase?.label}
                  </span>
                  {stage === "running" && mic.live && (
                    <span className={`sim-rec-live${paused ? " is-paused" : ""}`}>
                      <i aria-hidden="true" /> {paused ? "Enregistrement en pause" : "Enregistrement…"}
                    </span>
                  )}
                  <div className="sim-ring">
                    <svg viewBox="0 0 220 220" aria-hidden="true">
                      <circle className="sim-ring-track" cx="110" cy="110" r={radius} />
                      <circle
                        className="sim-ring-bar"
                        cx="110"
                        cy="110"
                        r={radius}
                        strokeDasharray={circumference}
                        strokeDashoffset={stage === "running" ? circumference * progress : 0}
                      />
                    </svg>
                    <div className="sim-ring-time">
                      <strong>
                        {formatTime(stage === "ready" ? info.phases[0].seconds : remaining)}
                      </strong>
                      <span>
                        {info.phases.length > 1
                          ? `Étape ${stage === "ready" ? 1 : phaseIndex + 1}/${info.phases.length}`
                          : "Parole"}
                      </span>
                    </div>
                  </div>
                  {stage === "running" && (
                    <div className="sim-controls">
                      <button type="button" onClick={togglePause} aria-label={paused ? "Reprendre" : "Pause"}>
                        {paused ? <Play size={18} /> : <Pause size={18} />}
                      </button>
                      <button type="button" onClick={nextPhase} aria-label="Passer à l'étape suivante">
                        <SkipForward size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPhaseIndex(0);
                          startPhase(info.phases[0].seconds);
                          mic.discard();
                          if (recordOn && info.phases[0].kind === "speak") mic.start();
                        }}
                        aria-label="Recommencer le chrono"
                      >
                        <RotateCcw size={18} />
                      </button>
                    </div>
                  )}
                  {stage === "ready" && (
                    <ul className="sim-phases">
                      {info.phases.map((p) => (
                        <li key={p.label}>
                          {p.kind === "prep" ? "Préparation" : "Parole"} · {formatTime(p.seconds)}
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </div>
          </div>

          {stage === "review" && task && (
            <div className="sim-review">
              {recordings[task] ? (
                <div className="sim-card sim-recording">
                  <div className="sim-recording-head">
                    <span className="sim-recording-icon">
                      <Mic size={18} />
                    </span>
                    <div>
                      <h3>Réécoutez-vous</h3>
                      <p className="sim-muted">
                        Écoutez votre réponse ({formatTime(recordings[task]!.seconds)}), puis comparez avec le
                        modèle. Notez les hésitations, les fautes et les idées oubliées.
                      </p>
                    </div>
                  </div>
                  <audio controls preload="metadata" src={recordings[task]!.url} className="sim-audio" />
                  <a
                    className="sim-ghost"
                    href={recordings[task]!.url}
                    download={`tcf-${task}-${new Date().toISOString().slice(0, 10)}.${recordings[task]!.ext}`}
                  >
                    <Download size={15} /> Télécharger
                  </a>
                </div>
              ) : recordOn && mic.status === "denied" ? (
                <div className="sim-card sim-recording is-empty">
                  <p className="sim-muted">
                    <MicOff size={14} /> Pas d&apos;enregistrement : le micro est bloqué dans votre navigateur.
                  </p>
                </div>
              ) : null}
              <div className="sim-card">
                <h3>Auto-évaluation</h3>
                <p className="sim-muted">Cochez ce que vous avez vraiment fait.</p>
                <ul className="sim-checks">
                  {info.checks.map((label, i) => {
                    const on = (checks[task] ?? [])[i] ?? false;
                    return (
                      <li key={label}>
                        <button
                          type="button"
                          className={on ? "is-on" : ""}
                          aria-pressed={on}
                          onClick={() => toggleCheck(task, i)}
                        >
                          <CheckCircle2 size={18} /> {label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="sim-card sim-model">
                <div className="sim-model-head">
                  <h3>Modèle de réponse</h3>
                  {signedIn && !showModel && (
                    <button type="button" className="sim-secondary" onClick={() => setShowModel(true)}>
                      <Eye size={16} /> Afficher
                    </button>
                  )}
                </div>
                {!signedIn ? (
                  <div className="sim-locked">
                    <LockKeyhole size={18} />
                    <span>Connectez-vous pour voir le modèle de réponse.</span>
                    <button type="button" className="sim-primary" onClick={onSignIn}>
                      Se connecter
                    </button>
                  </div>
                ) : showModel ? (
                  draw.task === "t1" ? (
                    <dl className="sim-t1-answers">
                      {draw.questions.map((q, i) => (
                        <div key={q}>
                          <dt>{q}</dt>
                          <dd>{draw.answers[i] || "—"}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <div className="sim-model-text">{draw.model}</div>
                  )
                ) : (
                  <p className="sim-muted">
                    Essayez d&apos;abord de vous souvenir de ce que vous avez dit, puis affichez le modèle.
                  </p>
                )}
              </div>

              <div className="sim-actions sim-actions--end">
                <button type="button" className="sim-secondary" onClick={launch}>
                  <RotateCcw size={16} /> Refaire ce sujet
                </button>
                <button type="button" className="sim-primary" onClick={continueAfterReview}>
                  {step + 1 < queue.length ? (
                    <>
                      Tâche suivante <ArrowRight size={16} />
                    </>
                  ) : (
                    <>
                      Terminer <Trophy size={16} />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {stage === "done" && (
        <div className="sim-done">
          <div className="sim-confetti" aria-hidden="true">
            {Array.from({ length: 36 }, (_, i) => (
              <span key={i} style={{ ["--i" as string]: i }} />
            ))}
          </div>
          <Trophy size={52} />
          <h2>Bravo !</h2>
          <p>
            {mode === "full" ? "Examen complet terminé." : "Simulation terminée."} Vous avez
            coché <strong>{score.done}</strong> point{score.done === 1 ? "" : "s"} sur{" "}
            {score.total}.
          </p>
          <div className="sim-score-bar">
            <span style={{ width: `${score.total ? (score.done / score.total) * 100 : 0}%` }} />
          </div>
          <p className="sim-muted">
            {score.done === score.total
              ? "Parfait ! Passez au niveau supérieur avec un autre sujet."
              : "Chaque simulation vous rapproche du jour J. Refaites-en une demain !"}
          </p>
          <div className="sim-actions">
            <button type="button" className="sim-primary" onClick={() => begin(mode)}>
              <Shuffle size={16} /> Nouveau sujet
            </button>
            <button type="button" className="sim-secondary" onClick={() => setStage("home")}>
              Choisir une autre tâche
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
