
import {
  Component,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
  type MouseEvent as ReactMouseEvent,
} from "react";
import type { User } from "@supabase/supabase-js";

import StudyTimer from "./components/StudyTimer";
import AquaChat from "./components/aqua/AquaChat";
import AquaAssistant from "./components/aqua/AquaAssistant";
import LearningPage from "./components/LearningPage";
import AuthScreen from "./components/auth/AuthScreen";
import {
  useGameStore,
  getQuestPeriodKey,
} from "./store/gameStore";
import { supabase } from "./lib/supabase";
import type { ClassCurriculum } from "./data/types";
import { class9 } from "./data/curriculum/class9";
import class10 from "./data/curriculum/class10";
import { class11 } from "./data/curriculum/class11";
import { class12 } from "./data/curriculum/class12";
import "./App.css";

/* =====================================================
   CURRICULUM SOURCE
===================================================== */

const curriculaByClass: Record<string, ClassCurriculum> = {
  "Class 9": class9,
  "Class 10": class10,
  "Class 11": class11,
  "Class 12": class12,
};

const classOptions = Object.keys(curriculaByClass);

const getSubjectsForClass = (className: string): string[] => {
  return (
    curriculaByClass[className]?.subjects.map((subject) => subject.name) ?? []
  );
};

/* =====================================================
   TYPES
===================================================== */

type Screen =
  | "Dashboard"
  | "Study Room"
  | "EXPLANATION"
  | "QUESTION BANK"
  | "EXAM QUESTIONS"
  | "Quests"
  | "Leaderboard"
  | "Friends"
  | "Profile"
  | "Settings"
  | "AQUA";

type QuestPeriod = "daily" | "weekly" | "monthly";
type ThemeMode = "dark" | "light" | "system";

interface IQVORASettings {
  theme: ThemeMode;
  dailyGoal: number;
  defaultClass: string;
  defaultSubject: string;
  studyReminders: boolean;
  questNotifications: boolean;
  soundEffects: boolean;
  reduceMotion: boolean;
}

interface Quest {
  id: string;
  title: string;
  description: string;
  reward: number;
  icon: string;
  target: number;
  metric: "minutes" | "sessions";
}

const DEFAULT_SETTINGS: IQVORASettings = {
  theme: "dark",
  dailyGoal: 120,
  defaultClass: "Class 10",
  defaultSubject: "Science",
  studyReminders: true,
  questNotifications: true,
  soundEffects: true,
  reduceMotion: false,
};

const AVATAR_COLORS = [
  { name: "Electric Blue", value: "#5B9CFF" },
  { name: "Royal Violet", value: "#A78BFA" },
  { name: "Emerald", value: "#50DFBA" },
  { name: "Sunset Orange", value: "#FFB86B" },
  { name: "Rose", value: "#FF7F9D" },
  { name: "Cyan", value: "#55C9E8" },
  { name: "Lavender", value: "#E5A5FF" },
  { name: "Golden", value: "#F0CF69" },
];

const DEFAULT_AVATAR_COLOR = AVATAR_COLORS[0].value;

const navigation: {
  label: Screen;
  icon: string;
  section: string;
}[] = [
  { label: "Dashboard", icon: "◈", section: "MAIN" },
  { label: "Study Room", icon: "◷", section: "MAIN" },
  { label: "EXPLANATION", icon: "▤", section: "LEARNING" },
  { label: "QUESTION BANK", icon: "▦", section: "LEARNING" },
  { label: "EXAM QUESTIONS", icon: "✧", section: "LEARNING" },
  { label: "AQUA", icon: "🤖", section: "LEARNING" },
  { label: "Quests", icon: "⚑", section: "GAMIFICATION" },
  { label: "Leaderboard", icon: "♛", section: "GAMIFICATION" },
  { label: "Friends", icon: "♧", section: "SOCIAL" },
  { label: "Profile", icon: "◎", section: "ACCOUNT" },
  { label: "Settings", icon: "⚙", section: "ACCOUNT" },
];

const questDefinitions: Record<QuestPeriod, Quest[]> = {
  daily: [
    {
      id: "deep-focus",
      title: "Deep Focus",
      description: "Complete 25 minutes of focused study.",
      reward: 50,
      icon: "◷",
      target: 25,
      metric: "minutes",
    },
    {
      id: "study-session",
      title: "Session Starter",
      description: "Complete one study session today.",
      reward: 40,
      icon: "✦",
      target: 1,
      metric: "sessions",
    },
    {
      id: "daily-grind",
      title: "Daily Grind",
      description: "Reach 60 minutes of study today.",
      reward: 75,
      icon: "⚑",
      target: 60,
      metric: "minutes",
    },
  ],
  weekly: [
    {
      id: "weekly-focus",
      title: "Focus Machine",
      description: "Study for 180 minutes this week.",
      reward: 150,
      icon: "◷",
      target: 180,
      metric: "minutes",
    },
    {
      id: "weekly-sessions",
      title: "Consistency Builder",
      description: "Complete 5 study sessions this week.",
      reward: 125,
      icon: "✦",
      target: 5,
      metric: "sessions",
    },
    {
      id: "weekly-marathon",
      title: "Knowledge Marathon",
      description: "Reach 300 study minutes this week.",
      reward: 200,
      icon: "⚑",
      target: 300,
      metric: "minutes",
    },
  ],
  monthly: [
    {
      id: "monthly-focus",
      title: "Focus Legend",
      description: "Study for 900 minutes this month.",
      reward: 400,
      icon: "◷",
      target: 900,
      metric: "minutes",
    },
    {
      id: "monthly-sessions",
      title: "Learning Machine",
      description: "Complete 20 study sessions this month.",
      reward: 350,
      icon: "✦",
      target: 20,
      metric: "sessions",
    },
    {
      id: "monthly-marathon",
      title: "Monthly Champion",
      description: "Reach 1500 study minutes this month.",
      reward: 600,
      icon: "⚑",
      target: 1500,
      metric: "minutes",
    },
  ],
};

const periodLabels: Record<QuestPeriod, string> = {
  daily: "DAILY QUEST",
  weekly: "WEEKLY QUEST",
  monthly: "MONTHLY QUEST",
};

/* =====================================================
   SETTINGS HELPERS
===================================================== */

function loadSettings(userId: string): IQVORASettings {
  try {
    const saved = localStorage.getItem(`iqvora:settings:${userId}`);
    if (!saved) return DEFAULT_SETTINGS;

    const parsed = JSON.parse(saved) as Partial<IQVORASettings>;

    const theme: ThemeMode =
      parsed.theme === "light" || parsed.theme === "system"
        ? parsed.theme
        : "dark";

    const selectedClass =
      typeof parsed.defaultClass === "string" &&
      curriculaByClass[parsed.defaultClass]
        ? parsed.defaultClass
        : DEFAULT_SETTINGS.defaultClass;

    const availableSubjects = getSubjectsForClass(selectedClass);

    const savedSubject =
      typeof parsed.defaultSubject === "string" &&
      availableSubjects.includes(parsed.defaultSubject)
        ? parsed.defaultSubject
        : availableSubjects[0] ?? "";

    return {
      theme,
      dailyGoal:
        typeof parsed.dailyGoal === "number" &&
        [30, 60, 90, 120, 180, 240, 300].includes(parsed.dailyGoal)
          ? parsed.dailyGoal
          : DEFAULT_SETTINGS.dailyGoal,
      defaultClass: selectedClass,
      defaultSubject: savedSubject,
      studyReminders: parsed.studyReminders ?? true,
      questNotifications: parsed.questNotifications ?? true,
      soundEffects: parsed.soundEffects ?? true,
      reduceMotion: parsed.reduceMotion ?? false,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function getQuestId(period: QuestPeriod, questId: string) {
  return `${period}-${getQuestPeriodKey(period)}-${questId}`;
}

function getQuestProgress(
  quest: Quest,
  period: QuestPeriod,
  stats: {
    dailyStudyMinutes: number;
    weeklyStudyMinutes: number;
    monthlyStudyMinutes: number;
    dailyCompletedSessions: number;
    weeklyCompletedSessions: number;
    monthlyCompletedSessions: number;
  }
) {
  if (quest.metric === "minutes") {
    if (period === "daily") return stats.dailyStudyMinutes;
    if (period === "weekly") return stats.weeklyStudyMinutes;
    return stats.monthlyStudyMinutes;
  }

  if (period === "daily") return stats.dailyCompletedSessions;
  if (period === "weekly") return stats.weeklyCompletedSessions;
  return stats.monthlyCompletedSessions;
}

/* =====================================================
   MAGNETIC BUTTON
===================================================== */

function MagneticButton({
  children,
  className = "",
  onClick,
  disabled = false,
  title,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  title?: string;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (
    event: ReactMouseEvent<HTMLButtonElement>
  ) => {
    if (disabled || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    button.style.transform =
      `translate3d(${x * 0.13}px, ${y * 0.13}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (buttonRef.current) {
      buttonRef.current.style.transform = "";
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      className={`iq-magnetic-button ${className}`}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      disabled={disabled}
      title={title}
    >
      <span className="iq-magnetic-label">{children}</span>
    </button>
  );
}

/* =====================================================
   ERROR BOUNDARY
===================================================== */

class AppErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("IQVORA application error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="iq-error-screen">
          <div className="iq-error-card">
            <span className="eyebrow">IQVORA ERROR 500</span>
            <h1>Something went wrong.</h1>
            <p>
              IQVORA encountered an unexpected problem.
              You can reload the application to try again.
            </p>
            <button
              className="iq-primary-button"
              onClick={() => window.location.reload()}
            >
              Reload application
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

/* =====================================================
   MAIN APPLICATION
===================================================== */

function AppContent() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [screen, setScreen] = useState<Screen>("Dashboard");
  const [search, setSearch] = useState("");
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [avatarColor, setAvatarColor] = useState(DEFAULT_AVATAR_COLOR);
  const [questPeriod, setQuestPeriod] = useState<QuestPeriod>("daily");

  const [settings, setSettings] =
    useState<IQVORASettings>(DEFAULT_SETTINGS);

  const [systemDark, setSystemDark] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
  );

  const [settingsMessage, setSettingsMessage] = useState("");

  const darkMode =
    settings.theme === "dark" ||
    (settings.theme === "system" && systemDark);

  const {
    xp,
    level,
    claimedQuests,
    studyMinutes,
    dailyStudyMinutes,
    weeklyStudyMinutes,
    monthlyStudyMinutes,
    completedSessions,
    dailyCompletedSessions,
    weeklyCompletedSessions,
    monthlyCompletedSessions,
    currentStreak,
    claimQuest,
  } = useGameStore();

  const questStats = {
    dailyStudyMinutes,
    weeklyStudyMinutes,
    monthlyStudyMinutes,
    dailyCompletedSessions,
    weeklyCompletedSessions,
    monthlyCompletedSessions,
  };

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = (event: MediaQueryListEvent) => {
      setSystemDark(event.matches);
    };

    setSystemDark(media.matches);
    media.addEventListener("change", handleChange);

    return () => media.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (!user) {
      setSettings(DEFAULT_SETTINGS);
      return;
    }

    setSettings(loadSettings(user.id));
  }, [user?.id]);

  useEffect(() => {
    if (!user) return;

    try {
      localStorage.setItem(
        `iqvora:settings:${user.id}`,
        JSON.stringify(settings)
      );
    } catch (error) {
      console.error("Could not save IQVORA settings:", error);
    }
  }, [settings, user?.id]);

  const updateSetting = <K extends keyof IQVORASettings>(
    key: K,
    value: IQVORASettings[K]
  ) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
    setSettingsMessage("Settings updated and saved automatically.");
  };

  const handleClassChange = (value: string) => {
    const available = getSubjectsForClass(value);

    setSettings((previous) => ({
      ...previous,
      defaultClass: value,
      defaultSubject: available[0] ?? "",
    }));

    setSettingsMessage("Default class updated.");
  };

  useEffect(() => {
    if (!user) {
      setAvatarColor(DEFAULT_AVATAR_COLOR);
      return;
    }

    const storageKey = `iqvora:avatar-color:${user.id}`;

    try {
      const savedColor = localStorage.getItem(storageKey);
      const validColor = AVATAR_COLORS.some(
        (preset) => preset.value === savedColor
      );

      setAvatarColor(
        validColor && savedColor ? savedColor : DEFAULT_AVATAR_COLOR
      );
    } catch (error) {
      console.error("Could not load avatar colour:", error);
      setAvatarColor(DEFAULT_AVATAR_COLOR);
    }
  }, [user?.id]);

  const selectAvatarColor = (color: string) => {
    if (!user) return;

    setAvatarColor(color);

    try {
      localStorage.setItem(`iqvora:avatar-color:${user.id}`, color);
    } catch (error) {
      console.error("Could not save avatar colour:", error);
    }
  };

  useEffect(() => {
    let mounted = true;

    const loadSession = async () => {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) console.error("Session loading failed:", error);

      setUser(session?.user ?? null);
      setAuthLoading(false);
    };

    void loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) setUser(session?.user ?? null);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    if (logoutLoading) return;

    setLogoutLoading(true);

    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      setUser(null);
      setScreen("Dashboard");
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setLogoutLoading(false);
    }
  };

  const displayName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Student";

  const avatarInitial =
    displayName.trim().charAt(0).toUpperCase() || "S";

  const avatarStyle = {
    background: avatarColor,
    color: "#10182a",
    borderColor: `${avatarColor}88`,
  };

  const filteredNavigation = navigation.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  const navigate = (nextScreen: Screen) => {
    if (nextScreen === screen) return;
    setScreen(nextScreen);
    setSearch("");
  };

  if (authLoading) {
    return (
      <main className="iq-auth-loading">
        <h1>IQ<span>VORA</span></h1>
        <p>PREPARING YOUR LEARNING UNIVERSE...</p>
        <div className="loading-indicator" />
      </main>
    );
  }

  if (!user) return <AuthScreen />;

  /* =====================================================
     SETTINGS HELPERS
  ===================================================== */

  const exportData = () => {
    const exportObject = {
      application: "IQVORA",
      exportedAt: new Date().toISOString(),
      account: {
        email: user.email,
        displayName,
      },
      settings,
      studyStatistics: {
        xp,
        level,
        studyMinutes,
        dailyStudyMinutes,
        weeklyStudyMinutes,
        monthlyStudyMinutes,
        completedSessions,
        dailyCompletedSessions,
        weeklyCompletedSessions,
        monthlyCompletedSessions,
        currentStreak,
        claimedQuests,
      },
    };

    const blob = new Blob(
      [JSON.stringify(exportObject, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = url;
    anchor.download = "iqvora-data-export.json";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    URL.revokeObjectURL(url);
    setSettingsMessage("Your IQVORA data export has been created.");
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    setSettingsMessage("Settings restored to their default values.");
  };

  /* =====================================================
     QUEST CARD
  ===================================================== */

  const renderQuestCard = (
    quest: Quest,
    period: QuestPeriod
  ) => {
    const progress = getQuestProgress(quest, period, questStats);
    const percentage = Math.min(
      (progress / quest.target) * 100,
      100
    );

    const completed = progress >= quest.target;
    const questId = getQuestId(period, quest.id);
    const claimed = claimedQuests.includes(questId);

    return (
      <div className="quest" key={questId}>
        <span className="quest-icon">{quest.icon}</span>

        <div className="quest-info">
          <div className="quest-title-row">
            <b>{quest.title}</b>
            <span className="quest-category">
              {periodLabels[period]}
            </span>
          </div>

          <small>{quest.description}</small>

          <div
            style={{
              width: "100%",
              height: "7px",
              borderRadius: "20px",
              background: "rgba(128, 145, 180, 0.18)",
              overflow: "hidden",
              marginTop: "12px",
            }}
          >
            <div
              style={{
                width: `${percentage}%`,
                height: "100%",
                borderRadius: "20px",
                background: completed
                  ? "#50DFBA"
                  : "linear-gradient(90deg, #5B9CFF, #A78BFA)",
                transition: settings.reduceMotion
                  ? "none"
                  : "width 300ms ease",
              }}
            />
          </div>

          <small style={{ display: "block", marginTop: "7px" }}>
            {progress.toLocaleString()} / {quest.target.toLocaleString()}{" "}
            {quest.metric}
          </small>
        </div>

        <div className="quest-reward">
          <b>+{quest.reward} XP</b>
          <button
            type="button"
            disabled={!completed || claimed}
            onClick={() => claimQuest(questId, quest.reward)}
          >
            {claimed
              ? "Claimed ✓"
              : completed
                ? "Claim"
                : "In progress"}
          </button>
        </div>
      </div>
    );
  };

  /* =====================================================
     SETTINGS PAGE
  ===================================================== */

  const renderSettings = () => {
    const subjects = getSubjectsForClass(settings.defaultClass);

    const settingsCardStyle: React.CSSProperties = {
      padding: "22px",
      borderRadius: "16px",
      border: "1px solid var(--iq-border, rgba(128,145,180,0.2))",
      background: "var(--iq-panel, rgba(25,43,51,0.55))",
      marginBottom: "18px",
    };

    const rowStyle: React.CSSProperties = {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "18px",
      flexWrap: "wrap",
      padding: "15px 0",
      borderBottom: "1px solid rgba(128,145,180,0.12)",
    };

    const selectStyle: React.CSSProperties = {
      minWidth: "145px",
      maxWidth: "100%",
      padding: "10px 13px",
      borderRadius: "10px",
      border: "1px solid rgba(128,145,180,0.3)",
      background: "var(--iq-panel, #192b33)",
      color: "inherit",
      font: "inherit",
      cursor: "pointer",
    };

    const toggleStyle: React.CSSProperties = {
      width: "19px",
      height: "19px",
      accentColor: "#50DFBA",
      cursor: "pointer",
    };

    const renderToggle = (
      label: string,
      description: string,
      checked: boolean,
      onChange: (value: boolean) => void
    ) => (
      <div style={rowStyle}>
        <div style={{ flex: "1 1 220px" }}>
          <strong>{label}</strong>
          <p style={{ margin: "5px 0 0", opacity: 0.7, fontSize: "13px" }}>
            {description}
          </p>
        </div>
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          style={toggleStyle}
          aria-label={label}
        />
      </div>
    );

    return (
      <section className="content">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PERSONALISE YOUR EXPERIENCE</span>
            <h2>Settings & preferences.</h2>
            <p>Make IQVORA work the way you like.</p>
          </div>
        </div>

        <div style={settingsCardStyle}>
          <div className="panel-heading">
            <div>
              <span className="eyebrow">INTERFACE</span>
              <h2>Appearance</h2>
            </div>
            <span className="trophy">◐</span>
          </div>

          <div style={rowStyle}>
            <div>
              <strong>Theme mode</strong>
              <p style={{ opacity: 0.7, fontSize: "13px" }}>
                Choose your preferred interface appearance.
              </p>
            </div>

            <select
              style={selectStyle}
              value={settings.theme}
              onChange={(event) =>
                updateSetting("theme", event.target.value as ThemeMode)
              }
              aria-label="Theme mode"
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
              <option value="system">Follow system</option>
            </select>
          </div>

          <div style={{ ...rowStyle, borderBottom: "none" }}>
            <div>
              <strong>Current appearance</strong>
              <p style={{ opacity: 0.7, fontSize: "13px" }}>
                {settings.theme === "system"
                  ? `Following your device: ${darkMode ? "Dark" : "Light"}`
                  : `${darkMode ? "Dark" : "Light"} mode is active`}
              </p>
            </div>
            <span className="quest-category">
              {darkMode ? "☾ DARK" : "☼ LIGHT"}
            </span>
          </div>
        </div>

        <div style={settingsCardStyle}>
          <div className="panel-heading">
            <div>
              <span className="eyebrow">LEARNING</span>
              <h2>Study preferences</h2>
            </div>
            <span className="trophy">◷</span>
          </div>

          <div style={rowStyle}>
            <div>
              <strong>Daily study goal</strong>
              <p style={{ opacity: 0.7, fontSize: "13px" }}>
                Your personal daily study target.
              </p>
            </div>

            <select
              style={selectStyle}
              value={settings.dailyGoal}
              onChange={(event) =>
                updateSetting("dailyGoal", Number(event.target.value))
              }
              aria-label="Daily study goal"
            >
              {[30, 60, 90, 120, 180, 240, 300].map((minutes) => (
                <option key={minutes} value={minutes}>
                  {minutes} minutes
                </option>
              ))}
            </select>
          </div>

          <div style={rowStyle}>
            <div>
              <strong>Default class</strong>
              <p style={{ opacity: 0.7, fontSize: "13px" }}>
                Your preferred class in learning pages.
              </p>
            </div>

            <select
              style={selectStyle}
              value={settings.defaultClass}
              onChange={(event) => handleClassChange(event.target.value)}
              aria-label="Default class"
            >
              {classOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div style={{ ...rowStyle, borderBottom: "none" }}>
            <div>
              <strong>Default subject</strong>
              <p style={{ opacity: 0.7, fontSize: "13px" }}>
                Your preferred learning subject.
              </p>
            </div>

            <select
              style={selectStyle}
              value={settings.defaultSubject}
              onChange={(event) =>
                updateSetting("defaultSubject", event.target.value)
              }
              aria-label="Default subject"
            >
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={settingsCardStyle}>
          <div className="panel-heading">
            <div>
              <span className="eyebrow">PERSONAL PREFERENCES</span>
              <h2>Notifications & sounds</h2>
            </div>
            <span className="trophy">♬</span>
          </div>

          {renderToggle(
            "Study reminders",
            "Save your preference for study reminders.",
            settings.studyReminders,
            (value) => updateSetting("studyReminders", value)
          )}

          {renderToggle(
            "Quest notifications",
            "Save your preference for quest completion notifications.",
            settings.questNotifications,
            (value) => updateSetting("questNotifications", value)
          )}

          <div style={{ ...rowStyle, borderBottom: "none" }}>
            <div style={{ flex: "1 1 220px" }}>
              <strong>Sound effects</strong>
              <p style={{ margin: "5px 0 0", opacity: 0.7, fontSize: "13px" }}>
                Preference for interface sound effects.
              </p>
            </div>
            <input
              type="checkbox"
              checked={settings.soundEffects}
              onChange={(event) =>
                updateSetting("soundEffects", event.target.checked)
              }
              style={toggleStyle}
              aria-label="Sound effects"
            />
          </div>

          <p className="leaderboard-note">
            These are saved preferences. Actual push reminders and sound
            playback require notification and audio functionality to be
            connected separately.
          </p>
        </div>

        <div style={settingsCardStyle}>
          <div className="panel-heading">
            <div>
              <span className="eyebrow">COMFORT</span>
              <h2>Accessibility</h2>
            </div>
            <span className="trophy">◎</span>
          </div>

          <div style={{ ...rowStyle, borderBottom: "none" }}>
            <div style={{ flex: "1 1 220px" }}>
              <strong>Reduce motion</strong>
              <p style={{ margin: "5px 0 0", opacity: 0.7, fontSize: "13px" }}>
                Reduce selected interface animations and transitions.
              </p>
            </div>

            <input
              type="checkbox"
              checked={settings.reduceMotion}
              onChange={(event) =>
                updateSetting("reduceMotion", event.target.checked)
              }
              style={toggleStyle}
              aria-label="Reduce motion"
            />
          </div>
        </div>

        <div style={settingsCardStyle}>
          <div className="panel-heading">
            <div>
              <span className="eyebrow">YOUR INFORMATION</span>
              <h2>Data & account</h2>
            </div>
            <span className="trophy">▤</span>
          </div>

          <div style={rowStyle}>
            <div>
              <strong>Export your data</strong>
              <p style={{ opacity: 0.7, fontSize: "13px" }}>
                Download your current settings and study statistics.
              </p>
            </div>

            <button
              type="button"
              className="iq-primary-button"
              onClick={exportData}
            >
              ↓ Export JSON
            </button>
          </div>

          <div style={rowStyle}>
            <div>
              <strong>Reset preferences</strong>
              <p style={{ opacity: 0.7, fontSize: "13px" }}>
                Restore the default settings without deleting progress.
              </p>
            </div>

            <button
              type="button"
              className="view-all"
              onClick={resetSettings}
            >
              Restore defaults
            </button>
          </div>

          <div style={{ ...rowStyle, borderBottom: "none" }}>
            <div>
              <strong>Signed-in account</strong>
              <p style={{ opacity: 0.7, fontSize: "13px" }}>
                {user.email}
              </p>
            </div>

            <button
              type="button"
              className="view-all"
              onClick={() => navigate("Profile")}
            >
              View profile →
            </button>
          </div>
        </div>

        {settingsMessage && (
          <p className="auth-message" role="status">
            ✓ {settingsMessage}
          </p>
        )}
      </section>
    );
  };

  /* =====================================================
     DASHBOARD
  ===================================================== */

  const renderDashboard = () => (
    <section className="content">
      <div className="welcome">
        <div>
          <span className="eyebrow">YOUR PERSONAL SPACE</span>
          <h1>
            Welcome back, <span>{displayName.split(" ")[0]}.</span>
          </h1>
          <p>Small steps today. Big progress tomorrow.</p>
        </div>

        <div className="level-card">
          <span>YOUR CURRENT LEVEL</span>
          <h2>LVL {level}</h2>
          <div className="level-track">
            <div
              style={{
                width: `${Math.min(((xp % 500) / 500) * 100, 100)}%`,
              }}
            />
          </div>
          <small>{xp.toLocaleString()} TOTAL XP</small>
          <p className="level-next">
            {500 - (xp % 500)} XP until next level
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon green">✦</span>
          <small>TOTAL EXPERIENCE</small>
          <h2>{xp.toLocaleString()} <span>XP</span></h2>
          <p>Your earned experience</p>
        </div>

        <div className="stat-card">
          <span className="stat-icon blue">◷</span>
          <small>TOTAL STUDY TIME</small>
          <h2>{studyMinutes} <span>MIN</span></h2>
          <p>Total recorded minutes</p>
        </div>

        <div className="stat-card">
          <span className="stat-icon orange">⚑</span>
          <small>CURRENT STREAK</small>
          <h2>{currentStreak} <span>DAYS</span></h2>
          <p>Keep your momentum</p>
        </div>

        <div className="stat-card">
          <span className="stat-icon purple">✓</span>
          <small>COMPLETED SESSIONS</small>
          <h2>{completedSessions}</h2>
          <p>Completed study sessions</p>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">FOCUS MODE</span>
              <h2>Time to concentrate.</h2>
            </div>
            <span className="trophy">◷</span>
          </div>

          <p>
            Take a focused study session and build your daily consistency.
          </p>

          <MagneticButton
            className="iq-primary-button"
            onClick={() => navigate("Study Room")}
          >
            Open study room →
          </MagneticButton>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">TODAY</span>
              <h2>Your progress.</h2>
            </div>
            <span className="trophy">✧</span>
          </div>

          <div className="progress-info">
            <span>Study minutes today</span>
            <strong>{dailyStudyMinutes} min</strong>
          </div>

          <div className="level-track">
            <div
              style={{
                width: `${Math.min(
                  (dailyStudyMinutes / settings.dailyGoal) * 100,
                  100
                )}%`,
              }}
            />
          </div>

          <p>Daily goal: {settings.dailyGoal} minutes</p>
        </div>
      </div>

      <div className="section-heading">
        <div>
          <span className="eyebrow">DAILY CHALLENGES</span>
          <h2>Make today count.</h2>
        </div>

        <button
          className="view-all"
          onClick={() => navigate("Quests")}
        >
          View all quests →
        </button>
      </div>

      <div className="panel">
        <div className="quest-list">
          {questDefinitions.daily.slice(0, 2).map((quest) =>
            renderQuestCard(quest, "daily")
          )}
        </div>
      </div>
    </section>
  );

  /* =====================================================
     QUEST PAGE
  ===================================================== */

  const renderQuests = () => {
    const currentQuests = questDefinitions[questPeriod];

    const completedCount = currentQuests.filter((quest) => {
      const progress = getQuestProgress(quest, questPeriod, questStats);
      return progress >= quest.target;
    }).length;

    const claimedCount = currentQuests.filter((quest) =>
      claimedQuests.includes(getQuestId(questPeriod, quest.id))
    ).length;

    const totalRewards = currentQuests.reduce(
      (total, quest) => total + quest.reward,
      0
    );

    return (
      <section className="content">
        <div className="section-heading">
          <div>
            <span className="eyebrow">GAMIFICATION · QUEST HUB</span>
            <h2>Complete your quests.</h2>
            <p>
              Turn your study goals into achievements and earn XP.
            </p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon green">✓</span>
            <small>COMPLETED QUESTS</small>
            <h2>{completedCount} <span>/ 3</span></h2>
            <p>Current period</p>
          </div>

          <div className="stat-card">
            <span className="stat-icon blue">✦</span>
            <small>CLAIMED REWARDS</small>
            <h2>{claimedCount} <span>/ 3</span></h2>
            <p>Rewards collected</p>
          </div>

          <div className="stat-card">
            <span className="stat-icon purple">⚑</span>
            <small>AVAILABLE XP</small>
            <h2>{totalRewards}</h2>
            <p>Maximum rewards in this period</p>
          </div>
        </div>

        <div className="panel iq-quest-hub">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">YOUR CHALLENGES</span>
              <h2>Choose your quest period.</h2>
            </div>
            <span className="trophy">✧</span>
          </div>

          <div
            className="iq-quest-tabs"
            role="tablist"
            aria-label="Quest periods"
          >
            {(["daily", "weekly", "monthly"] as QuestPeriod[]).map(
              (period) => (
                <button
                  key={period}
                  type="button"
                  role="tab"
                  aria-selected={questPeriod === period}
                  className={questPeriod === period ? "active" : ""}
                  onClick={() => setQuestPeriod(period)}
                >
                  {period === "daily"
                    ? "☀ Daily"
                    : period === "weekly"
                      ? "◷ Weekly"
                      : "✧ Monthly"}
                </button>
              )
            )}
          </div>

          <div className="iq-quest-summary">
            <div>
              <strong>
                {questPeriod === "daily"
                  ? "Today's challenges"
                  : questPeriod === "weekly"
                    ? "This week's challenges"
                    : "This month's challenges"}
              </strong>
              <p>
                {questPeriod === "daily"
                  ? "Build a little momentum every day."
                  : questPeriod === "weekly"
                    ? "Stay consistent throughout the week."
                    : "Make meaningful progress over the month."}
              </p>
            </div>

            <span className="quest-category">
              {completedCount} / 3 COMPLETED
            </span>
          </div>

          <div className="quest-list">
            {currentQuests.map((quest) =>
              renderQuestCard(quest, questPeriod)
            )}
          </div>
        </div>

        <p className="leaderboard-note">
          Quest progress is based on study sessions recorded in IQVORA.
          Rewards are saved locally in this browser. Secure server-side
          verification has not yet been implemented.
        </p>
      </section>
    );
  };

  /* =====================================================
     OTHER PAGES
  ===================================================== */

  const renderLeaderboard = () => (
    <section className="content">
      <div className="section-heading">
        <div>
          <span className="eyebrow">COMMUNITY</span>
          <h2>Leaderboard.</h2>
          <p>See how the IQVORA community is progressing.</p>
        </div>
      </div>

      <div className="panel iq-library-placeholder">
        <span className="iq-library-icon">♛</span>
        <h3>Leaderboard coming soon.</h3>
        <p>
          A live leaderboard will be available after the
          secure user ranking database is connected.
        </p>
      </div>
    </section>
  );

  const renderFriends = () => (
    <section className="content">
      <div className="section-heading">
        <div>
          <span className="eyebrow">SOCIAL</span>
          <h2>Your study circle.</h2>
          <p>Connect with friends and learn together.</p>
        </div>
      </div>

      <div className="panel iq-library-placeholder">
        <span className="iq-library-icon">♧</span>
        <h3>Friends are coming soon.</h3>
        <p>
          Friend requests and student connections will be
          available after the social database is configured.
        </p>
      </div>
    </section>
  );

  const renderProfile = () => (
    <section className="content">
      <div className="section-heading">
        <div>
          <span className="eyebrow">ACCOUNT</span>
          <h2>Your profile.</h2>
          <p>Your learning identity in IQVORA.</p>
        </div>
      </div>

      <div className="iq-profile-panel">
        <div
          className="iq-profile-avatar"
          style={avatarStyle}
          aria-label={`Avatar showing ${avatarInitial}`}
        >
          {avatarInitial}
        </div>

        <h2>{displayName}</h2>
        <p className="profile-display-name">{user.email}</p>

        <span className="quest-category">LEVEL {level}</span>

        <div className="avatar-customizer">
          <h3>Choose your avatar colour</h3>
          <p>Pick a colour that represents you.</p>

          <div
            className="avatar-color-options"
            role="group"
            aria-label="Avatar colour presets"
          >
            {AVATAR_COLORS.map((preset) => (
              <button
                key={preset.value}
                type="button"
                className={`avatar-color-option ${
                  avatarColor === preset.value ? "is-selected" : ""
                }`}
                style={{ backgroundColor: preset.value }}
                onClick={() => selectAvatarColor(preset.value)}
                aria-label={preset.name}
                aria-pressed={avatarColor === preset.value}
                title={preset.name}
              >
                {avatarColor === preset.value && (
                  <span aria-hidden="true">✓</span>
                )}
              </button>
            ))}
          </div>

          <span className="avatar-color-name">
            {AVATAR_COLORS.find(
              (preset) => preset.value === avatarColor
            )?.name ?? "Electric Blue"}
          </span>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <small>TOTAL XP</small>
            <h2>{xp.toLocaleString()}</h2>
          </div>

          <div className="stat-card">
            <small>STUDY MINUTES</small>
            <h2>{studyMinutes}</h2>
          </div>

          <div className="stat-card">
            <small>DAY STREAK</small>
            <h2>{currentStreak}</h2>
          </div>
        </div>

        <MagneticButton
          className="iq-primary-button"
          onClick={handleLogout}
          disabled={logoutLoading}
        >
          {logoutLoading ? "Signing out..." : "Sign out"}
        </MagneticButton>
      </div>
    </section>
  );

  const renderContent = () => {
    switch (screen) {
      case "Dashboard":
        return renderDashboard();

      case "Study Room":
        return (
          <section className="content">
            <div className="section-heading">
              <div>
                <span className="eyebrow">FOCUS MODE</span>
                <h2>Your study room.</h2>
                <p>One session. One goal. Full concentration.</p>
              </div>
            </div>
            <StudyTimer />
          </section>
        );

      case "EXPLANATION":
      case "QUESTION BANK":
      case "EXAM QUESTIONS":
        return (
          <LearningPage
            screen={screen}
            defaultClass={settings.defaultClass}
            defaultSubject={settings.defaultSubject}
          />
        );

      case "AQUA":
        return (
          <section className="content">
            <div className="section-heading">
              <div>
                <span className="eyebrow">IQVORA STUDY INTELLIGENCE</span>
                <h2>Meet AQUA.</h2>
                <p>Your dedicated AI study companion for Classes 9–12.</p>
              </div>
            </div>
            <div style={{ width: "100%", maxWidth: "1100px", minHeight: "620px" }}>
              <AquaChat
                className={settings.defaultClass}
                subject={settings.defaultSubject}
              />
            </div>
          </section>
        );

      case "Quests":
        return renderQuests();

      case "Leaderboard":
        return renderLeaderboard();

      case "Friends":
        return renderFriends();

      case "Profile":
        return renderProfile();

      case "Settings":
        return renderSettings();

      default:
        return renderDashboard();
    }
  };

  return (
    <div
      className={`app ${darkMode ? "dark" : "light"} ${
        settings.reduceMotion ? "reduce-motion" : ""
      }`}
    >
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">IQ</span>
          <div>
            <h2>IQ<span>VORA</span></h2>
            <small>LEARN · FOCUS · EVOLVE</small>
          </div>
        </div>

        <div className="user-mini">
          <div className="avatar" style={avatarStyle}>
            {avatarInitial}
          </div>
          <div className="user-info">
            <b>{displayName}</b>
            <small>LEVEL {level} · {xp.toLocaleString()} XP</small>
          </div>
        </div>

        <div className="sidebar-search">
          <input
            type="search"
            placeholder="⌕  Find a page..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Find a page"
          />
        </div>

        <nav className="sidebar-nav">
          {filteredNavigation.map((item, index) => {
            const previous = filteredNavigation[index - 1];
            const showSection =
              !previous || previous.section !== item.section;

            return (
              <div key={item.label}>
                {showSection && (
                  <div className="nav-label">{item.section}</div>
                )}

                <button
                  type="button"
                  className={`nav-item ${
                    screen === item.label ? "selected" : ""
                  }`}
                  onClick={() => navigate(item.label)}
                  aria-current={
                    screen === item.label ? "page" : undefined
                  }
                >
                  <span>
                    {item.label === "AQUA" ? "🤖" : item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              </div>
            );
          })}

          {filteredNavigation.length === 0 && (
            <p className="leaderboard-note">No matching pages found.</p>
          )}
        </nav>

        <div className="sidebar-bottom">
          <button
            type="button"
            className={`nav-item iq-theme-toggle ${
              darkMode ? "is-dark" : "is-light"
            }`}
            onClick={() =>
              updateSetting("theme", darkMode ? "light" : "dark")
            }
            aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
          >
            <span className="iq-toggle-track">
              <span className="iq-toggle-knob">
                {darkMode ? "☾" : "☼"}
              </span>
            </span>
            <span>{darkMode ? "Light mode" : "Dark mode"}</span>
          </button>

          <button
            type="button"
            className="nav-item"
            onClick={handleLogout}
            disabled={logoutLoading}
          >
            <span>↗</span>
            <span>{logoutLoading ? "Signing out..." : "Sign out"}</span>
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <span>IQVORA</span>
            <span> / </span>
            <strong>{screen}</strong>
          </div>

          <div className="top-actions">
            <span className="online">
              <i />
              LVL {level}
            </span>

            <button
              type="button"
              className="top-avatar"
              style={avatarStyle}
              onClick={() => navigate("Profile")}
              title="Open profile"
              aria-label={`Open profile. Avatar initial ${avatarInitial}`}
            >
              {avatarInitial}
            </button>
          </div>
        </header>

        <div className="iq-screen-transition" key={screen}>
          {renderContent()}
        </div>

        <div className="content">
          <footer>
            <span>IQVORA © 2026</span>
            <span>LEARN. FOCUS. EVOLVE.</span>
          </footer>
        </div>
      </main>

      <AquaAssistant
        className={settings.defaultClass}
        subject={settings.defaultSubject}
      />

      <style>{`
        .reduce-motion *,
        .reduce-motion *::before,
        .reduce-motion *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          scroll-behavior: auto !important;
          transition-duration: 0.01ms !important;
        }

        .iq-screen-transition {
          min-width: 0;
          max-width: 100%;
        }

        .iq-settings-page {
          width: 100%;
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <AppContent />
    </AppErrorBoundary>
  );
}
