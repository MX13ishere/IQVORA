
import { useMemo, useState } from "react";
import type { Chapter } from "../data/types";

interface ChapterExplorerProps {
  chapters: Chapter[];
  selectedChapterId?: string;
  onSelectChapter: (chapter: Chapter) => void;
}

export default function ChapterExplorer({
  chapters,
  selectedChapterId,
  onSelectChapter,
}: ChapterExplorerProps) {
  const [search, setSearch] = useState("");

  const filteredChapters = useMemo(() => {
    const query = search.trim().toLowerCase();

    return [...chapters]
      .sort((a, b) => a.order - b.order)
      .filter((chapter) => {
        return (
          chapter.title.toLowerCase().includes(query) ||
          chapter.description.toLowerCase().includes(query) ||
          chapter.topics.some((topic) =>
            topic.toLowerCase().includes(query)
          )
        );
      });
  }, [chapters, search]);

  return (
    <section className="iq-chapter-explorer">
      <div className="iq-chapter-explorer-header">
        <div>
          <span className="eyebrow">CHAPTER LIBRARY</span>
          <h3>Explore chapters.</h3>
          <p>
            Choose a chapter to start learning and track your progress.
          </p>
        </div>

        <span className="iq-chapter-count">
          {chapters.length} CHAPTERS
        </span>
      </div>

      <div className="iq-chapter-search">
        <span aria-hidden="true">⌕</span>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search chapters or topics..."
          aria-label="Search chapters"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      <div className="iq-chapter-list">
        {filteredChapters.length > 0 ? (
          filteredChapters.map((chapter) => {
            const selected = selectedChapterId === chapter.id;

            return (
              <button
                type="button"
                key={chapter.id}
                className={`iq-chapter-item ${
                  selected ? "selected" : ""
                }`}
                onClick={() => onSelectChapter(chapter)}
                aria-pressed={selected}
              >
                <span className="iq-chapter-number">
                  {String(chapter.order).padStart(2, "0")}
                </span>

                <span className="iq-chapter-details">
                  <strong>{chapter.title}</strong>
                  <small>
                    {chapter.topics.length > 0
                      ? `${chapter.topics.length} topics`
                      : "Chapter learning material"}
                  </small>
                </span>

                <span className="iq-chapter-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            );
          })
        ) : (
          <div className="iq-chapter-empty">
            <span>⌕</span>
            <strong>No chapters found.</strong>
            <p>Try a different chapter name or topic.</p>
          </div>
        )}
      </div>

      <style>{`
        .iq-chapter-explorer {
          width: 100%;
          min-width: 0;
        }

        .iq-chapter-explorer-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 20px;
        }

        .iq-chapter-explorer-header h3 {
          margin: 7px 0;
          font-size: 21px;
          font-weight: 750;
          letter-spacing: -0.5px;
        }

        .iq-chapter-explorer-header p {
          margin: 0;
          color: var(--iq-muted, #9ba9bd);
          font-size: 13px;
          line-height: 1.6;
        }

        .iq-chapter-count {
          flex-shrink: 0;
          padding: 8px 11px;
          border: 1px solid var(--iq-border, rgba(128,145,180,.2));
          border-radius: 9px;
          color: var(--iq-muted, #9ba9bd);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .iq-chapter-search {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 14px;
          min-height: 46px;
          border: 1px solid var(--iq-border, rgba(128,145,180,.2));
          border-radius: 12px;
          background: var(--iq-panel, rgba(25,43,51,.55));
          margin-bottom: 16px;
        }

        .iq-chapter-search > span {
          font-size: 22px;
          color: var(--iq-muted, #9ba9bd);
        }

        .iq-chapter-search input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: inherit;
          font: inherit;
          font-size: 13px;
        }

        .iq-chapter-search input::placeholder {
          color: var(--iq-muted, #9ba9bd);
          opacity: .8;
        }

        .iq-chapter-search button {
          border: none;
          background: transparent;
          color: inherit;
          font-size: 21px;
          cursor: pointer;
        }

        .iq-chapter-list {
          display: grid;
          gap: 9px;
        }

        .iq-chapter-item {
          display: flex;
          align-items: center;
          gap: 14px;
          width: 100%;
          padding: 15px;
          text-align: left;
          border: 1px solid var(--iq-border, rgba(128,145,180,.2));
          border-radius: 13px;
          background: var(--iq-panel, rgba(25,43,51,.4));
          color: inherit;
          cursor: pointer;
          transition: border-color .2s ease, background .2s ease,
            transform .2s ease;
        }

        .iq-chapter-item:hover {
          border-color: rgba(91,156,255,.55);
          transform: translateY(-2px);
        }

        .iq-chapter-item.selected {
          border-color: #5B9CFF;
          background: rgba(91,156,255,.09);
        }

        .iq-chapter-number {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 39px;
          height: 39px;
          border-radius: 11px;
          background: rgba(91,156,255,.12);
          color: #5B9CFF;
          font-family: "IBM Plex Mono", monospace;
          font-size: 12px;
          font-weight: 700;
        }

        .iq-chapter-details {
          display: flex;
          flex: 1;
          min-width: 0;
          flex-direction: column;
          gap: 5px;
        }

        .iq-chapter-details strong {
          font-size: 13px;
          line-height: 1.5;
          font-weight: 650;
        }

        .iq-chapter-details small {
          color: var(--iq-muted, #9ba9bd);
          font-size: 11px;
        }

        .iq-chapter-arrow {
          color: var(--iq-muted, #9ba9bd);
          font-size: 18px;
          transition: transform .2s ease;
        }

        .iq-chapter-item:hover .iq-chapter-arrow {
          transform: translateX(4px);
          color: #5B9CFF;
        }

        .iq-chapter-empty {
          display: grid;
          justify-items: center;
          gap: 8px;
          padding: 35px 15px;
          text-align: center;
          border: 1px dashed var(--iq-border, rgba(128,145,180,.3));
          border-radius: 13px;
        }

        .iq-chapter-empty > span {
          font-size: 27px;
          color: #5B9CFF;
        }

        .iq-chapter-empty strong {
          font-size: 14px;
        }

        .iq-chapter-empty p {
          margin: 0;
          color: var(--iq-muted, #9ba9bd);
          font-size: 12px;
        }

        @media (max-width: 480px) {
          .iq-chapter-explorer-header {
            flex-direction: column;
          }

          .iq-chapter-item {
            padding: 12px;
            gap: 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .iq-chapter-item,
          .iq-chapter-arrow {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}
