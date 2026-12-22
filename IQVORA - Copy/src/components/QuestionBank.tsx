
import { useMemo, useState } from "react";
import type { StudyQuestion } from "../data/types";

interface QuestionBankProps {
  questions: StudyQuestion[];
  title?: string;
  onQuestionAttempt?: (questionId: string) => void;
}

type FilterType =
  | "All"
  | "MCQ"
  | "Short Answer"
  | "Long Answer"
  | "Case Based";

const filters: FilterType[] = [
  "All",
  "MCQ",
  "Short Answer",
  "Long Answer",
  "Case Based",
];

export default function QuestionBank({
  questions,
  title = "Question Bank",
  onQuestionAttempt,
}: QuestionBankProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [search, setSearch] = useState("");
  const [revealedAnswers, setRevealedAnswers] = useState<string[]>([]);
  const [attempted, setAttempted] = useState<string[]>([]);

  const filteredQuestions = useMemo(() => {
    return questions.filter((question) => {
      const matchesFilter =
        activeFilter === "All" || question.type === activeFilter;

      const matchesSearch =
        question.question.toLowerCase().includes(search.toLowerCase()) ||
        question.answer.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [questions, activeFilter, search]);

  const toggleAnswer = (id: string) => {
    setRevealedAnswers((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );

    if (!attempted.includes(id)) {
      setAttempted((previous) => [...previous, id]);
      onQuestionAttempt?.(id);
    }
  };

  const totalMarks = filteredQuestions.reduce(
    (total, question) => total + question.marks,
    0
  );

  return (
    <section className="iq-question-bank">
      <style>{`
        .iq-question-bank {
          width: 100%;
          color: var(--iq-text, inherit);
        }

        .iq-qb-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 22px;
          flex-wrap: wrap;
        }

        .iq-qb-header h2 {
          margin: 0 0 7px;
          font-size: 23px;
          font-weight: 750;
        }

        .iq-qb-header p {
          margin: 0;
          color: var(--iq-muted, #999);
          font-size: 13px;
        }

        .iq-qb-stats {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .iq-qb-stat {
          padding: 10px 14px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.1));
          background: var(--iq-panel, rgba(255,255,255,.04));
          border-radius: 12px;
          min-width: 90px;
        }

        .iq-qb-stat strong {
          display: block;
          font-size: 19px;
        }

        .iq-qb-stat span {
          font-size: 11px;
          color: var(--iq-muted, #999);
        }

        .iq-qb-search {
          width: 100%;
          box-sizing: border-box;
          padding: 13px 15px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.12));
          border-radius: 12px;
          background: var(--iq-panel, rgba(255,255,255,.04));
          color: inherit;
          outline: none;
          font: inherit;
          margin-bottom: 14px;
        }

        .iq-qb-search:focus {
          border-color: #648cff;
        }

        .iq-qb-filters {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }

        .iq-qb-filter {
          border: 1px solid var(--iq-border, rgba(255,255,255,.12));
          border-radius: 20px;
          padding: 8px 13px;
          background: transparent;
          color: var(--iq-muted, #999);
          cursor: pointer;
          font-size: 12px;
          transition: .2s ease;
        }

        .iq-qb-filter:hover {
          border-color: #648cff;
          color: inherit;
        }

        .iq-qb-filter.active {
          background: rgba(100,140,255,.15);
          border-color: #648cff;
          color: #82a8ff;
        }

        .iq-qb-list {
          display: grid;
          gap: 13px;
        }

        .iq-qb-card {
          padding: 18px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.1));
          border-radius: 15px;
          background: var(--iq-panel, rgba(255,255,255,.035));
          transition: border-color .2s ease, transform .2s ease;
        }

        .iq-qb-card:hover {
          border-color: rgba(100,140,255,.45);
          transform: translateY(-1px);
        }

        .iq-qb-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 13px;
        }

        .iq-qb-type {
          font-size: 11px;
          font-weight: 700;
          color: #82a8ff;
          background: rgba(100,140,255,.12);
          padding: 5px 9px;
          border-radius: 7px;
        }

        .iq-qb-marks {
          font-size: 12px;
          color: var(--iq-muted, #999);
        }

        .iq-qb-question {
          font-size: 15px;
          line-height: 1.7;
          font-weight: 600;
          margin: 0 0 16px;
          white-space: pre-wrap;
        }

        .iq-qb-answer {
          padding: 14px;
          border-radius: 11px;
          background: rgba(16,185,129,.07);
          border: 1px solid rgba(16,185,129,.2);
          margin-bottom: 14px;
          line-height: 1.7;
          font-size: 13px;
          white-space: pre-wrap;
        }

        .iq-qb-answer-label {
          display: block;
          color: #34d399;
          font-size: 11px;
          font-weight: 750;
          margin-bottom: 7px;
          text-transform: uppercase;
          letter-spacing: .6px;
        }

        .iq-qb-explanation {
          margin-top: 10px;
          color: var(--iq-muted, #999);
        }

        .iq-qb-button {
          border: 1px solid rgba(100,140,255,.4);
          background: rgba(100,140,255,.12);
          color: #82a8ff;
          border-radius: 9px;
          padding: 9px 13px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 650;
          transition: .2s ease;
        }

        .iq-qb-button:hover {
          background: rgba(100,140,255,.22);
        }

        .iq-qb-empty {
          padding: 38px 20px;
          text-align: center;
          border: 1px dashed var(--iq-border, rgba(255,255,255,.15));
          border-radius: 14px;
          color: var(--iq-muted, #999);
        }

        .iq-qb-empty strong {
          display: block;
          color: inherit;
          margin-bottom: 7px;
        }

        @media (max-width: 600px) {
          .iq-qb-header h2 {
            font-size: 20px;
          }

          .iq-qb-card {
            padding: 14px;
          }

          .iq-qb-stats {
            width: 100%;
          }

          .iq-qb-stat {
            flex: 1;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .iq-question-bank * {
            transition: none !important;
          }
        }
      `}</style>

      <div className="iq-qb-header">
        <div>
          <h2>{title}</h2>
          <p>Practice questions and test your understanding.</p>
        </div>

        <div className="iq-qb-stats">
          <div className="iq-qb-stat">
            <strong>{filteredQuestions.length}</strong>
            <span>Questions</span>
          </div>
          <div className="iq-qb-stat">
            <strong>{totalMarks}</strong>
            <span>Total marks</span>
          </div>
          <div className="iq-qb-stat">
            <strong>{attempted.length}</strong>
            <span>Attempted</span>
          </div>
        </div>
      </div>

      <input
        className="iq-qb-search"
        type="search"
        placeholder="Search questions or answers..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        aria-label="Search questions"
      />

      <div className="iq-qb-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`iq-qb-filter ${
              activeFilter === filter ? "active" : ""
            }`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="iq-qb-list">
        {filteredQuestions.length > 0 ? (
          filteredQuestions.map((question, index) => {
            const isRevealed = revealedAnswers.includes(question.id);

            return (
              <article className="iq-qb-card" key={question.id}>
                <div className="iq-qb-meta">
                  <span className="iq-qb-type">{question.type}</span>
                  <span className="iq-qb-marks">
                    {question.marks}{" "}
                    {question.marks === 1 ? "mark" : "marks"}
                  </span>
                </div>

                <p className="iq-qb-question">
                  Q{index + 1}. {question.question}
                </p>

                {isRevealed && (
                  <div className="iq-qb-answer">
                    <span className="iq-qb-answer-label">Answer</span>
                    {question.answer}

                    {question.explanation && (
                      <div className="iq-qb-explanation">
                        <strong>Explanation:</strong>{" "}
                        {question.explanation}
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="button"
                  className="iq-qb-button"
                  onClick={() => toggleAnswer(question.id)}
                >
                  {isRevealed ? "Hide Answer" : "Reveal Answer"}
                </button>
              </article>
            );
          })
        ) : (
          <div className="iq-qb-empty">
            <strong>No questions found</strong>
            Try another search term or select a different question type.
          </div>
        )}
      </div>
    </section>
  );
}
