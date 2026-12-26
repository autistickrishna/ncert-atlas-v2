export type Stage =
  | 'Class 6'
  | 'Class 7'
  | 'Class 8'
  | 'Class 9'
  | 'Class 10'
  | 'Bridge'
  | 'Class 11'
  | 'Class 12';

export type Lane = 'Maths' | 'Physics' | 'Chemistry' | 'Biology';
export type MasteryStatus = 'none' | 'learning' | 'practiced' | 'mastered';

export const STAGES: Stage[] = [
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Bridge',
  'Class 11',
  'Class 12',
];

export const LANES: Lane[] = ['Maths', 'Physics', 'Chemistry', 'Biology'];

export const LANE_COLORS: Record<Lane, string> = {
  Maths: '#2563eb',
  Physics: '#7c3aed',
  Chemistry: '#d97706',
  Biology: '#059669',
};

export interface NoteMeta {
  id: string;
  path: string;
  stem: string;
  code: string;
  title: string;
  stage: string;
  stageIdx: number;
  lane: string;
  thread: string;
  isChapter: boolean;
  isHub: boolean;
  backlinkCount: number;
}

export interface Backlink {
  id: string;
  path: string;
  title: string;
  stage: string;
  lane: string;
}

export interface NoteDetail {
  id: string;
  path: string;
  title: string;
  code: string;
  stage: string;
  lane: string;
  thread: string;
  content: string;
  backlinks: Backlink[];
}

export interface ManifestData {
  notes: NoteMeta[];
  byPath: Record<string, string>;
}

export interface ChapterEdge {
  from: string;
  to: string;
  cross: boolean;
}

export interface ChapterGraphData {
  nodes: NoteMeta[];
  edges: ChapterEdge[];
  synergy: [string, string][];
}

export interface TopicChapter {
  id: string;
  stem: string;
  code: string;
  label: string;
  stage: Stage;
  stageIdx: number;
  lane: Lane;
  topicIds: string[];
  noteId: string;
}

export interface TopicNode {
  id: string;
  chId: string;
  chCode: string;
  chLabel: string;
  name: string;
  stage: Stage;
  stageIdx: number;
  lane: Lane;
  noteId: string;
}

export interface TopicEdge {
  from: string;
  to: string;
  cross: boolean;
  shared: string[];
}

export interface TopicsGraphData {
  chapters: TopicChapter[];
  topics: TopicNode[];
  topicEdges: TopicEdge[];
  chapterEdges: ChapterEdge[];
}
