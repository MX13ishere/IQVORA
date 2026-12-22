
import { useMemo, useState } from "react";
import type { ChapterContent, StudyNote, StudyQuestion } from "../data/types";

interface ChapterReaderProps {
  chapter: ChapterContent;
  onComplete?: (chapterId: string) => void;
}

export default function ChapterReader({
  chapter,
  onComplete,
}: ChapterReaderProps) {
  const [activeTab, setActiveTab] = useState<"notes" | "questions">("notes");
  const [expandedNotes, setExpandedNotes] = useState<string[]>([]);
  const [revealedAnswers, setRevealedAnswers] = useState<string[]>([]);

  const completedNotes = useMemo(
    () => expandedNotes.length,
    [expandedNotes]
  );

  const toggleNote = (id: string) => {
    setExpandedNotes((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const toggleAnswer = (id: string) => {
    setRevealedAnswers((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const renderNote = (note: StudyNote) => {
    const expanded = expandedNotes.includes(note.id);

    return (
      <article className="iq-reader-note" key={note.id}>
        <button
          className="iq-reader-note-heading"
          type="button"
          onClick={() => toggleNote(note.id)}
          aria-expanded={expanded}
        >
          <span className="iq-reader-note-number">✦</span>
          <span className="iq-reader-note-title">{note.title}</span>
          <span className="iq-reader-note-toggle">
            {expanded ? "−" : "+"}
          </span>
        </button>

        {expanded && (
          <div className="iq-reader-note-content">
            <p>{note.content}</p>

            {note.keyPoints.length > 0 && (
              <div className="iq-reader-keypoints">
                <strong>Key points</strong>
                <ul>
                  {note.keyPoints.map((point, index) => (
                    <li key={`${note.id}-${index}`}>{point}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </article>
    );
  };

  const renderQuestion = (question: StudyQuestion, index: number) => {
    const revealed = revealedAnswers.includes(question.id);

    return (
      <article className="iq-reader-question" key={question.id}>
        <div className="iq-reader-question-meta">
          <span>QUESTION {index + 1}</span>
          <span>{question.marks} MARK{question.marks === 1 ? "" : "S"}</span>
          <span>{question.type}</span>
        </div>

        <h4>{question.question}</h4>

        <button
          className="iq-reader-answer-button"
          type="button"
          onClick={() => toggleAnswer(question.id)}
          aria-expanded={revealed}
        >
          {revealed ? "Hide answer ↑" : "Reveal answer ↓"}
        </button>

        {revealed && (
          <div className="iq-reader-answer">
            <strong>Answer</strong>
            <p>{question.answer}</p>
            {question.explanation && (
              <>
                <strong>Explanation</strong>
                <p>{question.explanation}</p>
              </>
            )}
          </div>
        )}
      </article>
    );
  };

  return (
    <section className="iq-chapter-reader">
      <header className="iq-reader-header">
        <div className="iq-reader-breadcrumb">
          <span>STUDY ROOM</span>
          <span> / </span>
          <span>CHAPTER</span>
        </div>

        <h2>{chapter.title}</h2>
        <p>{chapter.introduction}</p>

        <div className="iq-reader-summary">
          <span>📖 {chapter.notes.length} study notes</span>
          <span>✍️ {chapter.questions.length} practice questions</span>
        </div>
      </header>

      <nav className="iq-reader-tabs" aria-label="Chapter content">
        <button
          type="button"
          className={activeTab === "notes" ? "active" : ""}
          onClick={() => setActiveTab("notes")}
        >
          Study Notes
          <span>{chapter.notes.length}</span>
        </button>

        <button
          type="button"
          className={activeTab === "questions" ? "active" : ""}
          onClick={() => setActiveTab("questions")}
        >
          Practice Questions
          <span>{chapter.questions.length}</span>
        </button>
      </nav>

      {activeTab === "notes" ? (
        <div className="iq-reader-section">
          <div className="iq-reader-section-heading">
            <div>
              <h3>Chapter Notes</h3>
              <p>Expand each section to study its concepts.</p>
            </div>
            <span className="iq-reader-counter">
              {completedNotes}/{chapter.notes.length} opened
            </span>
          </div>

          {chapter.notes.length > 0 ? (
            <div className="iq-reader-notes-list">
              {chapter.notes.map(renderNote)}
            </div>
          ) : (
            <div className="iq-reader-empty">
              No study notes have been added to this chapter yet.
            </div>
          )}
        </div>
      ) : (
        <div className="iq-reader-section">
          <div className="iq-reader-section-heading">
            <div>
              <h3>Test Your Knowledge</h3>
              <p>Try answering before revealing the solution.</p>
            </div>
          </div>

          {chapter.questions.length > 0 ? (
            <div className="iq-reader-questions-list">
              {chapter.questions.map(renderQuestion)}
            </div>
          ) : (
            <div className="iq-reader-empty">
              No practice questions have been added yet.
            </div>
          )}
        </div>
      )}

      <footer className="iq-reader-footer">
        <div>
          <strong>Finished studying this chapter?</strong>
          <p>Mark it complete when you're ready.</p>
        </div>

        <button
          type="button"
          onClick={() => onComplete?.(chapter.id)}
          disabled={!onComplete}
          title={!onComplete ? "Chapter completion will be enabled when connected to progress tracking." : "Mark chapter as complete"}
        >
          Mark as completed ✓
        </button>
      </footer>

      <style>{`
        .iq-chapter-reader {
          width: 100%;
          min-width: 0;
          color: var(--iq-text, inherit);
        }

        .iq-reader-header {
          padding: 24px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.09));
          border-radius: 18px;
          background: var(--iq-panel, rgba(255,255,255,.035));
        }

        .iq-reader-breadcrumb {
          margin-bottom: 12px;
          color: var(--iq-muted, #9299aa);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .iq-reader-header h2 {
          margin: 0 0 10px;
          font-size: clamp(21px, 3vw, 28px);
          font-weight: 900;
          line-height: 1.25;
        }

        .iq-reader-header > p {
          margin: 0;
          color: var(--iq-muted, #9299aa);
          font-size: 13px;
          line-height: 1.8;
        }

        .iq-reader-summary {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 18px;
        }

        .iq-reader-summary span {
          padding: 8px 11px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.08));
          border-radius: 9px;
          color: var(--iq-muted, #9299aa);
          font-size: 11px;
        }

        .iq-reader-tabs {
          display: flex;
          gap: 8px;
          margin: 18px 0;
          padding: 5px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.08));
          border-radius: 12px;
          background: var(--iq-panel, rgba(255,255,255,.025));
        }

        .iq-reader-tabs button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          flex: 1;
          min-width: 0;
          padding: 12px;
          border: 1px solid transparent;
          border-radius: 9px;
          background: transparent;
          color: var(--iq-muted, #9299aa);
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: background .2s, color .2s;
        }

        .iq-reader-tabs button.active {
          border-color: var(--iq-border, rgba(255,255,255,.1));
          background: rgba(105,135,255,.12);
          color: #91aaff;
        }

        .iq-reader-tabs button span {
          padding: 3px 7px;
          border-radius: 20px;
          background: rgba(127,127,127,.12);
          font-size: 10px;
        }

        .iq-reader-section {
          padding: 22px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.08));
          border-radius: 16px;
          background: var(--iq-panel, rgba(255,255,255,.025));
        }

        .iq-reader-section-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 18px;
        }

        .iq-reader-section-heading h3 {
          margin: 0 0 5px;
          font-size: 16px;
          font-weight: 800;
        }

        .iq-reader-section-heading p {
          margin: 0;
          color: var(--iq-muted, #9299aa);
          font-size: 11px;
        }

        .iq-reader-counter {
          flex-shrink: 0;
          color: var(--iq-muted, #9299aa);
          font-size: 10px;
        }

        .iq-reader-notes-list,
        .iq-reader-questions-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .iq-reader-note,
        .iq-reader-question {
          overflow: hidden;
          border: 1px solid var(--iq-border, rgba(255,255,255,.08));
          border-radius: 12px;
          background: rgba(127,127,127,.025);
        }

        .iq-reader-note-heading {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 15px;
          border: 0;
          background: transparent;
          color: var(--iq-text, inherit);
          text-align: left;
          cursor: pointer;
        }

        .iq-reader-note-number {
          display: grid;
          place-items: center;
          width: 30px;
          height: 30px;
          flex-shrink: 0;
          border-radius: 9px;
          background: rgba(105,135,255,.12);
          color: #91aaff;
        }

        .iq-reader-note-title {
          flex: 1;
          font-size: 13px;
          font-weight: 700;
        }

        .iq-reader-note-toggle {
          color: #91aaff;
          font-size: 20px;
        }

        .iq-reader-note-content {
          padding: 0 17px 17px 57px;
        }

        .iq-reader-note-content > p,
        .iq-reader-answer p {
          margin: 0 0 12px;
          color: var(--iq-muted, #b0b5c2);
          font-size: 12px;
          line-height: 1.9;
          white-space: pre-wrap;
        }

        .iq-reader-keypoints {
          padding: 13px;
          border-radius: 10px;
          background: rgba(105,135,255,.06);
        }

        .iq-reader-keypoints strong,
        .iq-reader-answer strong {
          color: var(--iq-text, inherit);
          font-size: 11px;
        }

        .iq-reader-keypoints ul {
          display: flex;
          flex-direction: column;
          gap: 7px;
          margin: 10px 0 0;
          padding-left: 17px;
          color: var(--iq-muted, #b0b5c2);
          font-size: 11px;
          line-height: 1.7;
        }

        .iq-reader-question {
          padding: 17px;
        }

        .iq-reader-question-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 12px;
        }

        .iq-reader-question-meta span {
          padding: 5px 8px;
          border-radius: 6px;
          background: rgba(105,135,255,.09);
          color: #91aaff;
          font-size: 9px;
          font-weight: 800;
        }

        .iq-reader-question h4 {
          margin: 0 0 15px;
          font-size: 13px;
          line-height: 1.7;
          font-weight: 700;
        }

        .iq-reader-answer-button {
          padding: 8px 11px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.1));
          border-radius: 8px;
          background: rgba(127,127,127,.05);
          color: var(--iq-text, inherit);
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .iq-reader-answer {
          margin-top: 14px;
          padding: 14px;
          border-left: 3px solid #6e91ff;
          border-radius: 0 9px 9px 0;
          background: rgba(105,135,255,.07);
        }

        .iq-reader-answer p {
          margin-top: 7px;
        }

        .iq-reader-empty {
          padding: 25px 15px;
          border: 1px dashed var(--iq-border, rgba(255,255,255,.15));
          border-radius: 12px;
          color: var(--iq-muted, #9299aa);
          font-size: 12px;
          text-align: center;
        }

        .iq-reader-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-top: 18px;
          padding: 17px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.08));
          border-radius: 13px;
          background: var(--iq-panel, rgba(255,255,255,.025));
        }

        .iq-reader-footer strong {
          font-size: 12px;
        }

        .iq-reader-footer p {
          margin: 5px 0 0;
          color: var(--iq-muted, #9299aa);
          font-size: 10px;
        }

        .iq-reader-footer button {
          flex-shrink: 0;
          padding: 11px 15px;
          border: 0;
          border-radius: 9px;
          background: linear-gradient(135deg, #527cff, #8065ed);
          color: white;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
        }

        .iq-reader-footer button:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        @media (max-width: 560px) {
          .iq-reader-header,
          .iq-reader-section {
            padding: 16px;
          }

          .iq-reader-tabs button {
            padding: 10px 6px;
            font-size: 10px;
          }

          .iq-reader-note-content {
            padding-left: 15px;
          }

          .iq-reader-footer {
            align-items: stretch;
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .iq-reader-tabs button {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
