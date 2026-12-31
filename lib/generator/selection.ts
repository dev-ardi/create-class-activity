import type {
  ActivityCategory,
  ActivityMechanism,
  ActivityTemplate,
  NormalizedActivityInput,
  RandomSource,
} from "./types.ts";

export const REQUIRED_CATEGORIES: ActivityCategory[] = [
  "fun",
  "collaborative",
  "critical-thinking",
];

export function defaultRandomSource(): number {
  return Math.random();
}

export function shuffleWithRandom<T>(
  items: readonly T[],
  random: RandomSource = defaultRandomSource
): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function matchesLevelAndDuration(
  template: ActivityTemplate,
  input: NormalizedActivityInput
): boolean {
  return (
    template.levels.includes(input.level) &&
    template.minDuration <= input.duration
  );
}

export function matchesTopic(
  template: ActivityTemplate,
  topic: string
): boolean {
  if (!topic || !template.topicKeywords?.length) {
    return false;
  }
  const normalizedTopic = topic.toLowerCase();
  return template.topicKeywords.some((keyword) =>
    normalizedTopic.includes(keyword.toLowerCase())
  );
}

export function matchesSubject(
  template: ActivityTemplate,
  subject: string
): boolean {
  if (!template.subjects?.length) {
    return false;
  }
  const normalizedSubject = subject.toLowerCase();
  return template.subjects.some(
    (candidate) => candidate.toLowerCase() === normalizedSubject
  );
}

export function isCrossSubject(template: ActivityTemplate): boolean {
  return !template.subjects || template.subjects.length === 0;
}

function scoreTemplate(
  template: ActivityTemplate,
  input: NormalizedActivityInput
): number {
  let score = 0;
  if (matchesTopic(template, input.topic)) {
    score += 4;
  }
  if (matchesSubject(template, input.subject)) {
    score += 3;
  } else if (isCrossSubject(template)) {
    score += 1;
  }
  if (template.defaultDuration <= input.duration) {
    score += 1;
  }
  return score;
}

export function pickThreeDistinctTemplates(
  catalog: readonly ActivityTemplate[],
  input: NormalizedActivityInput,
  excludedIds: readonly string[] = [],
  random: RandomSource = defaultRandomSource
): {
  templates: ActivityTemplate[];
  poolReset: boolean;
  usedCrossSubjectFallback: boolean;
  usedTopicFallback: boolean;
} {
  const excludedSet = new Set(excludedIds);
  const eligible = catalog.filter((template) =>
    matchesLevelAndDuration(template, input)
  );

  const attemptSelect = (
    pool: readonly ActivityTemplate[]
  ): ActivityTemplate[] | null => {
    const byCategory = new Map<ActivityCategory, ActivityTemplate[]>();
    for (const category of REQUIRED_CATEGORIES) {
      const candidates = pool.filter((item) => item.category === category);
      if (candidates.length === 0) {
        return null;
      }
      const randomized = shuffleWithRandom(candidates, random).sort(
        (a, b) => scoreTemplate(b, input) - scoreTemplate(a, input)
      );
      byCategory.set(category, randomized);
    }

    const chosen: ActivityTemplate[] = [];
    const usedMechanisms = new Set<ActivityMechanism>();
    const usedIds = new Set<string>();

    const backtrack = (index: number): boolean => {
      if (index === REQUIRED_CATEGORIES.length) {
        return true;
      }
      const category = REQUIRED_CATEGORIES[index];
      const list = byCategory.get(category) ?? [];
      for (const candidate of list) {
        if (usedIds.has(candidate.id) || usedMechanisms.has(candidate.mechanism)) {
          continue;
        }
        chosen.push(candidate);
        usedIds.add(candidate.id);
        usedMechanisms.add(candidate.mechanism);
        if (backtrack(index + 1)) {
          return true;
        }
        chosen.pop();
        usedIds.delete(candidate.id);
        usedMechanisms.delete(candidate.mechanism);
      }
      return false;
    };

    return backtrack(0) ? chosen : null;
  };

  // Try excluding previously shown IDs first.
  const freshPool = eligible.filter((item) => !excludedSet.has(item.id));
  let selected = attemptSelect(freshPool);
  let poolReset = false;

  if (!selected) {
    selected = attemptSelect(eligible);
    poolReset = excludedIds.length > 0 && selected !== null;
  }

  if (!selected) {
    return {
      templates: [],
      poolReset: false,
      usedCrossSubjectFallback: false,
      usedTopicFallback: false,
    };
  }

  const hasSpecificSubject = eligible.some((item) =>
    matchesSubject(item, input.subject)
  );
  const usedCrossSubjectFallback =
    !hasSpecificSubject && selected.some((item) => isCrossSubject(item));
  const usedTopicFallback =
    Boolean(input.topic) &&
    !selected.some((item) => matchesTopic(item, input.topic));

  return {
    templates: selected,
    poolReset,
    usedCrossSubjectFallback,
    usedTopicFallback,
  };
}
