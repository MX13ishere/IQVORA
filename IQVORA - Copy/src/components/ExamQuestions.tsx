
import { useMemo, useState } from "react";
import type { StudyQuestion } from "../data/types";

interface ExamQuestionsProps {
  questions: StudyQuestion[];
  title?: string;
  onQuestionAttempt?: (questionId: string) => void;
}

type QuestionFilter = "All" | "MCQ" | "Short Answer" | "Long Answer" | "Case Based";

export default function ExamQuestions({
  questions,
  title = "Exam Practice",
  onQuestionAttempt,
}: ExamQuestionsProps) {
  const [filter, setFilter] = useState<QuestionFilter>("All");
  const [revealedAnswers, setRevealedAnswers] = useState<string[]>([]);
  const [attemptedQuestions, setAttemptedQuestions] = useState<string[]>([]);

  const filters: QuestionFilter[] = [
    "All",
    "MCQ",
    "Short Answer",
    "Long Answer",
    "Case Based",
  ];

  const filteredQuestions = useMemo(() => {
    return questions.filter(
      (question) => filter === "All" || question.type === filter
    );
  }, [questions, filter]);

  const totalMarks = filteredQuestions.reduce(
    (total, question) => total + question.marks,
    0
  );

  const toggleAnswer = (questionId: string) => {
    const isRevealed = revealedAnswers.includes(questionId);

    setRevealedAnswers((previous) =>
      isRevealed
        ? previous.filter((id) => id !== questionId)
        : [...previous, questionId]
    );

    if (!isRevealed && !attemptedQuestions.includes(questionId)) {
      setAttemptedQuestions((previous) => [...previous, questionId]);
      onQuestionAttempt?.(questionId);
    }
  };

  const revealedCount = filteredQuestions.filter((question) =>
    revealedAnswers.includes(question.id)
  ).length;

  return (
    <section className="iq-exam-questions">
      <header className="iq-exam-header">
        <div className="iq-exam-heading">
          <div>
            <span className="iq-exam-eyebrow">PRACTICE ARENA</span>
            <h2>{title}</h2>
            <p>Prepare, practise and build exam confidence.</p>
          </div>
          <div className="iq-exam-icon">✍️</div>
        </div>

        <div className="iq-exam-stats">
          <div>
            <strong>{questions.length}</strong>
            <span>Total questions</span>
          </div>
          <div>
            <strong>{totalMarks}</strong>
            <span>Marks in view</span>
          </div>
          <div>
            <strong>{revealedCount}</strong>
            <span>Answers revealed</span>
          </div>
        </div>
      </header>

      <div className="iq-exam-filter-section">
        <div className="iq-exam-filter-heading">
          <div>
            <h3>Question types</h3>
            <p>Choose what you want to practise.</p>
          </div>
          <span>{filteredQuestions.length} questions</span>
        </div>

        <div className="iq-exam-filters">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="iq-exam-question-list">
        {filteredQuestions.length > 0 ? (
          filteredQuestions.map((question, index) => {
            const revealed = revealedAnswers.includes(question.id);
            const attempted = attemptedQuestions.includes(question.id);

            return (
              <article className="iq-exam-question-card" key={question.id}>
                <div className="iq-exam-question-top">
                  <span className="iq-exam-question-number">
                    QUESTION {index + 1}
                  </span>

                  <div className="iq-exam-question-tags">
                    <span>{question.marks} MARK{question.marks === 1 ? "" : "S"}</span>
                    <span>{question.type}</span>
                  </div>
                </div>

                <h3>{question.question}</h3>

                {attempted && (
                  <span className="iq-exam-attempted">
                    <span>✓</span> Attempted
                  </span>
                )}

                <button
                  type="button"
                  className="iq-exam-reveal-button"
                  onClick={() => toggleAnswer(question.id)}
                  aria-expanded={revealed}
                >
                  {revealed ? "Hide answer ↑" : "Reveal answer ↓"}
                </button>

                {revealed && (
                  <div className="iq-exam-answer">
                    <div className="iq-exam-answer-heading">
                      <span>✓</span>
                      <strong>Suggested answer</strong>
                    </div>

                    <p>{question.answer}</p>

                    {question.explanation && (
                      <div className="iq-exam-explanation">
                        <strong>Explanation</strong>
                        <p>{question.explanation}</p>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })
        ) : (
          <div className="iq-exam-empty">
            <span>📚</span>
            <h3>No questions available</h3>
            <p>
              There are no questions in this category yet. More practice
              material can be added as the question bank grows.
            </p>
            {filter !== "All" && (
              <button type="button" onClick={() => setFilter("All")}>
                View all questions
              </button>
            )}
          </div>
        )}
      </div>

      {filteredQuestions.length > 0 && (
        <footer className="iq-exam-footer">
          <div>
            <strong>Keep practising!</strong>
            <p>
              Try answering each question yourself before revealing its answer.
            </p>
          </div>
          <span>
            {attemptedQuestions.length}/{questions.length} explored
          </span>
        </footer>
      )}

      <style>{`
        .iq-exam-questions {
          width: 100%;
          min-width: 0;
          color: var(--iq-text, inherit);
        }

        .iq-exam-header {
          padding: 23px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.09));
          border-radius: 17px;
          background: var(--iq-panel, rgba(255,255,255,.035));
        }

        .iq-exam-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }

        .iq-exam-eyebrow {
          color: var(--iq-muted, #9299aa);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .iq-exam-heading h2 {
          margin: 7px 0;
          font-size: 23px;
          font-weight: 900;
        }

        .iq-exam-heading p,
        .iq-exam-filter-heading p {
          margin: 0;
          color: var(--iq-muted, #9299aa);
          font-size: 12px;
        }

        .iq-exam-icon {
          display: grid;
          place-items: center;
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          border: 1px solid rgba(105,135,255,.2);
          border-radius: 14px;
          background: rgba(105,135,255,.1);
          font-size: 22px;
        }

        .iq-exam-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
          margin-top: 22px;
        }

        .iq-exam-stats > div {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 13px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.07));
          border-radius: 11px;
          background: rgba(127,127,127,.035);
        }

        .iq-exam-stats strong {
          font-size: 21px;
          font-weight: 900;
        }

        .iq-exam-stats span {
          color: var(--iq-muted, #9299aa);
          font-size: 10px;
        }

        .iq-exam-filter-section {
          margin: 19px 0;
          padding: 19px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.08));
          border-radius: 14px;
          background: var(--iq-panel, rgba(255,255,255,.025));
        }

        .iq-exam-filter-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 14px;
        }

        .iq-exam-filter-heading h3 {
          margin: 0 0 5px;
          font-size: 14px;
          font-weight: 800;
        }

        .iq-exam-filter-heading > span {
          color: var(--iq-muted, #9299aa);
          font-size: 10px;
        }

        .iq-exam-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .iq-exam-filters button {
          padding: 9px 12px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.1));
          border-radius: 9px;
          background: transparent;
          color: var(--iq-muted, #9299aa);
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
          transition: .2s ease;
        }

        .iq-exam-filters button.active {
          border-color: rgba(105,135,255,.4);
          background: rgba(105,135,255,.13);
          color: #91aaff;
        }

        .iq-exam-question-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .iq-exam-question-card {
          padding: 19px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.08));
          border-radius: 14px;
          background: var(--iq-panel, rgba(255,255,255,.025));
        }

        .iq-exam-question-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 15px;
        }

        .iq-exam-question-number {
          color: var(--iq-muted, #9299aa);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .iq-exam-question-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .iq-exam-question-tags span {
          padding: 5px 8px;
          border-radius: 6px;
          background: rgba(105,135,255,.09);
          color: #91aaff;
          font-size: 9px;
          font-weight: 800;
        }

        .iq-exam-question-card h3 {
          margin: 0 0 15px;
          font-size: 13px;
          font-weight: 700;
          line-height: 1.8;
          white-space: pre-wrap;
        }

        .iq-exam-attempted {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          margin-bottom: 12px;
          color: #34d399;
          font-size: 10px;
          font-weight: 700;
        }

        .iq-exam-reveal-button {
          padding: 9px 12px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.1));
          border-radius: 8px;
          background: rgba(127,127,127,.05);
          color: var(--iq-text, inherit);
          font-size: 10px;
          font-weight: 800;
          cursor: pointer;
        }

        .iq-exam-reveal-button:hover {
          border-color: rgba(105,135,255,.4);
          background: rgba(105,135,255,.08);
        }

        .iq-exam-answer {
          margin-top: 15px;
          padding: 15px;
          border: 1px solid rgba(52,211,153,.16);
          border-radius: 11px;
          background: rgba(52,211,153,.045);
        }

        .iq-exam-answer-heading {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 10px;
          color: #34d399;
          font-size: 12px;
        }

        .iq-exam-answer > p,
        .iq-exam-explanation p {
          margin: 0;
          color: var(--iq-muted, #b0b5c2);
          font-size: 12px;
          line-height: 1.9;
          white-space: pre-wrap;
        }

        .iq-exam-explanation {
          margin-top: 14px;
          padding-top: 12px;
          border-top: 1px solid var(--iq-border, rgba(255,255,255,.09));
        }

        .iq-exam-explanation strong {
          display: block;
          margin-bottom: 7px;
          font-size: 11px;
        }

        .iq-exam-empty {
          padding: 35px 20px;
          border: 1px dashed var(--iq-border, rgba(255,255,255,.15));
          border-radius: 14px;
          text-align: center;
        }

        .iq-exam-empty > span {
          font-size: 28px;
        }

        .iq-exam-empty h3 {
          margin: 12px 0 7px;
          font-size: 15px;
        }

        .iq-exam-empty p {
          max-width: 350px;
          margin: 0 auto;
          color: var(--iq-muted, #9299aa);
          font-size: 11px;
          line-height: 1.7;
        }

        .iq-exam-empty button {
          margin-top: 15px;
          padding: 9px 13px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.1));
          border-radius: 8px;
          background: rgba(105,135,255,.1);
          color: #91aaff;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .iq-exam-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: 16px;
          padding: 16px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.08));
          border-radius: 12px;
          background: var(--iq-panel, rgba(255,255,255,.025));
        }

        .iq-exam-footer strong {
          font-size: 12px;
        }

        .iq-exam-footer p {
          margin: 5px 0 0;
          color: var(--iq-muted, #9299aa);
          font-size: 10px;
          line-height: 1.6;
        }

        .iq-exam-footer > span {
          flex-shrink: 0;
          color: var(--iq-muted, #9299aa);
          font-size: 10px;
        }

        @media (max-width: 520px) {
          .iq-exam-header,
          .iq-exam-filter-section,
          .iq-exam-question-card {
            padding: 15px;
          }

          .iq-exam-stats {
            gap: 6px;
          }

          .iq-exam-stats > div {
            padding: 10px 8px;
          }

          .iq-exam-stats strong {
            font-size: 18px;
          }

          .iq-exam-stats span {
            font-size: 9px;
          }

          .iq-exam-footer {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .iq-exam-filters button {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
