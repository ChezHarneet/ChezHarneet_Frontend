"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, BookOpenCheck, CheckCircle2, Clock3, LockKeyhole, XCircle } from "lucide-react";

export type ReadingQuestion = {
  text: string;
  textEn: string;
  question: string;
  questionEn: string;
  options: string[];
  optionsEn: string[];
  answer: number;
  why: string;
  whyNot: string;
  vocab: string[][];
};

type Mode = "practice" | "exam";
type Tab = "" | "translation" | "vocabulary" | "why";
type Answers = Record<number, number>;
type Saved = { practice: Answers; exam: Answers; end: number; finished: boolean };

/* To add a test: create components/reading-test-4.ts and add one line here. */
const TESTS: Array<{ id: string; number: number; load: () => Promise<{ default: ReadingQuestion[] }> }> = [
  { id: "ce-1", number: 1, load: () => import("./reading-test-1") },
  { id: "ce-2", number: 2, load: () => import("./reading-test-2") },
  { id: "ce-3", number: 3, load: () => import("./reading-test-3") },
];

const FREE_QUESTIONS = 5;
const EXAM_MINUTES = 60;
const LETTERS = "ABCD";

function levelOf(index: number): [string, number] {
  if (index < 4) return ["A1", 3];
  if (index < 10) return ["A2", 9];
  if (index < 19) return ["B1", 15];
  if (index < 29) return ["B2", 21];
  if (index < 35) return ["C1", 26];
  return ["C2", 33];
}

function clbOf(points: number) {
  if (points >= 549) return "10+";
  if (points >= 524) return "9";
  if (points >= 499) return "8";
  if (points >= 453) return "7";
  if (points >= 406) return "6";
  if (points >= 375) return "5";
  if (points >= 342) return "4";
  return "< 4";
}

const TEXT = {
  en: {
    title: "Reading practice",
    intro: "Read short French texts, answer, and see exactly why each answer is correct.",
    questions: "39 questions, from A1 to C2",
    practice: "Practice",
    practiceNote: "See the answer and the reason right away.",
    exam: "Exam mode",
    examNote: "60 minutes. Answers at the end.",
    resume: "Continue",
    all: "All reading tests",
    question: "Question",
    points: "points",
    answered: "answered",
    correct: "correct",
    translation: "Translation",
    vocabulary: "Vocabulary",
    why: "Why this answer",
    textEnglish: "The text in English",
    correctAnswer: "The correct answer is",
    proof: "The line that proves it",
    whyCorrect: "Why it is correct",
    whyWrong: "Why the others are wrong",
    yours: "Your answer",
    previous: "Previous",
    next: "Next question",
    finish: "Finish test",
    finishSure: "Press again to finish",
    again: "Start again",
    againSure: "Press again to clear",
    result: "Your result",
    estimate: "Estimated reading level",
    estimateNote: "This is only an estimate. The real TCF calculates its score in its own way.",
    review: "Press any number to review its answer.",
    locked: "Sign in to see all 39 questions.",
    lockedNote: "The first 5 questions are free. Create a free account or sign in to continue.",
    signIn: "Sign in",
    loading: "Loading the test…",
    failed: "The test could not load. Check your connection and refresh the page.",
  },
  fr: {
    title: "Compréhension écrite",
    intro: "Lisez de courts textes, répondez et voyez exactement pourquoi chaque réponse est correcte.",
    questions: "39 questions, de A1 à C2",
    practice: "Entraînement",
    practiceNote: "La réponse et l'explication s'affichent tout de suite.",
    exam: "Mode examen",
    examNote: "60 minutes. Les réponses à la fin.",
    resume: "Continuer",
    all: "Tous les tests",
    question: "Question",
    points: "points",
    answered: "répondues",
    correct: "correctes",
    translation: "Traduction",
    vocabulary: "Vocabulaire",
    why: "Pourquoi cette réponse",
    textEnglish: "Le texte en anglais",
    correctAnswer: "La bonne réponse est",
    proof: "La phrase qui le prouve",
    whyCorrect: "Pourquoi c'est correct",
    whyWrong: "Pourquoi les autres sont fausses",
    yours: "Votre réponse",
    previous: "Précédente",
    next: "Question suivante",
    finish: "Terminer le test",
    finishSure: "Appuyez encore pour terminer",
    again: "Recommencer",
    againSure: "Appuyez encore pour effacer",
    result: "Votre résultat",
    estimate: "Niveau estimé en lecture",
    estimateNote: "C'est seulement une estimation. Le vrai TCF calcule son score à sa manière.",
    review: "Appuyez sur un numéro pour revoir la réponse.",
    locked: "Connectez-vous pour voir les 39 questions.",
    lockedNote: "Les 5 premières questions sont gratuites. Créez un compte gratuit ou connectez-vous pour continuer.",
    signIn: "Se connecter",
    loading: "Chargement du test…",
    failed: "Le test n'a pas pu se charger. Vérifiez votre connexion et actualisez la page.",
  },
};

/** Turns "[[proof]]" into a highlighted line, or into plain text. */
function marked(text: string, show: boolean): ReactNode {
  const [before, rest] = text.split("[[");
  const [proof, after] = (rest ?? "").split("]]");
  return (
    <>
      {before}
      {show ? <mark>{proof}</mark> : proof}
      {after}
    </>
  );
}
const proofOf = (text: string) => text.split("[[")[1]?.split("]]")[0] ?? "";

const emptySave = (): Saved => ({ practice: {}, exam: {}, end: 0, finished: false });

function readSave(id: string): Saved {
  try {
    return { ...emptySave(), ...JSON.parse(window.localStorage.getItem(`chez-reading-${id}`) ?? "{}") };
  } catch {
    return emptySave();
  }
}

export default function ReadingSection({
  language,
  signedIn,
  onSignIn,
}: {
  language: "fr" | "en";
  signedIn: boolean;
  onSignIn: () => void;
}) {
  const t = TEXT[language];
  const [testId, setTestId] = useState("");
  const [mode, setMode] = useState<Mode>("practice");
  const [questions, setQuestions] = useState<ReadingQuestion[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [saved, setSaved] = useState<Saved>(emptySave);
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState<Tab>("");
  const [sure, setSure] = useState(false);
  const [now, setNow] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const numbers = useRef<HTMLDivElement>(null);

  const running = mode === "exam" && !saved.finished && Boolean(testId);

  const update = (next: Saved) => {
    setSaved(next);
    try {
      window.localStorage.setItem(`chez-reading-${testId}`, JSON.stringify(next));
    } catch {
      /* storage not available */
    }
  };

  const open = (id: string, nextMode: Mode) => {
    const test = TESTS.find((item) => item.id === id);
    if (!test) return;
    let save = readSave(id);
    if (nextMode === "exam" && (!save.end || (!save.finished && save.end < Date.now())))
      save = { ...save, exam: {}, finished: false, end: Date.now() + EXAM_MINUTES * 60_000 };
    setTestId(id);
    setMode(nextMode);
    setSaved(save);
    setNow(Date.now());
    const answers = save[nextMode];
    let first = 0;
    while (first < 38 && answers[first] !== undefined) first += 1;
    setIndex(save.finished && nextMode === "exam" ? 0 : first);
    setTab(save.finished && nextMode === "exam" ? "why" : "");
    setSure(false);
    try {
      window.localStorage.setItem(`chez-reading-${id}`, JSON.stringify(save));
    } catch {
      /* storage not available */
    }
    setFailed(false);
    setQuestions(null);
    test
      .load()
      .then((module) => setQuestions(module.default))
      .catch(() => setFailed(true));
    window.scrollTo({ top: 0 });
  };

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const timeUp = running && now > 0 && saved.end <= now;
  useEffect(() => {
    if (!timeUp) return;
    const next = { ...saved, finished: true };
    setSaved(next);
    setTab("why");
    try {
      window.localStorage.setItem(`chez-reading-${testId}`, JSON.stringify(next));
    } catch {
      /* storage not available */
    }
  }, [timeUp, saved, testId]);

  // Keep the current number visible in the scrolling row on phones.
  useEffect(() => {
    const row = numbers.current;
    const current = row?.children[index] as HTMLElement | undefined;
    if (row && current) row.scrollLeft = current.offsetLeft - row.offsetLeft - row.clientWidth / 2 + 22;
  }, [index, questions]);

  if (!testId) {
    return (
      <div className="rd">
        <div className="page-intro">
          <h1>{t.title}</h1>
          <p className="subhead">{t.intro}</p>
        </div>
        <div className="rd-tests">
          {TESTS.map((test) => (
            <article className="rd-test" key={test.id}>
              <span className="rd-test-icon">
                <BookOpenCheck size={24} />
              </span>
              <div>
                <h2>Test {test.number}</h2>
                <p>{t.questions}</p>
              </div>
              <div className="rd-start">
                <button type="button" className="primary-btn" onClick={() => open(test.id, "practice")}>
                  {t.practice} <ArrowRight size={16} />
                </button>
                <small>{t.practiceNote}</small>
              </div>
              <div className="rd-start">
                <button
                  type="button"
                  className="outline-btn"
                  onClick={() => (signedIn ? open(test.id, "exam") : onSignIn())}
                >
                  {signedIn ? <Clock3 size={16} /> : <LockKeyhole size={16} />} {t.exam}
                </button>
                <small>{t.examNote}</small>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  const back = (
    <button type="button" className="back-link" onClick={() => setTestId("")}>
      <ArrowLeft size={16} /> {t.all}
    </button>
  );

  if (!questions)
    return (
      <div className="rd">
        {back}
        <p className="rd-status" role="status">
          {failed ? t.failed : t.loading}
        </p>
      </div>
    );

  const answers = saved[mode];
  const isShown = (i: number) => (mode === "practice" ? answers[i] !== undefined : saved.finished);
  const q = questions[index];
  const shown = isShown(index);
  const locked = !signedIn && index >= FREE_QUESTIONS;
  const [level, points] = levelOf(index);
  const count = Object.keys(answers).length;
  const right = questions.filter((item, i) => answers[i] === item.answer).length;
  const score = questions.reduce((sum, item, i) => sum + (answers[i] === item.answer ? levelOf(i)[1] : 0), 0);
  const complete = mode === "practice" ? count === questions.length : saved.finished;
  const left = Math.max(0, Math.ceil((saved.end - now) / 1000));

  const go = (i: number) => {
    setIndex(i);
    setTab(isShown(i) ? "why" : "");
    setSure(false);
    if ((top.current?.getBoundingClientRect().top ?? 0) < 0) top.current?.scrollIntoView();
  };
  const choose = (option: number) => {
    if (shown) return;
    update({ ...saved, [mode]: { ...answers, [index]: option } });
    if (mode === "practice") setTab("why");
  };
  const endOrClear = () => {
    if (!sure) return setSure(true);
    setSure(false);
    setIndex(0);
    if (running) {
      update({ ...saved, finished: true });
      setTab("why");
    } else {
      setTab("");
      update(
        mode === "practice"
          ? { ...saved, practice: {} }
          : { ...saved, exam: {}, finished: false, end: Date.now() + EXAM_MINUTES * 60_000 },
      );
      setNow(Date.now());
    }
  };

  const tabs: Array<[Tab, string]> = [
    ["translation", t.translation],
    ["vocabulary", t.vocabulary],
    ["why", t.why],
  ];

  return (
    <div className="rd" ref={top}>
      {back}
      <div className="rd-head">
        <div>
          <h1>
            {TEXT.fr.title}, Test {TESTS.find((item) => item.id === testId)?.number}
          </h1>
          <p>
            {mode === "exam" ? t.exam : t.practice} · {count} / {questions.length} {t.answered}
            {!running && ` · ${right} ${t.correct}`}
          </p>
        </div>
        {running && (
          <strong className={`rd-clock${left < 300 ? " is-urgent" : ""}`}>
            <Clock3 size={18} /> {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
          </strong>
        )}
        {(running || count > 0 || saved.finished) && (
          <button type="button" className="outline-btn" onClick={endOrClear}>
            {running ? (sure ? t.finishSure : t.finish) : sure ? t.againSure : t.again}
          </button>
        )}
      </div>

      <div className="rd-numbers" ref={numbers}>
        {questions.map((item, i) => (
          <button
            type="button"
            key={item.question + i}
            aria-label={`${t.question} ${i + 1}`}
            aria-current={i === index}
            className={
              isShown(i) ? (answers[i] === item.answer ? "is-ok" : "is-no") : answers[i] !== undefined ? "is-picked" : ""
            }
            onClick={() => go(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {complete && (
        <section className="rd-result">
          <h2>{t.result}</h2>
          <strong>
            {right} / {questions.length}
          </strong>
          <p>
            {score} / 699 {t.points}. {t.estimate} : CLB {clbOf(score)}. {t.estimateNote}
          </p>
          <p>{t.review}</p>
        </section>
      )}

      {locked ? (
        <section className="rd-locked">
          <LockKeyhole size={26} />
          <h2>{t.locked}</h2>
          <p>{t.lockedNote}</p>
          <button type="button" className="primary-btn" onClick={onSignIn}>
            {t.signIn} <ArrowRight size={16} />
          </button>
        </section>
      ) : (
        <>
          <div className="rd-columns">
            <div className="rd-text" lang="fr">
              {marked(q.text, shown || (!running && tab === "why"))}
            </div>
            <div>
              <p className="rd-level">
                {t.question} {index + 1} · {level} · {points} {t.points}
              </p>
              <h2 className="rd-question" lang="fr">
                {q.question}
              </h2>
              <div className="rd-options">
                {q.options.map((option, i) => {
                  const good = shown && i === q.answer;
                  const bad = shown && i === answers[index] && !good;
                  return (
                    <button
                      type="button"
                      key={option}
                      disabled={shown}
                      aria-pressed={answers[index] === i}
                      className={good ? "is-ok" : bad ? "is-no" : answers[index] === i ? "is-picked" : ""}
                      onClick={() => choose(i)}
                    >
                      <b>{LETTERS[i]}</b>
                      <span lang="fr">{option}</span>
                      {good && <CheckCircle2 size={20} aria-label={t.correct} />}
                      {bad && <XCircle size={20} aria-label={t.yours} />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {!running && (
            <section className="rd-help">
              <div className="rd-tabs">
                {tabs.map(([key, label]) => (
                  <button
                    type="button"
                    key={key}
                    aria-pressed={tab === key}
                    onClick={() => setTab(tab === key ? "" : key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {tab === "translation" && (
                <div className="rd-panel" lang="en">
                  <h3>{t.textEnglish}</h3>
                  <p className="rd-full">{marked(q.textEn, shown)}</p>
                  <h3>{q.questionEn}</h3>
                  <ol>
                    {q.optionsEn.map((option) => (
                      <li key={option}>{option}</li>
                    ))}
                  </ol>
                </div>
              )}
              {tab === "vocabulary" && (
                <div className="rd-panel">
                  <table>
                    <thead>
                      <tr>
                        <th>Français</th>
                        <th>English</th>
                      </tr>
                    </thead>
                    <tbody>
                      {q.vocab.map(([french, english]) => (
                        <tr key={french}>
                          <td lang="fr">{french}</td>
                          <td lang="en">{english}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {tab === "why" && (
                <div className="rd-panel" aria-live="polite">
                  <h3>
                    {t.correctAnswer} {LETTERS[q.answer]}
                  </h3>
                  <p>
                    <span lang="fr">{q.options[q.answer]}</span>
                    <small>{q.optionsEn[q.answer]}</small>
                  </p>
                  <h3>{t.proof}</h3>
                  <p>
                    <mark lang="fr">{proofOf(q.text)}</mark>
                    <small>{proofOf(q.textEn)}</small>
                  </p>
                  <h3>{t.whyCorrect}</h3>
                  <p lang="en">{q.why}</p>
                  <h3>{t.whyWrong}</h3>
                  <p lang="en">{q.whyNot}</p>
                </div>
              )}
            </section>
          )}
        </>
      )}

      <div className="rd-nav">
        <button type="button" className="outline-btn" disabled={index === 0} onClick={() => go(index - 1)}>
          <ArrowLeft size={16} /> {t.previous}
        </button>
        <button
          type="button"
          className="primary-btn"
          disabled={index === questions.length - 1}
          onClick={() => go(index + 1)}
        >
          {t.next} <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
