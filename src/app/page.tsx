import { 
  getAllMemoryFiles, 
  getDashboardStats, 
  getDailySummary, 
  extractTasks,
  formatBytes,
  formatDate 
} from '@/lib/data';
import { FileText, CheckCircle2, Clock, Calendar, Activity } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const [stats, todaySummary, allFiles] = await Promise.all([
    getDashboardStats(),
    getDailySummary(),
    getAllMemoryFiles(),
  ]);

  const recentFiles = allFiles.slice(0, 6);
  const pendingTasks = allFiles
    .flatMap(f => extractTasks(f.content, f.name, f.path))
    .filter(t => !t.completed)
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Welcome back to your Second Brain
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={FileText}
          label="Total Memories"
          value={stats.totalFiles}
          subtext={`${stats.memoryFilesCount} daily logs`}
          color="blue"
        />
        <StatCard
          icon={CheckCircle2}
          label="Tasks"
          value={stats.pendingTasks}
          subtext={`${stats.completedTasks} completed`}
          color="green"
        />
        <StatCard
          icon={Activity}
          label="Storage Used"
          value={formatBytes(stats.totalSize)}
          subtext={`${stats.totalLines.toLocaleString()} lines`}
          color="purple"
        />
        <StatCard
          icon={Calendar}
          label="Today's Tasks"
          value={todaySummary.tasks.filter(t => !t.completed).length}
          subtext={`${todaySummary.tasks.filter(t => t.completed).length} done today`}
          color="orange"
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Memories */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-500" />
              Recent Memories
            </h2>
            <Link 
              href="/memory" 
              className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              View all
            </Link>
          </div>
          
          <div className="space-y-3">
            {recentFiles.map((file) => (
              <Link
                key={file.id}
                href={`/memory/${file.id}`}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`
                    w-2 h-2 rounded-full
                    ${file.type === 'daily' ? 'bg-blue-500' : ''}
                    ${file.type === 'curated' ? 'bg-purple-500' : ''}
                    ${file.type === 'profile' ? 'bg-green-500' : ''}
                    ${file.type === 'identity' ? 'bg-yellow-500' : ''}
                    ${['conventions', 'heartbeat', 'soul', 'other'].includes(file.type) ? 'bg-gray-400' : ''}
                  `} />
                  <div>
                    <p className="font-medium text-sm">{file.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {formatBytes(file.size)} • {file.lineCount} lines
                    </p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">
                  {formatDate(file.modifiedAt)}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              Pending Tasks
            </h2>
            <Link 
              href="/tasks" 
              className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              View all
            </Link>
          </div>
          
          {pendingTasks.length > 0 ? (
            <div className="space-y-2">
              {pendingTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/30"
                >
                  <div className={`
                    w-2 h-2 rounded-full mt-1.5 flex-shrink-0
                    ${task.priority === 'high' ? 'bg-red-500' : ''}
                    ${task.priority === 'medium' ? 'bg-yellow-500' : ''}
                    ${task.priority === 'low' ? 'bg-green-500' : ''}
                  `} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm line-clamp-2">{task.text}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      From {task.source}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <CheckCircle2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>All caught up! No pending tasks.</p>
            </div>
          )}
        </div>
      </div>

      {/* Today's Summary */}
      {todaySummary.file && (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <h2 className="text-lg font-semibold mb-3">Today's Memory Log</h2>
          <div className="flex flex-wrap gap-4 text-sm">
            <span className="bg-white/20 px-3 py-1 rounded-full">
              {todaySummary.wordCount.toLocaleString()} words
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-full">
              {todaySummary.tasks.length} tasks
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-full">
              {todaySummary.events.length} events
            </span>
          </div>
          <Link
            href={`/memory/${todaySummary.date}`}
            className="inline-flex items-center gap-2 mt-4 text-sm bg-white text-indigo-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Read today's log
          </Link>
        </div>
      )}
    </div>
  );
}

function StatCard({ 
  icon: Icon, 
  label, 
  value, 
  subtext, 
  color 
}: { 
  icon: React.ElementType;
  label: string;
  value: string | number;
  subtext: string;
  color: 'blue' | 'green' | 'purple' | 'orange';
}) {
  const colorClasses = {
    blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
    green: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
    purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
    orange: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400',
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
      <div className={`w-10 h-10 rounded-lg ${colorClasses[color]} flex items-center justify-center mb-3`}>
        <Icon className="w-5 h-5" />
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{subtext}</p>
    </div>
  );
}
