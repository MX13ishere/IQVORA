
import { useEffect, useState } from "react";

interface TopicNavigationProps {
  topics: string[];
  activeTopic?: string;
  onTopicSelect: (topic: string, index: number) => void;
  completedTopics?: string[];
  title?: string;
}

export default function TopicNavigation({
  topics,
  activeTopic,
  onTopicSelect,
  completedTopics = [],
  title = "Chapter Topics",
}: TopicNavigationProps) {
  const [search, setSearch] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(
    activeTopic || topics[0] || ""
  );

  useEffect(() => {
    if (activeTopic !== undefined) {
      setSelectedTopic(activeTopic);
    }
  }, [activeTopic]);

  const filteredTopics = topics
    .map((topic, index) => ({ topic, index }))
    .filter(({ topic }) =>
      topic.toLowerCase().includes(search.toLowerCase())
    );

  const completedCount = topics.filter((topic) =>
    completedTopics.includes(topic)
  ).length;

  const progress =
    topics.length > 0
      ? Math.round((completedCount / topics.length) * 100)
      : 0;

  const handleSelect = (topic: string, index: number) => {
    setSelectedTopic(topic);
    onTopicSelect(topic, index);
  };

  return (
    <nav className="iq-topic-navigation" aria-label={title}>
      <style>{`
        .iq-topic-navigation {
          width: 100%;
          color: var(--iq-text, inherit);
        }

        .iq-tn-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
        }

        .iq-tn-header h3 {
          margin: 0;
          font-size: 16px;
          font-weight: 750;
        }

        .iq-tn-count {
          color: var(--iq-muted, #999);
          font-size: 11px;
        }

        .iq-tn-progress {
          height: 6px;
          width: 100%;
          overflow: hidden;
          border-radius: 20px;
          background: var(--iq-border, rgba(255,255,255,.1));
          margin-bottom: 7px;
        }

        .iq-tn-progress-fill {
          height: 100%;
          border-radius: inherit;
          background: linear-gradient(90deg, #648cff, #9b7bff);
          transition: width .25s ease;
        }

        .iq-tn-progress-label {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
          font-size: 10px;
          color: var(--iq-muted, #999);
        }

        .iq-tn-search {
          box-sizing: border-box;
          width: 100%;
          padding: 10px 12px;
          margin-bottom: 12px;
          border: 1px solid var(--iq-border, rgba(255,255,255,.12));
          border-radius: 10px;
          background: var(--iq-panel, rgba(255,255,255,.04));
          color: inherit;
          outline: none;
          font: inherit;
          font-size: 12px;
        }

        .iq-tn-search:focus {
          border-color: #648cff;
        }

        .iq-tn-list {
          display: grid;
          gap: 6px;
          max-height: 440px;
          overflow-y: auto;
          padding-right: 3px;
        }

        .iq-tn-item {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 11px 12px;
          border: 1px solid transparent;
          border-radius: 10px;
          background: transparent;
          color: var(--iq-muted, #aaa);
          text-align: left;
          cursor: pointer;
          transition: .18s ease;
        }

        .iq-tn-item:hover {
          background: var(--iq-panel, rgba(255,255,255,.05));
          color: inherit;
        }

        .iq-tn-item.active {
          background: rgba(100,140,255,.12);
          border-color: rgba(100,140,255,.35);
          color: #82a8ff;
        }

        .iq-tn-number {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 25px;
          height: 25px;
          border-radius: 7px;
          background: var(--iq-panel, rgba(255,255,255,.06));
          font-size: 10px;
          font-weight: 750;
        }

        .iq-tn-item.active .iq-tn-number {
          background: rgba(100,140,255,.2);
        }

        .iq-tn-name {
          flex: 1;
          min-width: 0;
          font-size: 12px;
          line-height: 1.5;
        }

        .iq-tn-check {
          color: #34d399;
          font-size: 13px;
          font-weight: 800;
        }

        .iq-tn-empty {
          padding: 20px 10px;
          text-align: center;
          color: var(--iq-muted, #999);
          font-size: 12px;
        }

        @media (max-width: 600px) {
          .iq-tn-list {
            max-height: 320px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .iq-topic-navigation * {
            transition: none !important;
          }
        }
      `}</style>

      <div className="iq-tn-header">
        <h3>{title}</h3>
        <span className="iq-tn-count">
          {completedCount}/{topics.length} completed
        </span>
      </div>

      <div
        className="iq-tn-progress"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Topic completion"
      >
        <div
          className="iq-tn-progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="iq-tn-progress-label">
        <span>Learning progress</span>
        <strong>{progress}%</strong>
      </div>

      <input
        className="iq-tn-search"
        type="search"
        placeholder="Find a topic..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        aria-label="Search topics"
      />

      <div className="iq-tn-list">
        {filteredTopics.length > 0 ? (
          filteredTopics.map(({ topic, index }) => {
            const isActive = selectedTopic === topic;
            const isCompleted = completedTopics.includes(topic);

            return (
              <button
                type="button"
                key={`${index}-${topic}`}
                className={`iq-tn-item ${isActive ? "active" : ""}`}
                onClick={() => handleSelect(topic, index)}
                aria-current={isActive ? "step" : undefined}
              >
                <span className="iq-tn-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="iq-tn-name">{topic}</span>

                {isCompleted && (
                  <span className="iq-tn-check" aria-label="Completed">
                    ✓
                  </span>
                )}
              </button>
            );
          })
        ) : (
          <div className="iq-tn-empty">No matching topics found.</div>
        )}
      </div>
    </nav>
  );
}
