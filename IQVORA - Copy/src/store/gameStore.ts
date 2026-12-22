
import { create } from "zustand";
import { persist } from "zustand/middleware";

type QuestPeriod = "daily" | "weekly" | "monthly";

interface GameState {
  xp: number;
  level: number;
  claimedQuests: string[];

  studyMinutes: number;
  dailyStudyMinutes: number;
  weeklyStudyMinutes: number;
  monthlyStudyMinutes: number;

  completedSessions: number;
  dailyCompletedSessions: number;
  weeklyCompletedSessions: number;
  monthlyCompletedSessions: number;

  lastStudyDate: string | null;
  lastStudyWeek: string | null;
  lastStudyMonth: string | null;
  currentStreak: number;

  addXP: (amount: number) => void;
  claimQuest: (questId: string, reward: number) => void;
  addStudySession: (minutes: number) => void;
}

const calculateLevel = (xp: number) => Math.floor(xp / 500) + 1;

const formatDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getToday = () => formatDate(new Date());

const getYesterday = () => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return formatDate(yesterday);
};

// Monday-based weekly period.
const getCurrentWeek = () => {
  const date = new Date();
  const day = date.getDay();
  const daysSinceMonday = (day + 6) % 7;

  date.setDate(date.getDate() - daysSinceMonday);

  return formatDate(date);
};

const getCurrentMonth = () => {
  const date = new Date();

  return `${date.getFullYear()}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}`;
};

// Use these IDs when creating quests in App.tsx.
// Example: daily-${getQuestPeriodKey("daily")}-focus
export const getQuestPeriodKey = (period: QuestPeriod) => {
  if (period === "daily") return getToday();
  if (period === "weekly") return getCurrentWeek();

  return getCurrentMonth();
};

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      xp: 2450,
      level: calculateLevel(2450),
      claimedQuests: [],

      studyMinutes: 0,

      dailyStudyMinutes: 0,
      weeklyStudyMinutes: 0,
      monthlyStudyMinutes: 0,

      completedSessions: 0,

      dailyCompletedSessions: 0,
      weeklyCompletedSessions: 0,
      monthlyCompletedSessions: 0,

      lastStudyDate: null,
      lastStudyWeek: null,
      lastStudyMonth: null,

      currentStreak: 0,

      addXP: (amount) =>
        set((state) => {
          if (!Number.isFinite(amount) || amount <= 0) {
            return state;
          }

          const newXP = state.xp + amount;

          return {
            xp: newXP,
            level: calculateLevel(newXP),
          };
        }),

      claimQuest: (questId, reward) =>
        set((state) => {
          if (
            !questId ||
            state.claimedQuests.includes(questId) ||
            !Number.isFinite(reward) ||
            reward <= 0
          ) {
            return state;
          }

          const newXP = state.xp + reward;

          return {
            xp: newXP,
            level: calculateLevel(newXP),
            claimedQuests: [...state.claimedQuests, questId],
          };
        }),

      addStudySession: (minutes) =>
        set((state) => {
          if (!Number.isFinite(minutes) || minutes <= 0) {
            return state;
          }

          const today = getToday();
          const yesterday = getYesterday();
          const currentWeek = getCurrentWeek();
          const currentMonth = getCurrentMonth();

          const isNewDay = state.lastStudyDate !== today;
          const isNewWeek = state.lastStudyWeek !== currentWeek;
          const isNewMonth = state.lastStudyMonth !== currentMonth;

          let newStreak = state.currentStreak;

          if (isNewDay) {
            newStreak =
              state.lastStudyDate === yesterday
                ? state.currentStreak + 1
                : 1;
          }

          const newXP = state.xp + 25;

          return {
            xp: newXP,
            level: calculateLevel(newXP),

            studyMinutes: state.studyMinutes + minutes,

            dailyStudyMinutes: isNewDay
              ? minutes
              : state.dailyStudyMinutes + minutes,

            weeklyStudyMinutes: isNewWeek
              ? minutes
              : state.weeklyStudyMinutes + minutes,

            monthlyStudyMinutes: isNewMonth
              ? minutes
              : state.monthlyStudyMinutes + minutes,

            completedSessions: state.completedSessions + 1,

            dailyCompletedSessions: isNewDay
              ? 1
              : state.dailyCompletedSessions + 1,

            weeklyCompletedSessions: isNewWeek
              ? 1
              : state.weeklyCompletedSessions + 1,

            monthlyCompletedSessions: isNewMonth
              ? 1
              : state.monthlyCompletedSessions + 1,

            lastStudyDate: today,
            lastStudyWeek: currentWeek,
            lastStudyMonth: currentMonth,

            currentStreak: newStreak,
          };
        }),
    }),
    {
      name: "iqvora-game-data",
      version: 2,

      // Keep old saved data compatible with the new quest system.
      migrate: (persistedState: unknown) => {
        const oldState = (persistedState ?? {}) as Partial<GameState>;

        return {
          ...oldState,
          weeklyStudyMinutes: oldState.weeklyStudyMinutes ?? 0,
          monthlyStudyMinutes: oldState.monthlyStudyMinutes ?? 0,
          dailyCompletedSessions:
            oldState.dailyCompletedSessions ?? 0,
          weeklyCompletedSessions:
            oldState.weeklyCompletedSessions ?? 0,
          monthlyCompletedSessions:
            oldState.monthlyCompletedSessions ?? 0,
          lastStudyWeek: oldState.lastStudyWeek ?? null,
          lastStudyMonth: oldState.lastStudyMonth ?? null,
          claimedQuests: oldState.claimedQuests ?? [],
        } as GameState;
      },
    }
  )
);
