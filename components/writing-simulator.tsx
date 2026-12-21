"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Download,
  Eye,
  FileText,
  LockKeyhole,
  Mail,
  Newspaper,
  Pause,
  Play,
  Scale,
  Shuffle,
  Trophy,
} from "lucide-react";
import { WRITING_BANK, type WritingSubject, type WritingTaskKey } from "./writing-bank";

export type { WritingSubject, WritingTaskKey };

type Mode = WritingTaskKey | "full";
type Stage = "home" | "writing" | "review";

/* Official TCF Canada word limits. The whole written test lasts 60 minutes. */
const TASKS: Record<
  WritingTaskKey,
  { name: string; short: string; min: number; max: number; minutes: number; tip: string; checks: string[] }
> = {
  t1: {
    name: "Tâche 1 · Message",
    short: "Message",
    min: 60,
    max: 120,
    minutes: 10,
    tip: "Saluez le destinataire, répondez à chaque point de la consigne, puis terminez par une formule adaptée (tu ou vous).",
    checks: [
      "J'ai écrit entre 60 et 120 mots.",
      "J'ai répondu à tous les points de la consigne.",
      "J'ai utilisé une salutation et une formule finale adaptées au destinataire.",
      "J'ai relu les accords et les conjugaisons.",
    ],
  },
  t2: {
    name: "Tâche 2 · Article / récit",
    short: "Article",
    min: 120,
    max: 150,
    minutes: 20,
    tip: "Donnez un titre, racontez au passé (passé composé + imparfait) en paragraphes, puis terminez par votre avis ou un conseil.",
    checks: [
      "J'ai écrit entre 120 et 150 mots.",
      "J'ai donné un titre et organisé mon texte en paragraphes.",
      "J'ai utilisé le passé composé et l'imparfait correctement.",
      "J'ai terminé par mon avis, une recommandation ou un conseil.",
    ],
  },
  t3: {
    name: "Tâche 3 · Comparer deux points de vue",
    short: "Point de vue",
    min: 120,
    max: 180,
    minutes: 30,
    tip: "Partie 1 : résumez les deux documents avec vos mots (40–60 mots). Partie 2 : donnez votre opinion avec deux arguments et un exemple (80–120 mots).",
    checks: [
      "J'ai écrit entre 120 et 180 mots.",
      "J'ai résumé les deux documents avec mes propres mots, sans copier.",
      "J'ai donné clairement mon opinion avec au moins deux arguments.",
      "J'ai utilisé des connecteurs : d'une part, cependant, donc, ainsi…",
    ],
  },
};

const MODES: Array<{
  key: Mode;
  title: string;
  subtitle: string;
  time: string;
  accent: "blue" | "white" | "red" | "flag";
  icon: typeof Mail;
}> = [
  { key: "t1", title: "Tâche 1", subtitle: "Message · 60–120 mots", time: "≈ 10 min", accent: "blue", icon: Mail },
  { key: "t2", title: "Tâche 2", subtitle: "Article · 120–150 mots", time: "≈ 20 min", accent: "white", icon: Newspaper },
  { key: "t3", title: "Tâche 3", subtitle: "Point de vue · 120–180 mots", time: "≈ 30 min", accent: "red", icon: Scale },
  { key: "full", title: "Examen complet", subtitle: "Les 3 tâches", time: "60 min", accent: "flag", icon: Trophy },
];

const ACCENTS = ["é", "è", "ê", "ë", "à", "â", "ç", "ù", "û", "î", "ï", "ô", "œ", "É", "À", "Ç", "«", "»", "’"];

function countWords(text: string) {
  // TCF rule: a word is any group of characters between two spaces.
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

function verdict(task: WritingTaskKey, words: number) {
  const { min, max } = TASKS[task];
  if (words === 0) return { tone: "empty", label: "Pas encore commencé" };
  if (words < min) return { tone: "short", label: `Trop court · encore ${min - words} mot${min - words > 1 ? "s" : ""} minimum` };
  if (words > max) return { tone: "long", label: `Trop long · ${words - max} mot${words - max > 1 ? "s" : ""} de trop` };
  return { tone: "ok", label: "Dans la limite" };
}

function formatTime(seconds: number) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function pickOne<T>(items: T[], avoid?: T | null): T | null {
  const pool = items.length > 1 && avoid ? items.filter((item) => item !== avoid) : items;
  return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
}

export function WritingSimulator({
  adminSubjects = [],
  signedIn,
  onSignIn,
}: {
  /** Writing subjects published in the admin panel. */
  adminSubjects?: WritingSubject[];
  signedIn: boolean;
  onSignIn: () => void;
}) {
  const pools = useMemo(() => {
    const all = [...adminSubjects, ...WRITING_BANK];
    return {
      t1: all.filter((s) => s.task === "t1"),
      t2: all.filter((s) => s.task === "t2"),
      t3: all.filter((s) => s.task === "t3"),
    } as Record<WritingTaskKey, WritingSubject[]>;
  }, [adminSubjects]);

  const [stage, setStage] = useState<Stage>("home");
  const [mode, setMode] = useState<Mode>("t1");
  const [tasks, setTasks] = useState<WritingTaskKey[]>([]);
  const [active, setActive] = useState(0);
  const [subjects, setSubjects] = useState<Partial<Record<WritingTaskKey, WritingSubject>>>({});
  const [texts, setTexts] = useState<Partial<Record<WritingTaskKey, string>>>({});
  const [remaining, setRemaining] = useState(0);
  const [paused, setPaused] = useState(false);
  const [timeUp, setTimeUp] = useState(false);
  const [checks, setChecks] = useState<Record<string, boolean[]>>({});
  const [shownModels, setShownModels] = useState<Record<string, boolean>>({});
  const endAt = useRef(0);
  const editor = useRef<HTMLTextAreaElement>(null);

  const finish = useCallback(() => {
    setStage("review");
    setPaused(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  /* Timer */
  useEffect(() => {
    if (stage !== "writing" || paused) return;
    const id = window.setInterval(() => {
      const left = (endAt.current - Date.now()) / 1000;
      if (left <= 0) {
        setRemaining(0);
        setTimeUp(true);
        finish();
      } else setRemaining(left);
    }, 250);
    return () => window.clearInterval(id);
  }, [stage, paused, finish]);

  const begin = (next: Mode) => {
    const list: WritingTaskKey[] = next === "full" ? ["t1", "t2", "t3"] : [next];
    const drawn: Partial<Record<WritingTaskKey, WritingSubject>> = {};
    list.forEach((task) => {
      const subject = pickOne(pools[task]);
      if (subject) drawn[task] = subject;
    });
    const seconds = next === "full" ? 3600 : TASKS[next].minutes * 60;
    setMode(next);
    setTasks(list);
    setActive(0);
    setSubjects(drawn);
    setTexts({});
    setChecks({});
    setShownModels({});
    setTimeUp(false);
    setPaused(false);
    setRemaining(seconds);
    endAt.current = Date.now() + seconds * 1000;
    setStage("writing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const togglePause = () => {
    setPaused((p) => {
      if (p) endAt.current = Date.now() + remaining * 1000;
      return !p;
    });
  };

  const reshuffle = () => {
    const task = tasks[active];
    const subject = pickOne(pools[task], subjects[task] ?? null);
    if (subject) setSubjects((s) => ({ ...s, [task]: subject }));
  };

  const insert = (char: string) => {
    const task = tasks[active];
    const el = editor.current;
    const current = texts[task] ?? "";
    if (!el) {
      setTexts((t) => ({ ...t, [task]: current + char }));
      return;
    }
    const start = el.selectionStart ?? current.length;
    const end = el.selectionEnd ?? current.length;
    const next = current.slice(0, start) + char + current.slice(end);
    setTexts((t) => ({ ...t, [task]: next }));
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + char.length, start + char.length);
    });
  };

  const download = () => {
    const lines: string[] = ["Chez Harneet · Simulateur d'expression écrite TCF Canada", ""];
    tasks.forEach((task) => {
      const text = texts[task] ?? "";
      lines.push(`${TASKS[task].name} (${TASKS[task].min}–${TASKS[task].max} mots)`);
      lines.push(`Sujet : ${subjects[task]?.prompt ?? ""}`);
      lines.push(`Nombre de mots : ${countWords(text)}`, "", text, "", "--------------------", "");
    });
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tcf-expression-ecrite-${new Date().toISOString().slice(0, 10)}.txt`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const totalSeconds = mode === "full" ? 3600 : TASKS[mode].minutes * 60;
  const urgent = stage === "writing" && remaining <= 300;
  const task = tasks[active];
  const subject = task ? subjects[task] : undefined;
  const text = task ? texts[task] ?? "" : "";
  const words = countWords(text);
  const status = task ? verdict(task, words) : null;

  return (
    <section className="sim wsim" aria-live="polite">
      {stage === "home" && (
        <>
          <header className="sim-hero">
            <div>
              <span className="sim-kicker">
                <FileText size={14} /> Expression écrite · TCF Canada
              </span>
              <h1>
                Écrivez <em>comme le jour J.</em>
              </h1>
              <p>
                Un sujet au hasard, le vrai nombre de mots, un compteur en
                direct et le chronomètre. Sans correcteur automatique, comme à
                l&apos;examen. Writing exam simulator with real TCF word limits.
              </p>
            </div>
          </header>

          <div className="sim-modes">
            {MODES.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.key}
                  type="button"
                  className={`sim-mode sim-mode--${m.accent}`}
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
              ["1", "Lisez le sujet", "Un sujet tiré au hasard, avec la consigne et la limite de mots."],
              ["2", "Écrivez", "Le compteur passe au vert quand vous êtes dans la limite."],
              ["3", "Comparez", "Relisez votre texte, cochez la liste et lisez le modèle."],
            ].map(([n, title, body]) => (
              <div key={n} className="sim-how-step">
                <span>{n}</span>
                <div>
                  <strong>{title}</strong>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="wsim-note">
            Le jour de l&apos;examen, vous avez 60 minutes pour les 3 tâches. Un
            texte trop court ou trop long fait perdre des points. Les temps
            indiqués pour une seule tâche sont conseillés.
          </p>
        </>
      )}

      {stage === "writing" && task && (
        <div className="sim-stage">
          <div className="sim-topbar">
            <button type="button" className="sim-ghost" onClick={() => setStage("home")}>
              <ArrowLeft size={15} /> Quitter
            </button>
            {tasks.length > 1 && (
              <ol className="wsim-tabs" aria-label="Tâches">
                {tasks.map((key, index) => {
                  const v = verdict(key, countWords(texts[key] ?? ""));
                  return (
                    <li key={key}>
                      <button
                        type="button"
                        className={`${index === active ? "is-active" : ""} is-${v.tone}`}
                        onClick={() => setActive(index)}
                      >
                        Tâche {index + 1}
                        <small>{countWords(texts[key] ?? "")} mots</small>
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}
            <div className={`wsim-clock ${urgent ? "is-urgent" : ""}`}>
              <Clock3 size={16} />
              <strong>{formatTime(remaining)}</strong>
              <button type="button" className="sim-ghost" onClick={togglePause} aria-label={paused ? "Reprendre" : "Pause"}>
                {paused ? <Play size={15} /> : <Pause size={15} />}
              </button>
            </div>
          </div>
          <div className="wsim-progress" aria-hidden="true">
            <span style={{ width: `${Math.min(100, (1 - remaining / totalSeconds) * 100)}%` }} />
          </div>

          <div className="wsim-grid">
            <div className="sim-card wsim-subject">
              <span className="sim-task-name">{TASKS[task].name}</span>
              <h2>{subject?.title}</h2>
              <p className="wsim-prompt">{subject?.prompt}</p>
              {subject?.documents?.map((doc) => (
                <blockquote key={doc.label} className="wsim-doc">
                  <b>{doc.label}</b>
                  <p>{doc.text}</p>
                </blockquote>
              ))}
              <p className="wsim-limit">
                {TASKS[task].min} mots minimum · {TASKS[task].max} mots maximum
              </p>
              <p className="sim-tip">{TASKS[task].tip}</p>
              {!text && pools[task].length > 1 && (
                <button type="button" className="sim-secondary" onClick={reshuffle}>
                  <Shuffle size={15} /> Autre sujet
                </button>
              )}
            </div>

            <div className="sim-card wsim-editor">
              <div className="wsim-accents" role="toolbar" aria-label="Accents">
                {ACCENTS.map((char) => (
                  <button
                    key={char}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => insert(char)}
                    disabled={paused}
                  >
                    {char}
                  </button>
                ))}
              </div>
              <textarea
                ref={editor}
                value={text}
                disabled={paused}
                onChange={(e) => setTexts((t) => ({ ...t, [task]: e.target.value }))}
                placeholder={paused ? "Pause…" : "Écrivez votre texte ici…"}
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="off"
                autoComplete="off"
                aria-label="Votre texte"
              />
              <div className={`wsim-count is-${status?.tone}`}>
                <strong>{words}</strong> mot{words === 1 ? "" : "s"}
                <span>{status?.label}</span>
              </div>
              <div className="sim-actions sim-actions--end">
                {active < tasks.length - 1 ? (
                  <button type="button" className="sim-primary" onClick={() => setActive(active + 1)}>
                    Tâche suivante <ArrowRight size={15} />
                  </button>
                ) : (
                  <button type="button" className="sim-primary" onClick={finish}>
                    <CheckCircle2 size={15} /> J&apos;ai terminé
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {stage === "review" && (
        <div className="sim-stage">
          <div className="sim-topbar">
            <button type="button" className="sim-ghost" onClick={() => setStage("home")}>
              <ArrowLeft size={15} /> Accueil
            </button>
            <button type="button" className="sim-secondary" onClick={download}>
              <Download size={15} /> Télécharger mes textes
            </button>
          </div>
          {timeUp && <p className="wsim-note is-alert">Temps écoulé ! Voici vos textes.</p>}

          {tasks.map((key) => {
            const own = texts[key] ?? "";
            const v = verdict(key, countWords(own));
            const sub = subjects[key];
            const id = `${key}-${sub?.id}`;
            return (
              <article key={key} className="wsim-review">
                <div className="sim-card">
                  <span className="sim-task-name">{TASKS[key].name}</span>
                  <h2>{sub?.title}</h2>
                  <p className="sim-muted">{sub?.prompt}</p>
                  <div className={`wsim-count is-${v.tone}`}>
                    <strong>{countWords(own)}</strong> mots
                    <span>{v.label}</span>
                  </div>
                  <div className="wsim-own">{own || <em>Aucun texte écrit.</em>}</div>
                  <h3>Auto-évaluation</h3>
                  <ul className="sim-checks">
                    {TASKS[key].checks.map((label, index) => (
                      <li key={label}>
                        <label>
                          <input
                            type="checkbox"
                            checked={Boolean(checks[key]?.[index])}
                            onChange={(e) =>
                              setChecks((c) => {
                                const list = [...(c[key] ?? [])];
                                list[index] = e.target.checked;
                                return { ...c, [key]: list };
                              })
                            }
                          />
                          <span>{label}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="sim-card sim-model">
                  <div className="sim-model-head">
                    <h3>Modèle de réponse</h3>
                    {signedIn && sub?.model && !shownModels[id] && (
                      <button type="button" className="sim-secondary" onClick={() => setShownModels((m) => ({ ...m, [id]: true }))}>
                        <Eye size={15} /> Voir le modèle
                      </button>
                    )}
                  </div>
                  {!sub?.model ? (
                    <p className="sim-muted">Pas de modèle pour ce sujet.</p>
                  ) : !signedIn ? (
                    <div className="sim-locked">
                      <LockKeyhole size={18} />
                      <p>Connectez-vous pour voir le modèle de réponse.</p>
                      <button type="button" className="sim-primary" onClick={onSignIn}>
                        Se connecter
                      </button>
                    </div>
                  ) : shownModels[id] ? (
                    <>
                      <div className="sim-model-text">{sub.model}</div>
                      <p className="sim-muted">{countWords(sub.model)} mots</p>
                    </>
                  ) : (
                    <p className="sim-muted">Relisez d&apos;abord votre texte, puis comparez.</p>
                  )}
                </div>
              </article>
            );
          })}

          <div className="sim-actions sim-actions--end">
            <button type="button" className="sim-primary" onClick={() => begin(mode)}>
              <Shuffle size={15} /> Nouveau sujet
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
