
import { useEffect, useRef, useState } from "react";
import { useGameStore } from "../store/gameStore";
import "./StudyTimer.css";

const SESSION_LENGTH = 25 * 60;
const SESSION_MINUTES = 25;

export default function StudyTimer() {
  const [seconds, setSeconds] = useState(SESSION_LENGTH);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);

  const completionRecorded = useRef(false);

  const addStudySession = useGameStore(
    (state) => state.addStudySession
  );

  useEffect(() => {
    if (!running) return;

    const timer = window.setInterval(() => {
      setSeconds((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (
      seconds === 0 &&
      running &&
      !completionRecorded.current
    ) {
      completionRecorded.current = true;

      setRunning(false);
      setCompleted(true);

      addStudySession(SESSION_MINUTES);
    }
  }, [seconds, running, addStudySession]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const progress =
    ((SESSION_LENGTH - seconds) / SESSION_LENGTH) * 100;

  function startPauseTimer() {
    if (running) {
      setRunning(false);
      return;
    }

    if (seconds === 0) {
      setSeconds(SESSION_LENGTH);
    }

    completionRecorded.current = false;
    setCompleted(false);
    setRunning(true);
  }

  function resetTimer() {
    setRunning(false);
    setCompleted(false);
    completionRecorded.current = false;
    setSeconds(SESSION_LENGTH);
  }

  const status = completed
    ? "✓ SESSION COMPLETE"
    : running
      ? "● FOCUSING"
      : seconds !== SESSION_LENGTH
        ? "Ⅱ PAUSED"
        : "○ READY";

  return (
    <section className="study-timer panel">
      <div className="timer-heading">
        <div>
          <span className="eyebrow">FOCUS MODE</span>
          <h2>STUDY SESSION</h2>
          <p>
            {completed
              ? "Excellent work. Your progress has been recorded."
              : "One session. One goal. Full concentration."}
          </p>
        </div>

        <span
          className="timer-status"
          role="status"
          aria-live="polite"
        >
          {status}
        </span>
      </div>

      <div
        className="timer-display"
        role="timer"
        aria-label={`${minutes} minutes and ${remainingSeconds} seconds remaining`}
      >
        {String(minutes).padStart(2, "0")}:
        {String(remainingSeconds).padStart(2, "0")}
      </div>

      <div
        className="timer-track"
        role="progressbar"
        aria-label="Study session progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div style={{ width: `${progress}%` }} />
      </div>

      <div className="timer-actions">
        <button
          type="button"
          className="timer-primary"
          onClick={startPauseTimer}
        >
          {running
            ? "PAUSE SESSION"
            : completed
              ? "START AGAIN"
              : "START FOCUS"}
        </button>

        <button
          type="button"
          className="timer-reset"
          onClick={resetTimer}
        >
          RESET
        </button>
      </div>

      <div className="timer-footer">
        <span>◷ 25 MINUTES</span>
        <span>
          ✦ +25 XP ON COMPLETION
        </span>
      </div>
    </section>
  );
}
