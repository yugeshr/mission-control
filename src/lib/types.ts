export interface MemoryFile {
  id: string;
  path: string;
  name: string;
  type: 'daily' | 'curated' | 'profile' | 'identity' | 'conventions' | 'heartbeat' | 'soul' | 'other';
  content: string;
  createdAt: Date;
  modifiedAt: Date;
  size: number;
  lineCount: number;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  source: string;
  sourcePath: string;
  createdAt: Date;
  priority?: 'high' | 'medium' | 'low';
}

export interface TimelineEvent {
  id: string;
  date: Date;
  title: string;
  description: string;
  source: string;
  sourcePath: string;
  type: 'task' | 'note' | 'decision' | 'milestone' | 'automation';
}

export interface SearchResult {
  file: MemoryFile;
  matches: Array<{
    text: string;
    indices: Array<[number, number]>;
  }>;
  score: number;
}

export interface DashboardStats {
  totalFiles: number;
  totalSize: number;
  totalLines: number;
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  memoryFilesCount: number;
  recentFiles: MemoryFile[];
}

export interface DailySummary {
  date: string;
  file?: MemoryFile;
  tasks: Task[];
  events: TimelineEvent[];
  wordCount: number;
}
