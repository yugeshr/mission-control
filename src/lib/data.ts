import fs from 'fs/promises';
import path from 'path';
import { MemoryFile, Task, TimelineEvent, DashboardStats, DailySummary } from './types';
import { statSync } from 'fs';

const WORKSPACE_ROOT = '/data/.openclaw/workspace';
const MEMORY_DIR = path.join(WORKSPACE_ROOT, 'memory');

// File type classification
function getFileType(filename: string): MemoryFile['type'] {
  if (filename.match(/^\d{4}-\d{2}-\d{2}\.md$/)) return 'daily';
  if (filename === 'MEMORY.md') return 'curated';
  if (filename === 'USER.md') return 'profile';
  if (filename === 'IDENTITY.md') return 'identity';
  if (filename === 'AGENTS.md') return 'conventions';
  if (filename === 'HEARTBEAT.md') return 'heartbeat';
  if (filename === 'SOUL.md') return 'soul';
  return 'other';
}

// Get file stats
async function getFileStats(filePath: string) {
  try {
    const stats = statSync(filePath);
    return {
      size: stats.size,
      createdAt: stats.birthtime,
      modifiedAt: stats.mtime,
    };
  } catch {
    return {
      size: 0,
      createdAt: new Date(),
      modifiedAt: new Date(),
    };
  }
}

// Read all memory files
export async function getAllMemoryFiles(): Promise<MemoryFile[]> {
  const files: MemoryFile[] = [];

  // Read daily memory files
  try {
    const memoryFiles = await fs.readdir(MEMORY_DIR);
    for (const filename of memoryFiles) {
      if (filename.endsWith('.md')) {
        const filePath = path.join(MEMORY_DIR, filename);
        const content = await fs.readFile(filePath, 'utf-8');
        const stats = await getFileStats(filePath);
        
        files.push({
          id: filename.replace('.md', ''),
          path: filePath,
          name: filename,
          type: 'daily',
          content,
          createdAt: stats.createdAt,
          modifiedAt: stats.modifiedAt,
          size: stats.size,
          lineCount: content.split('\n').length,
        });
      }
    }
  } catch (error) {
    console.error('Error reading memory directory:', error);
  }

  // Read core workspace files
  const coreFiles = [
    'MEMORY.md',
    'USER.md',
    'IDENTITY.md',
    'AGENTS.md',
    'HEARTBEAT.md',
    'SOUL.md',
    'BOOTSTRAP.md',
    'TOOLS.md',
    'COST-OPTIMIZATION.md',
    'api-costs.md',
    'payments-log.md',
  ];

  for (const filename of coreFiles) {
    try {
      const filePath = path.join(WORKSPACE_ROOT, filename);
      const content = await fs.readFile(filePath, 'utf-8');
      const stats = await getFileStats(filePath);
      
      files.push({
        id: filename.replace('.md', ''),
        path: filePath,
        name: filename,
        type: getFileType(filename),
        content,
        createdAt: stats.createdAt,
        modifiedAt: stats.modifiedAt,
        size: stats.size,
        lineCount: content.split('\n').length,
      });
    } catch (error) {
      // File might not exist, skip
    }
  }

  // Sort by modified date (newest first)
  return files.sort((a, b) => b.modifiedAt.getTime() - a.modifiedAt.getTime());
}

// Extract tasks from markdown content
export function extractTasks(content: string, source: string, sourcePath: string): Task[] {
  const tasks: Task[] = [];
  const lines = content.split('\n');
  
  lines.forEach((line, index) => {
    // Match checkbox patterns: - [ ] or - [x] or * [ ] or * [x]
    const taskMatch = line.match(/^\s*[-*]\s*\[([ x])\]\s*(.+)$/);
    if (taskMatch) {
      const isCompleted = taskMatch[1].toLowerCase() === 'x';
      const text = taskMatch[2].trim();
      
      // Determine priority from text
      let priority: Task['priority'] = 'medium';
      if (text.toLowerCase().includes('urgent') || text.toLowerCase().includes('critical')) {
        priority = 'high';
      } else if (text.toLowerCase().includes('low') || text.toLowerCase().includes('optional')) {
        priority = 'low';
      }
      
      tasks.push({
        id: `${source}-${index}`,
        text,
        completed: isCompleted,
        source,
        sourcePath,
        createdAt: new Date(),
        priority,
      });
    }
  });
  
  return tasks;
}

// Extract timeline events from content
export function extractTimelineEvents(content: string, source: string, sourcePath: string): TimelineEvent[] {
  const events: TimelineEvent[] = [];
  const lines = content.split('\n');
  
  lines.forEach((line, index) => {
    // Match completed tasks as events
    const completedMatch = line.match(/^\s*[-*]\s*\[[xX]\]\s*(.+)$/);
    if (completedMatch) {
      events.push({
        id: `${source}-done-${index}`,
        date: new Date(),
        title: 'Task Completed',
        description: completedMatch[1].trim(),
        source,
        sourcePath,
        type: 'task',
      });
    }
    
    // Match headers with date patterns
    const dateHeaderMatch = line.match(/^##+\s*(\d{4}-\d{2}-\d{2}|\w+\s+\d{1,2},?\s+\d{4})/);
    if (dateHeaderMatch) {
      events.push({
        id: `${source}-header-${index}`,
        date: new Date(),
        title: 'Entry',
        description: line.replace(/^##+\s*/, '').trim(),
        source,
        sourcePath,
        type: 'note',
      });
    }
    
    // Match "Completed" or "Done" mentions
    const completionMatch = line.match(/^(?:###?\s*)?(?:✅|✓|Completed?|Done):?\s*(.+)$/i);
    if (completionMatch) {
      events.push({
        id: `${source}-completion-${index}`,
        date: new Date(),
        title: 'Completed',
        description: completionMatch[1].trim(),
        source,
        sourcePath,
        type: 'milestone',
      });
    }
    
    // Match automation/cron mentions
    const automationMatch = line.match(/(?:cron|automation|heartbeat|sync)/i);
    if (automationMatch && line.length > 10) {
      events.push({
        id: `${source}-auto-${index}`,
        date: new Date(),
        title: 'Automation',
        description: line.trim(),
        source,
        sourcePath,
        type: 'automation',
      });
    }
  });
  
  return events;
}

// Get today's file name
export function getTodayFileName(): string {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}.md`;
}

// Get dashboard stats
export async function getDashboardStats(): Promise<DashboardStats> {
  const files = await getAllMemoryFiles();
  const allTasks = files.flatMap(f => extractTasks(f.content, f.name, f.path));
  const completedTasks = allTasks.filter(t => t.completed).length;
  
  return {
    totalFiles: files.length,
    totalSize: files.reduce((acc, f) => acc + f.size, 0),
    totalLines: files.reduce((acc, f) => acc + f.lineCount, 0),
    totalTasks: allTasks.length,
    completedTasks,
    pendingTasks: allTasks.length - completedTasks,
    memoryFilesCount: files.filter(f => f.type === 'daily').length,
    recentFiles: files.slice(0, 5),
  };
}

// Get daily summary
export async function getDailySummary(date?: string): Promise<DailySummary> {
  const targetDate = date || new Date().toISOString().split('T')[0];
  const fileName = `${targetDate}.md`;
  const files = await getAllMemoryFiles();
  
  const dailyFile = files.find(f => f.name === fileName);
  
  if (!dailyFile) {
    return {
      date: targetDate,
      tasks: [],
      events: [],
      wordCount: 0,
    };
  }
  
  const tasks = extractTasks(dailyFile.content, dailyFile.name, dailyFile.path);
  const events = extractTimelineEvents(dailyFile.content, dailyFile.name, dailyFile.path);
  const wordCount = dailyFile.content.split(/\s+/).length;
  
  return {
    date: targetDate,
    file: dailyFile,
    tasks,
    events,
    wordCount,
  };
}

// Format bytes to human readable
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Format date
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
