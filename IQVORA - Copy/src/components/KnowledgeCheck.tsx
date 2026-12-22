
import { useMemo, useState } from "react";

export interface KnowledgeCheckOption {
  id: string;
  text: string;
}

export interface KnowledgeCheckQuestion {
  id: string;
  question: string;
  options: KnowledgeCheckOption[];
  correctOptionId: string;
  explanation: string;
  hint?: string;
}

interface KnowledgeCheckProps {
  questions: KnowledgeCheckQuestion[];
  title?: string;
  onComplete?: (score: number, total: number) => void;
}

export default function KnowledgeCheck({
  questions,
  title = "Knowledge Check",
  onComplete,
}: KnowledgeCheckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];

  const isCorrect =
    selectedOption === currentQuestion?.correctOptionId;

  const score = useMemo(
    () =>
      questions.reduce(
        (total, question) =>
          total +
          (answers[question.id] === question.correctOptionId ? 1 : 0),
        0
      ),
    [answers, questions]
  );

  const progress =
    questions.length > 0
      ? ((currentIndex + (answers[currentQuestion?.id] ? 1 : 0)) /
          questions.length) *
        100
      : 0;

  const submitAnswer = () => {
    if (!currentQuestion || !selectedOption) return;

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: selectedOption,
    }));
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setSelectedOption(answers[questions[nextIndex].id] ?? null);
      setShowHint(false);
    } else {
      setFinished(true);
      onComplete?.(score, questions.length);
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers({});
    setShowHint(false);
    setFinished(false);
  };

  if (questions.length === 0) {
    return (
      <div className="iq-knowledge-empty">
        <span>🧠</span>
        <h3>Knowledge Check</h3>
        <p>No questions have been added yet.</p>
      </div>
    );
  }

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <section className="iq-knowledge-check">
        <div className="iq-knowledge-results">
          <div className="iq-results-icon">
            {percentage >= 80 ? "🏆" : percentage >= 50 ? "⭐" : "📚"}
          </div>

          <span className="iq-knowledge-eyebrow">QUIZ COMPLETED</span>
          <h2>{percentage >= 80 ? "Excellent work!" : percentage >= 50 ? "Good progress!" : "Keep learning!"}</h2>

          <div className="iq-results-score">
            <strong>{score}</strong>
            <span>/ {questions.length}</span>
          </div>

          <div className="iq-results-track">
            <div style={{ width: `${percentage}%` }} />
          </div>

          <strong className="iq-results-percentage">
            {percentage}% accuracy
          </strong>

          <p>
            You answered {score} out of {questions.length} questions correctly.
            Review the concepts and keep improving.
          </p>

          <button
            type="button"
            className="iq-knowledge-primary"
            onClick={restart}
          >
            Try again ↻
          </button>
        </div>
      </section>
    );
  }

  const hasAnswered = Boolean(answers[currentQuestion.id]);

  return (
    <section className="iq-knowledge-check">
      <header className="iq-knowledge-header">
        <div>
          <span className="iq-knowledge-eyebrow">TEST YOUR UNDERSTANDING</span>
          <h2>{title}</h2>
          <p>Think carefully and choose the best answer.</p>
        </div>

        <div className="iq-knowledge-counter">
          {currentIndex + 1}
          <span> / {questions.length}</span>
        </div>
      </header>

      <div className="iq-knowledge-progress">
        <div style={{ width: `${progress}%` }} />
      </div>

      <div className="iq-knowledge-question-area">
        <div className="iq-knowledge-question-meta">
          <span>QUESTION {currentIndex + 1}</span>
          <span>{hasAnswered ? "ANSWERED" : "UNANSWERED"}</span>
        </div>

        <h3>{currentQuestion.question}</h3>

        {currentQuestion.hint && !hasAnswered && (
          <div className="iq-knowledge-hint-area">
            <button
              type="button"
              onClick={() => setShowHint((previous) => !previous)}
            >
              {showHint ? "Hide hint ↑" : "Need a hint? 💡"}
            </button>

            {showHint && (
              <p>{currentQuestion.hint}</p>
            )}
          </div>
        )}

        <div className="iq-knowledge-options">
          {currentQuestion.options.map((option, index) => {
            const selected = selectedOption === option.id;
            const correct =
              option.id === currentQuestion.correctOptionId;

            let stateClass = "";

            if (hasAnswered && correct) stateClass = "correct";
            else if (hasAnswered && selected && !correct)
              stateClass = "incorrect";
            else if (selected) stateClass = "selected";

            return (
              <button
                type="button"
                key={option.id}
                className={`iq-knowledge-option ${stateClass}`}
                disabled={hasAnswered}
                onClick={() => setSelectedOption(option.id)}
              >
                <span className="iq-option-letter">
                  {String.fromCharCode(65 + index)}
                </span>

                <span className="iq-option-text">{option.text}</span>

                {hasAnswered && correct && <span>✓</span>}
                {hasAnswered && selected && !correct && <span>✕</span>}
              </button>
            );
          })}
        </div>

        {hasAnswered && (
          <div
            className={`iq-knowledge-feedback ${
              isCorrect ? "success" : "error"
            }`}
          >
            <strong>
              {isCorrect ? "✓ Correct answer!" : "✕ Not quite!"}
            </strong>
            <p>{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="iq-knowledge-actions">
          {!hasAnswered ? (
            <button
              type="button"
              className="iq-knowledge-primary"
              disabled={!selectedOption}
              onClick={submitAnswer}
            >
              Check answer →
            </button>
          ) : (
            <button
              type="button"
              className="iq-knowledge-primary"
              onClick={nextQuestion}
            >
              {currentIndex === questions.length - 1
                ? "View results →"
                : "Next question →"}
            </button>
          )}
        </div>
      </div>

      <footer className="iq-knowledge-footer">
        <span>
          Progress: {Object.keys(answers).length}/{questions.length}
        </span>
        <span>
          Score: {score}
        </span>
      </footer>

      <style>{`
        .iq-knowledge-check {
          width: 100%;
          min-width: 0;
          padding: 22px;
          box-sizing: border-box;
          border: 1px solid var(--iq-border, rgba(255,255,255,.09));
          border-radius: 18px;
          background: var(--iq-panel, rgba(255,255,255,.035));
          color: var(--iq-text, inherit);
        }

        .iq-knowledge-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 19px;
        }

        .iq-knowledge-eyebrow {
          color: var(--iq-muted, #9299aa);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .iq-knowledge-header h2 {
          margin: 7px 0;
          font-size: 21px;
          font-weight: 900;
        }

        .iq-knowledge-header p {
          margin: 0;
          color: var(--iq-muted, #9299aa);
          font-size: 11px;
        }

        .iq-knowledge-counter {
          flex-shrink: 0;
          color: #91aaff;
          font-size: 22px;
          font-weight: 900;
        }

        .iq-knowledge-counter span {
          color: var(--iq-muted, #9299aa);
          font-size: 12px;
        }

        .iq-knowledge-progress,
        .iq-results-track {
          height: 7px;
          overflow: hidden;
          border-radius: 20px;
          background: var(--iq-border, rgba(255,255,255,.1));
        }

        .iq-knowledge-progress > div,
        .iq-results-track > div {
          height: 100%;
          border-radius: inherit;
          background: linear-gradient(90deg, #527cff, #8b6dff, #36c8d8);
          transition: width .35s ease;
        }

        .iq-knowledge-question-area {
          padding-top: 22px;
        }

        .iq-knowledge-question-meta {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 14px;
          color: var(--iq-muted, #9299aa);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .iq-knowledge-question-area h3 {
          margin: 0 0 20px;
          font-size: 16px;
          line-height: 1.75;
        }

        .iq-knowledge-hint-area {
          margin-bottom: 15px;
        }

        .iq-knowledge-hint-area button {
          padding: 8px 11px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.1));
          border-radius: 8px;
          background: transparent;
          color: #91aaff;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
        }

        .iq-knowledge-hint-area p {
          margin: 9px 0 0;
          padding: 12px;
          border-radius: 9px;
          background: rgba(105,135,255,.07);
          color: var(--iq-muted, #b0b5c2);
          font-size: 11px;
          line-height: 1.7;
        }

        .iq-knowledge-options {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .iq-knowledge-option {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 13px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.09));
          border-radius: 11px;
          background: rgba(127,127,127,.025);
          color: var(--iq-text, inherit);
          text-align: left;
          font-size: 12px;
          cursor: pointer;
          transition: border-color .2s, background .2s;
        }

        .iq-knowledge-option:not(:disabled):hover {
          border-color: rgba(105,135,255,.5);
          background: rgba(105,135,255,.06);
        }

        .iq-knowledge-option.selected {
          border-color: #718fff;
          background: rgba(105,135,255,.12);
        }

        .iq-knowledge-option.correct {
          border-color: rgba(52,211,153,.5);
          background: rgba(52,211,153,.08);
        }

        .iq-knowledge-option.incorrect {
          border-color: rgba(251,113,133,.5);
          background: rgba(251,113,133,.07);
        }

        .iq-option-letter {
          display: grid;
          place-items: center;
          width: 28px;
          height: 28px;
          flex-shrink: 0;
          border-radius: 8px;
          background: rgba(127,127,127,.1);
          color: var(--iq-muted, #9299aa);
          font-size: 10px;
          font-weight: 900;
        }

        .iq-option-text {
          flex: 1;
          line-height: 1.6;
        }

        .iq-knowledge-feedback {
          margin-top: 17px;
          padding: 14px;
          border: 1px solid;
          border-radius: 11px;
        }

        .iq-knowledge-feedback.success {
          border-color: rgba(52,211,153,.25);
          background: rgba(52,211,153,.06);
        }

        .iq-knowledge-feedback.error {
          border-color: rgba(251,113,133,.25);
          background: rgba(251,113,133,.06);
        }

        .iq-knowledge-feedback strong {
          font-size: 12px;
        }

        .iq-knowledge-feedback.success strong {
          color: #34d399;
        }

        .iq-knowledge-feedback.error strong {
          color: #fb7185;
        }

        .iq-knowledge-feedback p {
          margin: 8px 0 0;
          color: var(--iq-muted, #b0b5c2);
          font-size: 11px;
          line-height: 1.8;
        }

        .iq-knowledge-actions {
          display: flex;
          justify-content: flex-end;
          margin-top: 20px;
        }

        .iq-knowledge-primary {
          padding: 11px 17px;
          border: 0;
          border-radius: 9px;
          background: linear-gradient(135deg, #527cff, #8065ed);
          color: white;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
        }

        .iq-knowledge-primary:disabled {
          opacity: .4;
          cursor: not-allowed;
        }

        .iq-knowledge-footer {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin-top: 19px;
          padding-top: 14px;
          border-top: 1px solid var(--iq-border, rgba(255,255,255,.08));
          color: var(--iq-muted, #9299aa);
          font-size: 10px;
        }

        .iq-knowledge-results {
          display: flex;
          align-items: center;
          flex-direction: column;
          padding: 25px 10px;
          text-align: center;
        }

        .iq-results-icon {
          display: grid;
          place-items: center;
          width: 65px;
          height: 65px;
          margin-bottom: 17px;
          border-radius: 20px;
          background: rgba(105,135,255,.1);
          font-size: 30px;
        }

        .iq-knowledge-results h2 {
          margin: 9px 0 17px;
          font-size: 23px;
          font-weight: 900;
        }

        .iq-results-score {
          display: flex;
          align-items: baseline;
          gap: 5px;
          margin-bottom: 17px;
        }

        .iq-results-score strong {
          font-size: 42px;
          font-weight: 900;
        }

        .iq-results-score span {
          color: var(--iq-muted, #9299aa);
          font-size: 16px;
        }

        .iq-results-track {
          width: 100%;
          max-width: 320px;
          margin-bottom: 12px;
        }

        .iq-results-percentage {
          font-size: 12px;
          color: #91aaff;
        }

        .iq-knowledge-results > p {
          max-width: 330px;
          margin: 12px 0 20px;
          color: var(--iq-muted, #9299aa);
          font-size: 11px;
          line-height: 1.8;
        }

        .iq-knowledge-empty {
          padding: 30px;
          border: 1px dashed var(--iq-border, rgba(255,255,255,.15));
          border-radius: 14px;
          text-align: center;
        }

        .iq-knowledge-empty span {
          font-size: 28px;
        }

        .iq-knowledge-empty h3 {
          font-size: 15px;
        }

        .iq-knowledge-empty p {
          color: var(--iq-muted, #9299aa);
          font-size: 11px;
        }

        @media (max-width: 480px) {
          .iq-knowledge-check {
            padding: 15px;
          }

          .iq-knowledge-header h2 {
            font-size: 18px;
          }

          .iq-knowledge-option {
            padding: 11px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .iq-knowledge-progress > div,
          .iq-results-track > div,
          .iq-knowledge-option {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
