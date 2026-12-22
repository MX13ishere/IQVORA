
import { useEffect, useMemo, useState } from "react";
import {
  getChapterContent,
  getCurriculum,
} from "../data";
import type { ChapterContent } from "../data/types";

type LearningScreen =
  | "EXPLANATION"
  | "QUESTION BANK"
  | "EXAM QUESTIONS";

interface LearningPageProps {
  screen: LearningScreen;
  defaultClass: string;
  defaultSubject: string;
}

const classOptions = [
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
];

const classIds: Record<string, string> = {
  "Class 9": "class-9",
  "Class 10": "class10",
  "Class 11": "class-11",
  "Class 12": "class-12",
};

const screenInfo = {
  EXPLANATION: {
    eyebrow: "CONCEPT LEARNING",
    title: "Understand everything.",
    description: "Explore detailed chapter explanations and study notes.",
  },
  "QUESTION BANK": {
    eyebrow: "PRACTICE CENTRE",
    title: "Practice with purpose.",
    description: "Test your understanding with chapter-wise questions.",
  },
  "EXAM QUESTIONS": {
    eyebrow: "EXAM PREPARATION",
    title: "Prepare strategically.",
    description: "Focus on long-answer and case-based questions.",
  },
};

export default function LearningPage({
  screen,
  defaultClass,
  defaultSubject,
}: LearningPageProps) {
  const [selectedClass, setSelectedClass] = useState(defaultClass);
  const [selectedSubjectId, setSelectedSubjectId] = useState("");
  const [selectedChapterId, setSelectedChapterId] = useState("");

  const curriculum = getCurriculum(classIds[selectedClass] ?? "");

  const subjects = curriculum?.subjects ?? [];

  const selectedSubject = subjects.find(
    (subject) => subject.id === selectedSubjectId
  );

  const chapters = selectedSubject?.chapters ?? [];

  const selectedChapter = chapters.find(
    (chapter) => chapter.id === selectedChapterId
  );

  const chapterContent = useMemo<ChapterContent | undefined>(() => {
    if (!curriculum || !selectedSubject || !selectedChapter) {
      return undefined;
    }

    return getChapterContent(
      curriculum.id,
      selectedSubject.id,
      selectedChapter.id,
      selectedChapter.title
    );
  }, [
    curriculum,
    selectedSubject,
    selectedChapter,
  ]);

  useEffect(() => {
    const defaultCurriculum = getCurriculum(
      classIds[defaultClass] ?? ""
    );

    const defaultSubjectData = defaultCurriculum?.subjects.find(
      (subject) => subject.name === defaultSubject
    );

    setSelectedSubjectId(
      defaultSubjectData?.id ??
      defaultCurriculum?.subjects[0]?.id ??
      ""
    );

    setSelectedChapterId(
      defaultSubjectData?.chapters[0]?.id ??
      defaultCurriculum?.subjects[0]?.chapters[0]?.id ??
      ""
    );
  }, [defaultClass, defaultSubject]);

  useEffect(() => {
    if (!subjects.some((subject) => subject.id === selectedSubjectId)) {
      const firstSubject = subjects[0];

      setSelectedSubjectId(firstSubject?.id ?? "");
      setSelectedChapterId(firstSubject?.chapters[0]?.id ?? "");
    }
  }, [selectedClass, subjects, selectedSubjectId]);

  useEffect(() => {
    if (!chapters.some((chapter) => chapter.id === selectedChapterId)) {
      setSelectedChapterId(chapters[0]?.id ?? "");
    }
  }, [selectedSubjectId, chapters, selectedChapterId]);

  const handleClassChange = (value: string) => {
    const nextCurriculum = getCurriculum(classIds[value] ?? "");
    const firstSubject = nextCurriculum?.subjects[0];

    setSelectedClass(value);
    setSelectedSubjectId(firstSubject?.id ?? "");
    setSelectedChapterId(firstSubject?.chapters[0]?.id ?? "");
  };

  const handleSubjectChange = (value: string) => {
    const nextSubject = subjects.find(
      (subject) => subject.id === value
    );

    setSelectedSubjectId(value);
    setSelectedChapterId(nextSubject?.chapters[0]?.id ?? "");
  };

  const info = screenInfo[screen];

  const examQuestions =
    chapterContent?.questions.filter(
      (question) =>
        question.type === "Long Answer" ||
        question.type === "Case Based"
    ) ?? [];

  const visibleQuestions =
    screen === "EXAM QUESTIONS"
      ? examQuestions.length > 0
        ? examQuestions
        : chapterContent?.questions ?? []
      : chapterContent?.questions ?? [];

  return (
    <section className="content">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{info.eyebrow}</span>
          <h2>{info.title}</h2>
          <p>{info.description}</p>
        </div>
      </div>

      <div className="iq-learning-panel">
        <div className="iq-learning-selectors">
          <label>
            <span>SELECT CLASS</span>
            <select
              value={selectedClass}
              onChange={(event) =>
                handleClassChange(event.target.value)
              }
            >
              {classOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>SELECT SUBJECT</span>
            <select
              value={selectedSubjectId}
              onChange={(event) =>
                handleSubjectChange(event.target.value)
              }
            >
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>SELECT CHAPTER</span>
            <select
              value={selectedChapterId}
              onChange={(event) =>
                setSelectedChapterId(event.target.value)
              }
            >
              {chapters.map((chapter) => (
                <option key={chapter.id} value={chapter.id}>
                  {chapter.title}
                </option>
              ))}
            </select>
          </label>
        </div>

        {!selectedChapter ? (
          <div className="iq-library-placeholder">
            <h3>No chapters available</h3>
            <p>This subject currently has no chapters.</p>
          </div>
        ) : !chapterContent ? (
          <div className="iq-library-placeholder">
            <span className="iq-library-icon">✧</span>
            <h3>{selectedChapter.title}</h3>
            <p>
              Chapter information is available in the curriculum,
              but its study content has not been connected yet.
            </p>
            <span className="iq-library-status">
              CONTENT NOT AVAILABLE
            </span>
          </div>
        ) : (
          <div className="iq-chapter-content">
            <div className="iq-chapter-heading">
              <span className="eyebrow">
                {selectedClass.toUpperCase()} ·{" "}
                {selectedSubject?.name.toUpperCase()}
              </span>
              <h2>{chapterContent.title}</h2>
              <p>{chapterContent.introduction}</p>
            </div>

            {screen === "EXPLANATION" && (
              <div className="iq-notes-list">
                {chapterContent.notes.map((note, index) => (
                  <article
                    className="iq-study-note"
                    key={note.id}
                  >
                    <span className="eyebrow">
                      STUDY NOTE {index + 1}
                    </span>

                    <h3>{note.title}</h3>
                    <p>{note.content}</p>

                    {note.keyPoints.length > 0 && (
                      <div className="iq-key-points">
                        <strong>KEY POINTS</strong>
                        <ul>
                          {note.keyPoints.map((point, pointIndex) => (
                            <li key={pointIndex}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                ))}

                {chapterContent.notes.length === 0 && (
                  <p>No study notes have been added yet.</p>
                )}
              </div>
            )}

            {(screen === "QUESTION BANK" ||
              screen === "EXAM QUESTIONS") && (
              <div className="iq-questions-list">
                <div className="iq-question-summary">
                  <span className="eyebrow">
                    {screen === "EXAM QUESTIONS"
                      ? "EXAM PRACTICE"
                      : "CHAPTER PRACTICE"}
                  </span>

                  <h3>
                    {visibleQuestions.length} questions available
                  </h3>
                </div>

                {visibleQuestions.map((question, index) => (
                  <article
                    className="iq-study-question"
                    key={question.id}
                  >
                    <div className="iq-question-meta">
                      <span>
                        QUESTION {index + 1}
                      </span>
                      <span>{question.type}</span>
                      <span>{question.marks} MARKS</span>
                    </div>

                    <h3>{question.question}</h3>

                    <details>
                      <summary>View answer</summary>

                      <div className="iq-answer-content">
                        <strong>Answer</strong>
                        <p>{question.answer}</p>

                        {question.explanation && (
                          <>
                            <strong>Explanation</strong>
                            <p>{question.explanation}</p>
                          </>
                        )}
                      </div>
                    </details>
                  </article>
                ))}

                {visibleQuestions.length === 0 && (
                  <p>No questions have been added to this chapter yet.</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
