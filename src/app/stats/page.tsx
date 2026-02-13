import { getAllMemoryFiles, getDashboardStats, extractTasks, formatBytes } from '@/lib/data';
import { 
  FileText, 
  HardDrive, 
  CheckCircle2, 
  Clock, 
  TrendingUp,
  BarChart3,
  Calendar
} from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function StatsPage() {
  const [files, stats] = await Promise.all([
    getAllMemoryFiles(),
    getDashboardStats(),
  ]);

  const tasks = files.flatMap(f => extractTasks(f.content, f.name, f.path));

  // Calculate stats by type
  const byType = files.reduce((acc, file) => {
    acc[file.type] = (acc[file.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Size by type
  const sizeByType = files.reduce((acc, file) => {
    acc[file.type] = (acc[file.type] || 0) + file.size;
    return acc;
  }, {} as Record<string, number>);

  // Tasks by source
  const tasksBySource = tasks.reduce((acc, task) => {
    acc[task.source] = (acc[task.source] || { total: 0, completed: 0 });
    acc[task.source].total++;
    if (task.completed) acc[task.source].completed++;
    return acc;
  }, {} as Record<string, { total: number; completed: number }>);

  // Recent activity (files by date)
  const filesByDate = files.reduce((acc, file) => {
    const date = new Date(file.modifiedAt).toISOString().split('T')[0];
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sortedDates = Object.keys(filesByDate).sort().slice(-7);

  const typeLabels: Record<string, string> = {
    daily: 'Daily Logs',
    curated: 'Curated Memory',
    profile: 'Profile',
    identity: 'Identity',
    conventions: 'Conventions',
    heartbeat: 'Heartbeat',
    soul: 'Soul',
    other: 'Other',
  };

  const typeColors: Record<string, string> = {
    daily: 'bg-blue-500',
    curated: 'bg-purple-500',
    profile: 'bg-green-500',
    identity: 'bg-yellow-500',
    conventions: 'bg-pink-500',
    heartbeat: 'bg-red-500',
    soul: 'bg-indigo-500',
    other: 'bg-gray-500',
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Statistics</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Insights and analytics about your memory system
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={FileText}
          label="Total Files"
          value={stats.totalFiles}
          subtext="Memory documents"
          color="blue"
        />
        <StatCard
          icon={HardDrive}
          label="Storage"
          value={formatBytes(stats.totalSize)}
          subtext={`${stats.totalLines.toLocaleString()} lines`}
          color="purple"
        />
        <StatCard
          icon={CheckCircle2}
          label="Tasks"
          value={`${stats.completedTasks}/${stats.totalTasks}`}
          subtext={`${Math.round((stats.completedTasks / stats.totalTasks) * 100) || 0}% complete`}
          color="green"
        />
        <StatCard
          icon={Calendar}
          label="Daily Logs"
          value={stats.memoryFilesCount}
          subtext="Days recorded"
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Files by Type */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-500" />
            Files by Type
          </h2>
          
          <div className="space-y-3">
            {Object.entries(byType)
              .sort(([,a], [,b]) => b - a)
              .map(([type, count]) => {
                const percentage = (count / stats.totalFiles) * 100;
                return (
                  <div key={type}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${typeColors[type] || 'bg-gray-500'}`} />
                        {typeLabels[type] || type}
                      </span>
                      <span className="text-gray-500">{count} ({percentage.toFixed(1)}%)</span>
                    </div>
                    <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${typeColors[type] || 'bg-gray-500'} transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Storage by Type */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-indigo-500" />
            Storage by Type
          </h2>
          
          <div className="space-y-3">
            {Object.entries(sizeByType)
              .sort(([,a], [,b]) => b - a)
              .map(([type, size]) => {
                const percentage = (size / stats.totalSize) * 100;
                return (
                  <div key={type}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${typeColors[type] || 'bg-gray-500'}`} />
                        {typeLabels[type] || type}
                      </span>
                      <span className="text-gray-500">{formatBytes(size)} ({percentage.toFixed(1)}%)</span>
                    </div>
                    <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${typeColors[type] || 'bg-gray-500'} transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* Task Progress */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-indigo-500" />
          Task Completion by Source
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(tasksBySource)
            .sort(([,a], [,b]) => b.total - a.total)
            .map(([source, data]) => {
              const percentage = (data.completed / data.total) * 100;
              return (
                <div 
                  key={source}
                  className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                >
                  <p className="font-medium text-sm truncate">{source}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-2xl font-bold">{data.completed}/{data.total}</span>
                    <span className={`text-sm ${percentage === 100 ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                      {percentage.toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full mt-2 overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${percentage === 100 ? 'bg-green-500' : 'bg-indigo-500'}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-indigo-500" />
          Recent Activity (Last 7 Days)
        </h2>
        
        <div className="flex items-end gap-2 h-32">
          {sortedDates.map(date => {
            const count = filesByDate[date];
            const maxCount = Math.max(...Object.values(filesByDate));
            const height = (count / maxCount) * 100;
            
            return (
              <div key={date} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full bg-indigo-500 rounded-t-lg transition-all duration-500 hover:bg-indigo-600"
                  style={{ height: `${height}%`, minHeight: '4px' }}
                  title={`${count} files on ${date}`}
                />
                <span className="text-xs text-gray-500 rotate-45 origin-left translate-y-2">
                  {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            );
          })}
        </div>
      </div>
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
