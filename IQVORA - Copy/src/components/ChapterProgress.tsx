
import { useMemo } from "react";
import type { Chapter } from "../data/types";

interface ChapterProgressProps {
  chapters: Chapter[];
  completedChapterIds: string[];
  selectedChapterId?: string;
  onSelectChapter?: (chapter: Chapter) => void;
}

export default function ChapterProgress({
  chapters,
  completedChapterIds,
  selectedChapterId,
  onSelectChapter,
}: ChapterProgressProps) {
  const progress = useMemo(() => {
    const total = chapters.length;
    const completed = chapters.filter((chapter) =>
      completedChapterIds.includes(chapter.id)
    ).length;

    const percentage =
      total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      completed,
      remaining: total - completed,
      percentage,
    };
  }, [chapters, completedChapterIds]);

  const inProgress =
    selectedChapterId &&
    !completedChapterIds.includes(selectedChapterId)
      ? chapters.find((chapter) => chapter.id === selectedChapterId)
      : undefined;

  return (
    <section className="iq-chapter-progress">
      <div className="iq-progress-heading">
        <div>
          <span className="iq-progress-eyebrow">YOUR LEARNING JOURNEY</span>
          <h3>Chapter Progress</h3>
          <p>Keep moving forward, one chapter at a time.</p>
        </div>

        <div className="iq-progress-percentage">
          {progress.percentage}%
        </div>
      </div>

      <div
        className="iq-progress-track"
        role="progressbar"
        aria-label="Chapter completion"
        aria-valuenow={progress.percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="iq-progress-fill"
          style={{ width: `${progress.percentage}%` }}
        />
      </div>

      <div className="iq-progress-stats">
        <div className="iq-progress-stat">
          <span className="iq-progress-stat-value">
            {progress.completed}
          </span>
          <span className="iq-progress-stat-label">Completed</span>
        </div>

        <div className="iq-progress-stat">
          <span className="iq-progress-stat-value">
            {progress.remaining}
          </span>
          <span className="iq-progress-stat-label">Remaining</span>
        </div>

        <div className="iq-progress-stat">
          <span className="iq-progress-stat-value">
            {progress.total}
          </span>
          <span className="iq-progress-stat-label">Total chapters</span>
        </div>
      </div>

      {inProgress && (
        <div className="iq-current-chapter">
          <div className="iq-current-chapter-icon">📖</div>
          <div className="iq-current-chapter-info">
            <span>CURRENTLY SELECTED</span>
            <strong>{inProgress.title}</strong>
          </div>
          {onSelectChapter && (
            <button
              type="button"
              onClick={() => onSelectChapter(inProgress)}
              aria-label={`Continue ${inProgress.title}`}
            >
              Continue →
            </button>
          )}
        </div>
      )}

      {progress.total > 0 && progress.completed === progress.total && (
        <div className="iq-progress-complete">
          <span>🏆</span>
          <div>
            <strong>All chapters completed!</strong>
            <p>Excellent work. You've finished this subject.</p>
          </div>
        </div>
      )}

      <style>{`
        .iq-chapter-progress {
          width: 100%;
          padding: 22px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.09));
          border-radius: 18px;
          background: var(--iq-panel, rgba(255,255,255,.035));
          box-sizing: border-box;
        }

        .iq-progress-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 20px;
        }

        .iq-progress-eyebrow {
          color: var(--iq-muted, #9299aa);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.4px;
        }

        .iq-progress-heading h3 {
          margin: 6px 0;
          color: var(--iq-text, inherit);
          font-size: 19px;
          font-weight: 800;
        }

        .iq-progress-heading p {
          margin: 0;
          color: var(--iq-muted, #9299aa);
          font-size: 12px;
        }

        .iq-progress-percentage {
          color: #7c9cff;
          font-size: 30px;
          font-weight: 900;
          letter-spacing: -1.5px;
        }

        .iq-progress-track {
          width: 100%;
          height: 9px;
          overflow: hidden;
          border-radius: 20px;
          background: var(--iq-border, rgba(255,255,255,.09));
        }

        .iq-progress-fill {
          height: 100%;
          border-radius: inherit;
          background: linear-gradient(90deg, #527cff, #8b6dff, #36c8d8);
          transition: width .65s cubic-bezier(.2,.8,.2,1);
        }

        .iq-progress-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          margin-top: 20px;
        }

        .iq-progress-stat {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 13px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.07));
          border-radius: 12px;
          background: rgba(127,127,127,.035);
        }

        .iq-progress-stat-value {
          color: var(--iq-text, inherit);
          font-size: 21px;
          font-weight: 800;
        }

        .iq-progress-stat-label {
          color: var(--iq-muted, #9299aa);
          font-size: 11px;
        }

        .iq-current-chapter {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 18px;
          padding: 13px;
          border: 1px solid rgba(105,135,255,.2);
          border-radius: 13px;
          background: rgba(105,135,255,.06);
        }

        .iq-current-chapter-icon {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          border-radius: 11px;
          background: rgba(105,135,255,.12);
          font-size: 17px;
        }

        .iq-current-chapter-info {
          display: flex;
          flex: 1;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
        }

        .iq-current-chapter-info span {
          color: var(--iq-muted, #9299aa);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .iq-current-chapter-info strong {
          overflow: hidden;
          color: var(--iq-text, inherit);
          font-size: 12px;
          text-overflow: ellipsis;
        }

        .iq-current-chapter button {
          padding: 8px 11px;
          border: 1px solid rgba(105,135,255,.25);
          border-radius: 9px;
          background: rgba(105,135,255,.1);
          color: #91aaff;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .iq-current-chapter button:hover {
          background: rgba(105,135,255,.2);
        }

        .iq-progress-complete {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 18px;
          padding: 14px;
          border: 1px solid rgba(52,211,153,.2);
          border-radius: 12px;
          background: rgba(52,211,153,.07);
        }

        .iq-progress-complete > span {
          font-size: 24px;
        }

        .iq-progress-complete strong {
          color: var(--iq-text, inherit);
          font-size: 13px;
        }

        .iq-progress-complete p {
          margin: 4px 0 0;
          color: var(--iq-muted, #9299aa);
          font-size: 11px;
        }

        @media (max-width: 480px) {
          .iq-chapter-progress {
            padding: 16px;
          }

          .iq-progress-heading h3 {
            font-size: 17px;
          }

          .iq-progress-percentage {
            font-size: 25px;
          }

          .iq-progress-stats {
            gap: 7px;
          }

          .iq-progress-stat {
            padding: 10px 8px;
          }

          .iq-progress-stat-value {
            font-size: 18px;
          }

          .iq-progress-stat-label {
            font-size: 10px;
          }

          .iq-current-chapter {
            flex-wrap: wrap;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .iq-progress-fill {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
