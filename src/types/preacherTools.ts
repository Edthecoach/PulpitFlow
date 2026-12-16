export type IllustrationCategory =
  | "Story"
  | "Quote"
  | "History"
  | "Personal"
  | "Metaphor"
  | "Prayer";

export interface IllustrationItem {
  id: string;
  title: string;
  category: IllustrationCategory;
  content: string;
  source: string;
  scriptureRef: string;
  tags: string[];
  usedIn: string;
  updatedAt?: string;
}

export type CalendarEntryStatus = "planned" | "drafting" | "ready" | "preached";

export interface CalendarEntryItem {
  id: string;
  date: string; // YYYY-MM-DD
  seriesName: string;
  weekNumber: number;
  title: string;
  passage: string;
  status: CalendarEntryStatus;
  linkedSermonId: string;
  notes: string;
  updatedAt?: string;
}

export type SermonBlockType =
  | "point"
  | "scripture"
  | "story"
  | "quote"
  | "application"
  | "question";

export interface SermonBlock {
  id: string;
  type: SermonBlockType;
  title: string;
  content: string;
  scriptureRef?: string;
  collapsed?: boolean;
  locked?: boolean;
}

export interface BulletinFillBlankItem {
  heading: string;
  statementWithBlank: string;
  answerWord: string;
  scriptureRef: string;
}

export interface HandoutAndGroupGuide {
  sermonTitle: string;
  passage: string;
  date: string;
  series: string;
  bigIdea: string;
  memoryVerse: string;
  fillInBlanks: BulletinFillBlankItem[];
  sundayTakeaway: string;
  icebreaker: string;
  discussionQuestions: {
    question: string;
    scripturePointer: string;
  }[];
  weeklyChallenge: string;
  closingPrayer: string;
}

export interface CloudUserProfile {
  displayName: string;
  churchName: string;
  defaultTargetMinutes: number;
}
