import { BookOpen, Lightbulb } from "lucide-react";
import ListenButton from "./listen-button";

type UiLanguage = "fr" | "en";

/** Notes written as "a — b — c" rows use this exact separator. */
const ROW_SEPARATOR = " — ";

export type SeparatedGrammarRow = {
  structure: string;
  example: string;
  purpose: string;
};

function contentLines(text: string) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

/** Reads "French — English" rows. Returns null when the text is not in that format. */
export function parseSeparatedVocabulary(text: string) {
  const lines = contentLines(text);
  const rows = lines.filter((line) => line.includes(ROW_SEPARATOR));
  if (!rows.length || rows.length < lines.length / 2) return null;
  return rows
    .filter((line) => !/^French vocabulary — English meaning$/i.test(line))
    .map((line) => {
      const [term, ...meaning] = line.split(ROW_SEPARATOR);
      return { term: term.trim(), meaning: meaning.join(ROW_SEPARATOR).trim() };
    });
}

/** Reads "Structure — Example — Purpose" rows. Returns null for any other format. */
export function parseSeparatedGrammar(
  text: string,
): SeparatedGrammarRow[] | null {
  const lines = contentLines(text);
  const header = lines.findIndex((line) =>
    /^Structure — Example — Purpose$/i.test(line),
  );
  if (header < 0) return null;
  return lines.slice(header + 1).flatMap((line) => {
    const [structure, example, ...purpose] = line.split(ROW_SEPARATOR);
    return structure && example
      ? [
          {
            structure: structure.trim(),
            example: example.trim(),
            purpose: purpose.join(ROW_SEPARATOR).trim(),
          },
        ]
      : [];
  });
}

export type TaskOneContent =
  | { kind: "answers"; items: Array<{ question: string; answer: string }> }
  | {
      kind: "presentation";
      note: string;
      sections: Array<{ heading: string; paragraphs: string[] }>;
    };

/**
 * A theme is stored as "1. Question" followed by its answer. The
 * self-presentation has no numbered questions, only short section headings.
 */
export function parseTaskOneContent(
  modelAnswer: string | null,
): TaskOneContent {
  const lines = contentLines(modelAnswer ?? "");
  if (lines.some((line) => /^\d{1,2}[.)]\s/.test(line))) {
    const items: Array<{ question: string; answer: string }> = [];
    for (const line of lines) {
      const numbered = line.match(/^\d{1,2}[.)]\s+(.*)$/);
      if (numbered) items.push({ question: numbered[1], answer: "" });
      else if (items.length) {
        const current = items[items.length - 1];
        current.answer = `${current.answer} ${line}`.trim();
      }
    }
    return { kind: "answers", items };
  }

  let note = "";
  const sections: Array<{ heading: string; paragraphs: string[] }> = [];
  for (const line of lines) {
    if (/^\(F\)\s*=/.test(line)) note = line;
    else if (line.length < 40 && !/[.!?;:,]/.test(line))
      sections.push({ heading: line, paragraphs: [] });
    else {
      if (!sections.length) sections.push({ heading: "", paragraphs: [] });
      sections[sections.length - 1].paragraphs.push(line);
    }
  }
  return { kind: "presentation", note, sections };
}

type TipBlock =
  | { kind: "text"; text: string }
  | { kind: "tip"; text: string }
  | { kind: "rows"; rows: string[][] };

export function parseExamTips(text: string | null) {
  const sections: Array<{ title: string; blocks: TipBlock[] }> = [];
  for (const line of contentLines(text ?? "")) {
    const heading = line.match(/^\d{1,2}[.)]\s+(.*)$/);
    if (heading) {
      sections.push({ title: heading[1], blocks: [] });
      continue;
    }
    if (!sections.length) sections.push({ title: "", blocks: [] });
    const { blocks } = sections[sections.length - 1];
    const previous = blocks[blocks.length - 1];
    if (line.includes(ROW_SEPARATOR)) {
      const row = line.split(ROW_SEPARATOR).map((cell) => cell.trim());
      if (previous?.kind === "rows") previous.rows.push(row);
      else blocks.push({ kind: "rows", rows: [row] });
    } else if (/^Tip:\s*/i.test(line)) {
      blocks.push({ kind: "tip", text: line.replace(/^Tip:\s*/i, "") });
    } else {
      blocks.push({ kind: "text", text: line });
    }
  }
  return sections;
}

/** These components hold French lesson text, so the UI translator must not edit it. */
export function TaskOneAnswers({
  content,
  language,
}: {
  content: TaskOneContent;
  language: UiLanguage;
}) {
  if (content.kind === "answers") {
    return (
      <ol className="task1-answers">
        {content.items.map((item, index) => (
          <li className="task1-answer task1-chat" key={item.question}>
            {/* Examiner's question: left bubble */}
            <div className="chat-row chat-examiner">
              <span className="chat-avatar" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="chat-bubble">
                <small className="chat-who">Examinateur</small>
                <h4 lang="fr">{item.question}</h4>
              </div>
            </div>
            {/* Model answer: right bubble */}
            {item.answer && (
              <div className="chat-row chat-you">
                <div className="chat-bubble">
                  <small className="chat-who">Vous</small>
                  <p lang="fr">{item.answer}</p>
                  <ListenButton
                    text={item.answer}
                    subject={item.question}
                    language={language}
                  />
                </div>
                <span className="chat-avatar chat-avatar-you" aria-hidden="true">
                  V
                </span>
              </div>
            )}
          </li>
        ))}
      </ol>
    );
  }
  return (
    <>
      {content.note && <p className="task1-note">{content.note}</p>}
      <div className="task1-presentation">
        {content.sections.map((section, index) => (
          <section key={`${section.heading}-${index}`}>
            {section.heading && <h4 lang="fr">{section.heading}</h4>}
            {section.paragraphs.map((paragraph) => (
              <p lang="fr" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <ListenButton
              // "Autres domaines" lists alternatives; it is not part of the speech.
              text={section.paragraphs
                .filter((paragraph) => !/^Autres domaines/i.test(paragraph))
                .join(" ")}
              subject={section.heading || "Je me présente"}
              language={language}
            />
          </section>
        ))}
      </div>
    </>
  );
}

export function TaskOneExamTips({
  text,
  language,
}: {
  text: string | null;
  language: UiLanguage;
}) {
  const sections = parseExamTips(text);
  if (!sections.length) {
    return (
      <p className="topic-vocab-empty">
        {language === "fr"
          ? "Les conseils pour l'examen n'ont pas encore été ajoutés."
          : "Exam tips have not been added yet."}
      </p>
    );
  }
  return (
    <div className="task1-tips">
      {sections.map((section, index) => (
        <section key={`${section.title}-${index}`}>
          {section.title && (
            <h4>
              <BookOpen size={16} aria-hidden="true" /> {section.title}
            </h4>
          )}
          {section.blocks.map((block, blockIndex) =>
            block.kind === "rows" ? (
              <dl key={blockIndex}>
                {block.rows.map((row) => (
                  <div key={row.join("|")}>
                    <dt>{row[0]}</dt>
                    <dd>
                      {row[1]}
                      {row[2] && <small>{row[2]}</small>}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : block.kind === "tip" ? (
              <p className="task1-tip" key={blockIndex}>
                <Lightbulb size={16} aria-hidden="true" />
                <span>{block.text}</span>
              </p>
            ) : (
              <p key={blockIndex}>{block.text}</p>
            ),
          )}
        </section>
      ))}
    </div>
  );
}
