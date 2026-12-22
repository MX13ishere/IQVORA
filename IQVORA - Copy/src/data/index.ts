
import type {
  ClassCurriculum,
  ChapterContent,
  Subject,
} from "./types";

// CURRICULUM
import class9 from "./curriculum/class9";
import class10 from "./curriculum/class10";
import class11 from "./curriculum/class11";
import class12 from "./curriculum/class12";

// CLASS 9
import class9AI from "./chapters/class9/ai";
import class9English from "./chapters/class9/english";
import class9IT from "./chapters/class9/it";
import class9Math from "./chapters/class9/mathematics";
import class9Science from "./chapters/class9/science";
import class9SocialScience from "./chapters/class9/socialScience";

// CLASS 10
import class10AI from "./chapters/class10/ai";
import class10English from "./chapters/class10/english";
import class10IT from "./chapters/class10/it";
import class10Math from "./chapters/class10/mathematics";
import class10Science from "./chapters/class10/science";
import class10SocialScience from "./chapters/class10/socialScience";

// CLASS 11
import class11Biology from "./chapters/class11/biology";
import class11Chemistry from "./chapters/class11/chemistry";
import class11ComputerScience from "./chapters/class11/computerScience";
import class11English from "./chapters/class11/english";
import class11Math from "./chapters/class11/mathematics";
import class11Physics from "./chapters/class11/physics";

// CLASS 12
import class12Biology from "./chapters/class12/biology";
import class12Chemistry from "./chapters/class12/chemistry";
import class12ComputerScience from "./chapters/class12/computerScience";
import class12English from "./chapters/class12/english";
import class12Math from "./chapters/class12/mathematics";
import class12Physics from "./chapters/class12/physics";

export const curriculums: ClassCurriculum[] = [
  class9,
  class10,
  class11,
  class12,
];

export const chapterData = {
  "class-9": {
    ai: class9AI,
    english: class9English,
    it: class9IT,
    mathematics: class9Math,
    science: class9Science,
    "social-science": class9SocialScience,
  },

  class10: {
    ai: class10AI,
    english: class10English,
    it: class10IT,
    mathematics: class10Math,
    science: class10Science,
    socialScience: class10SocialScience,
  },

  "class-11": {
    biology: class11Biology,
    chemistry: class11Chemistry,
    "computer-science": class11ComputerScience,
    english: class11English,
    mathematics: class11Math,
    physics: class11Physics,
  },

  "class-12": {
    biology: class12Biology,
    chemistry: class12Chemistry,
    "computer-science": class12ComputerScience,
    english: class12English,
    mathematics: class12Math,
    physics: class12Physics,
  },
} satisfies Record<string, Record<string, ChapterContent[]>>;

type ClassId = keyof typeof chapterData;

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getSubjectKey(subjectId: string): string {
  const aliases: Record<string, string> = {
    "artificial-intelligence": "ai",
    "information-technology": "it",
    "computer-science": "computer-science",
  };

  return aliases[subjectId] ?? subjectId;
}

function getSubjectData(
  classId: string,
  subjectId: string
): ChapterContent[] {
  if (!Object.prototype.hasOwnProperty.call(chapterData, classId)) {
    return [];
  }

  const classKey = classId as ClassId;
  const subjects = chapterData[classKey] as Record<
    string,
    ChapterContent[]
  >;

  return subjects[getSubjectKey(subjectId)] ?? [];
}

export function getCurriculum(
  classId: string
): ClassCurriculum | undefined {
  return curriculums.find((item) => item.id === classId);
}

export function getSubjects(classId: string): Subject[] {
  return getCurriculum(classId)?.subjects ?? [];
}

export function getChapterContent(
  classId: string,
  subjectId: string,
  chapterId: string,
  chapterTitle?: string
): ChapterContent | undefined {
  const content = getSubjectData(classId, subjectId);

  const exactMatch = content.find(
    (chapter) => chapter.id === chapterId
  );

  if (exactMatch) return exactMatch;

  if (chapterTitle) {
    return content.find(
      (chapter) =>
        normalize(chapter.title) === normalize(chapterTitle)
    );
  }

  return undefined;
}

export function getAllChapterContent(
  classId: string,
  subjectId: string
): ChapterContent[] {
  return getSubjectData(classId, subjectId);
}

export function getMissingChapters(
  classId: string
): {
  subject: string;
  chapter: string;
  chapterId: string;
}[] {
  const curriculum = getCurriculum(classId);

  if (!curriculum) return [];

  const missing: {
    subject: string;
    chapter: string;
    chapterId: string;
  }[] = [];

  for (const subject of curriculum.subjects) {
    for (const chapter of subject.chapters) {
      const content = getChapterContent(
        classId,
        subject.id,
        chapter.id,
        chapter.title
      );

      if (!content) {
        missing.push({
          subject: subject.name,
          chapter: chapter.title,
          chapterId: chapter.id,
        });
      }
    }
  }

  return missing;
}

export default curriculums;
