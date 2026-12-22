
import { useMemo, useState } from "react";
import type { StudyNote } from "../data/types";

interface StudyNotesProps {
  notes: StudyNote[];
  title?: string;
  onNoteRead?: (noteId: string) => void;
}

export default function StudyNotes({
  notes,
  title = "Study Notes",
  onNoteRead,
}: StudyNotesProps) {
  const [search, setSearch] = useState("");
  const [expandedNotes, setExpandedNotes] = useState<string[]>([]);
  const [readNotes, setReadNotes] = useState<string[]>([]);

  const filteredNotes = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return notes;

    return notes.filter((note) => {
      const searchableText = [
        note.title,
        note.content,
        ...note.keyPoints,
      ].join(" ").toLowerCase();

      return searchableText.includes(term);
    });
  }, [notes, search]);

  const toggleNote = (noteId: string) => {
    const isExpanded = expandedNotes.includes(noteId);

    setExpandedNotes((previous) =>
      isExpanded
        ? previous.filter((id) => id !== noteId)
        : [...previous, noteId]
    );

    if (!isExpanded && !readNotes.includes(noteId)) {
      setReadNotes((previous) => [...previous, noteId]);
      onNoteRead?.(noteId);
    }
  };

  const expandAll = () => {
    if (expandedNotes.length === filteredNotes.length) {
      setExpandedNotes([]);
    } else {
      setExpandedNotes(filteredNotes.map((note) => note.id));
    }
  };

  return (
    <section className="iq-study-notes">
      <style>{`
        .iq-study-notes {
          width: 100%;
          color: var(--iq-text, inherit);
        }

        .iq-sn-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          flex-wrap: wrap;
          margin-bottom: 22px;
        }

        .iq-sn-heading h2 {
          margin: 0 0 7px;
          font-size: 23px;
          font-weight: 750;
        }

        .iq-sn-heading p {
          margin: 0;
          font-size: 13px;
          color: var(--iq-muted, #999);
        }

        .iq-sn-count {
          padding: 10px 14px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.1));
          background: var(--iq-panel, rgba(255,255,255,.04));
          border-radius: 11px;
          font-size: 12px;
          color: var(--iq-muted, #999);
        }

        .iq-sn-count strong {
          color: #82a8ff;
          font-size: 16px;
        }

        .iq-sn-toolbar {
          display: flex;
          gap: 10px;
          margin-bottom: 18px;
        }

        .iq-sn-search {
          flex: 1;
          min-width: 0;
          padding: 12px 14px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.12));
          border-radius: 11px;
          background: var(--iq-panel, rgba(255,255,255,.04));
          color: inherit;
          outline: none;
          font: inherit;
        }

        .iq-sn-search:focus {
          border-color: #648cff;
        }

        .iq-sn-expand {
          padding: 10px 13px;
          border: 1px solid rgba(100,140,255,.35);
          background: rgba(100,140,255,.1);
          color: #82a8ff;
          border-radius: 10px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 650;
          white-space: nowrap;
        }

        .iq-sn-list {
          display: grid;
          gap: 12px;
        }

        .iq-sn-card {
          border: 1px solid var(--iq-border, rgba(255,255,255,.1));
          background: var(--iq-panel, rgba(255,255,255,.035));
          border-radius: 14px;
          overflow: hidden;
          transition: border-color .2s ease;
        }

        .iq-sn-card:hover {
          border-color: rgba(100,140,255,.4);
        }

        .iq-sn-card-header {
          display: flex;
          align-items: center;
          gap: 13px;
          width: 100%;
          padding: 17px;
          border: 0;
          background: transparent;
          color: inherit;
          text-align: left;
          cursor: pointer;
        }

        .iq-sn-number {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: rgba(100,140,255,.13);
          color: #82a8ff;
          font-size: 13px;
          font-weight: 750;
        }

        .iq-sn-card-title {
          flex: 1;
          min-width: 0;
          font-size: 14px;
          font-weight: 700;
        }

        .iq-sn-read {
          display: block;
          margin-top: 5px;
          color: #34d399;
          font-size: 10px;
          font-weight: 600;
        }

        .iq-sn-chevron {
          color: var(--iq-muted, #999);
          font-size: 18px;
          transition: transform .2s ease;
        }

        .iq-sn-chevron.open {
          transform: rotate(180deg);
        }

        .iq-sn-content {
          padding: 0 18px 18px;
          animation: iq-sn-enter .2s ease;
        }

        .iq-sn-description {
          font-size: 13px;
          line-height: 1.8;
          color: var(--iq-muted, #b0b0b0);
          white-space: pre-wrap;
          margin: 0 0 16px;
        }

        .iq-sn-keypoints {
          padding: 14px;
          border: 1px solid rgba(100,140,255,.17);
          background: rgba(100,140,255,.055);
          border-radius: 11px;
        }

        .iq-sn-keypoints h4 {
          margin: 0 0 11px;
          font-size: 11px;
          color: #82a8ff;
          text-transform: uppercase;
          letter-spacing: .6px;
        }

        .iq-sn-keypoints ul {
          margin: 0;
          padding-left: 19px;
          display: grid;
          gap: 8px;
        }

        .iq-sn-keypoints li {
          color: var(--iq-muted, #c0c0c0);
          font-size: 12px;
          line-height: 1.7;
        }

        .iq-sn-empty {
          padding: 35px 20px;
          text-align: center;
          border: 1px dashed var(--iq-border, rgba(255,255,255,.15));
          border-radius: 13px;
          color: var(--iq-muted, #999);
        }

        .iq-sn-empty strong {
          display: block;
          margin-bottom: 7px;
        }

        @keyframes iq-sn-enter {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 550px) {
          .iq-sn-heading h2 {
            font-size: 20px;
          }

          .iq-sn-toolbar {
            flex-wrap: wrap;
          }

          .iq-sn-search {
            flex-basis: 100%;
          }

          .iq-sn-card-header {
            padding: 14px;
          }

          .iq-sn-content {
            padding: 0 14px 14px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .iq-study-notes * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="iq-sn-header">
        <div className="iq-sn-heading">
          <h2>{title}</h2>
          <p>Understand concepts with organised study notes.</p>
        </div>

        <div className="iq-sn-count">
          <strong>{readNotes.length}</strong> / {notes.length} read
        </div>
      </div>

      <div className="iq-sn-toolbar">
        <input
          className="iq-sn-search"
          type="search"
          placeholder="Search notes and key points..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search study notes"
        />

        <button
          type="button"
          className="iq-sn-expand"
          onClick={expandAll}
          disabled={filteredNotes.length === 0}
        >
          {expandedNotes.length === filteredNotes.length &&
          filteredNotes.length > 0
            ? "Collapse All"
            : "Expand All"}
        </button>
      </div>

      <div className="iq-sn-list">
        {filteredNotes.length > 0 ? (
          filteredNotes.map((note, index) => {
            const isExpanded = expandedNotes.includes(note.id);
            const isRead = readNotes.includes(note.id);

            return (
              <article className="iq-sn-card" key={note.id}>
                <button
                  type="button"
                  className="iq-sn-card-header"
                  onClick={() => toggleNote(note.id)}
                  aria-expanded={isExpanded}
                >
                  <span className="iq-sn-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="iq-sn-card-title">
                    {note.title}
                    {isRead && (
                      <span className="iq-sn-read">✓ Read</span>
                    )}
                  </span>

                  <span
                    className={`iq-sn-chevron ${
                      isExpanded ? "open" : ""
                    }`}
                  >
                    ⌄
                  </span>
                </button>

                {isExpanded && (
                  <div className="iq-sn-content">
                    <p className="iq-sn-description">{note.content}</p>

                    {note.keyPoints.length > 0 && (
                      <div className="iq-sn-keypoints">
                        <h4>Key Points</h4>
                        <ul>
                          {note.keyPoints.map((point, pointIndex) => (
                            <li key={`${note.id}-${pointIndex}`}>
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })
        ) : (
          <div className="iq-sn-empty">
            <strong>No notes found</strong>
            Try searching with a different keyword.
          </div>
        )}
      </div>
    </section>
  );
}
