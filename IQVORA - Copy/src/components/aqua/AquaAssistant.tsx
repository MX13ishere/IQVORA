
import { useEffect, useState } from "react";
import AquaChat from "./AquaChat";
import "./AquaAssistant.css";

type AquaAssistantProps = {
  className?: string;
  subject?: string;
};

function AquaLogo({ size = 52 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      role="img"
      aria-label="AQUA AI logo"
    >
      <defs>
        <linearGradient id="aqua-gradient" x1="15" y1="10" x2="85" y2="90">
          <stop stopColor="#82AAFF" />
          <stop offset="1" stopColor="#65E6C5" />
        </linearGradient>
        <filter id="aqua-glow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        d="M50 7C39 25 18 45 18 64a32 32 0 0 0 64 0C82 45 61 25 50 7Z"
        fill="url(#aqua-gradient)"
        filter="url(#aqua-glow)"
      />
      <path
        d="M50 20C40 37 28 49 28 64a22 22 0 0 0 44 0C72 49 60 37 50 20Z"
        fill="#101B35"
      />
      <rect x="32" y="47" width="36" height="27" rx="12" fill="#152747" />
      <ellipse cx="42" cy="59" rx="3.5" ry="4.5" fill="#65E6C5" />
      <ellipse cx="58" cy="59" rx="3.5" ry="4.5" fill="#65E6C5" />
      <path
        d="M43 68Q50 74 57 68"
        stroke="#82AAFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="50" cy="86" r="3" fill="#65E6C5" />
    </svg>
  );
}

export default function AquaAssistant({
  className = "Class 10",
  subject = "General",
}: AquaAssistantProps) {
  const [open, setOpen] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setFullScreen(false);
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function closeAssistant() {
    setOpen(false);
    setFullScreen(false);
  }

  return (
    <>
      {!open && (
        <button
          className="aqua-launcher"
          onClick={() => setOpen(true)}
          aria-label="Open AQUA assistant"
          title="Chat with AQUA"
        >
          <AquaLogo size={54} />
          <span className="aqua-launcher-dot" />
          <span className="aqua-launcher-tooltip">Ask AQUA ✨</span>
        </button>
      )}

      {open && (
        <div
          className={`aqua-assistant-overlay ${
            fullScreen ? "aqua-fullscreen" : ""
          }`}
        >
          {!fullScreen && (
            <button
              className="aqua-backdrop"
              onClick={closeAssistant}
              aria-label="Close AQUA"
            />
          )}

          <aside className="aqua-assistant-panel">
            <div className="aqua-panel-topbar">
              <div className="aqua-brand">
                <AquaLogo size={43} />
                <div>
                  <h2>AQUA</h2>
                  <span>
                    <i /> AI Study Companion
                  </span>
                </div>
              </div>

              <div className="aqua-panel-actions">
                <button
                  className="aqua-fullscreen-button"
                  onClick={() => setFullScreen(!fullScreen)}
                  title={fullScreen ? "Exit full screen" : "Full screen"}
                >
                  {fullScreen ? "↙ Exit" : "⛶ Full Screen"}
                </button>

                <button
                  className="aqua-close-button"
                  onClick={closeAssistant}
                  aria-label="Close AQUA"
                  title="Close"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="aqua-chat-container">
              <AquaChat
                className={className}
                subject={subject}
                compact={!fullScreen}
              />
            </div>

            <div className="aqua-security-label">
              <span>◆</span> Study-focused AI · Safe & Secure
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
