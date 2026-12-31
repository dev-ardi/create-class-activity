export type EducationLevel = "SD" | "SMP" | "SMA/SMK";

export type DurationOption = 5 | 10 | 15 | 20;

export type ActivityCategory = "fun" | "collaborative" | "critical-thinking";

export type ActivityMechanism =
  | "movement-signal"
  | "word-association"
  | "quick-sketch"
  | "riddle-guess"
  | "physical-lineup"
  | "card-sort"
  | "story-relay"
  | "think-pair-share"
  | "silent-gallery"
  | "role-scenario"
  | "compare-contrast"
  | "ranking-priority"
  | "predict-observe"
  | "myth-vs-fact"
  | "question-storm"
  | "mystery-clue";

export interface ActivityFormInput {
  subject: string;
  customSubject: string;
  level: EducationLevel | "";
  grade: string;
  duration: DurationOption | "";
  topic: string;
  learningObjective: string;
}

export interface NormalizedActivityInput {
  subject: string;
  level: EducationLevel;
  grade: string;
  duration: DurationOption;
  topic: string;
  learningObjective: string;
}

export interface TemplateStep {
  instruction: string;
  minutes: number;
}

export interface ActivityTemplate {
  id: string;
  title: string;
  category: ActivityCategory;
  mechanism: ActivityMechanism;
  levels: EducationLevel[];
  subjects?: string[];
  topicKeywords?: string[];
  minDuration: number;
  maxDuration: number;
  defaultDuration: number;
  summary: string;
  goal: string;
  materials: string;
  materialAlternative?: string;
  steps: TemplateStep[];
  teacherPrompts: string[];
  expectedOutcome: string;
}

export interface GeneratedActivity {
  id: string;
  title: string;
  category: ActivityCategory;
  categoryLabel: string;
  mechanism: ActivityMechanism;
  durationMinutes: number;
  summary: string;
  goal: string;
  materials: string;
  steps: TemplateStep[];
  teacherPrompts: string[];
  expectedOutcome: string;
  matchNote?: string;
}

export type FallbackLevel = "none" | "relaxed-topic" | "cross-subject";

export interface GenerationResult {
  activities: GeneratedActivity[];
  fallbackLevel: FallbackLevel;
  poolReset: boolean;
  message?: string;
}

export type FormFieldKey =
  | "subject"
  | "customSubject"
  | "level"
  | "grade"
  | "duration";

export type ValidationErrors = Partial<Record<FormFieldKey, string>>;

export type RandomSource = () => number;
