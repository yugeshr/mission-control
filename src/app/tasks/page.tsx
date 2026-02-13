import { getAllMemoryFiles, extractTasks, formatDate } from '@/lib/data';
import { CheckCircle2, Circle, AlertCircle, FileText } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function TasksPage() {
  const files = await getAllMemoryFiles();
  const allTasks = files.flatMap(file => 
    extractTasks(file.content, file.name, file.path)
  );

  const pendingTasks = allTasks.filter(t => !t.completed);
  const completedTasks = allTasks.filter(t => t.completed);

  // Group pending by priority
  const byPriority = {
    high: pendingTasks.filter(t => t.priority === 'high'),
    medium: pendingTasks.filter(t => t.priority === 'medium'),
    low: pendingTasks.filter(t => t.priority === 'low' || !t.priority),
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Task Manager</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Track todos and action items from your memories
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4 border border-red-200 dark:border-red-800">
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400 mb-2">
            <AlertCircle className="w-5 h-5" />
            <span className="font-semibold">High Priority</span>
          </div>
          <p className="text-2xl font-bold text-red-700 dark:text-red-300">{byPriority.high.length}</p>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-4 border border-yellow-200 dark:border-yellow-800">
          <div className="flex items-center gap-2 text-yellow-600 dark:text-yellow-400 mb-2">
            <Circle className="w-5 h-5" />
            <span className="font-semibold">Pending</span>
          </div>
          <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">{pendingTasks.length}</p>
        </div>
        <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-200 dark:border-green-800">
          <div className="flex items-center gap-2 text-green-600 dark:text-green-400 mb-2">
            <CheckCircle2 className="w-5 h-5" />
            <span className="font-semibold">Completed</span>
          </div>
          <p className="text-2xl font-bold text-green-700 dark:text-green-300">{completedTasks.length}</p>
        </div>
      </div>

      {/* Pending Tasks */}
      <div className="space-y-6">
        {byPriority.high.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2 text-red-600 dark:text-red-400">
              <AlertCircle className="w-5 h-5" />
              High Priority
            </h2>
            <div className="space-y-2">
              {byPriority.high.map(task => <TaskCard key={task.id} task={task} />)}
            </div>
          </section>
        )}

        {byPriority.medium.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2 text-yellow-600 dark:text-yellow-400">
              <Circle className="w-5 h-5" />
              Medium Priority
            </h2>
            <div className="space-y-2">
              {byPriority.medium.map(task => <TaskCard key={task.id} task={task} />)}
            </div>
          </section>
        )}

        {byPriority.low.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2 text-green-600 dark:text-green-400">
              <Circle className="w-5 h-5" />
              Low Priority
            </h2>
            <div className="space-y-2">
              {byPriority.low.map(task => <TaskCard key={task.id} task={task} />)}
            </div>
          </section>
        )}

        {pendingTasks.length === 0 && (
          <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-xl">
            <CheckCircle2 className="w-16 h-16 mx-auto text-green-500 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">All caught up!</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-2">No pending tasks found in your memories.</p>
          </div>
        )}
      </div>

      {/* Recently Completed */}
      {completedTasks.length > 0 && (
        <section className="pt-6 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold mb-3 flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <CheckCircle2 className="w-5 h-5" />
            Recently Completed
          </h2>
          <div className="space-y-2 opacity-60">
            {completedTasks.slice(0, 5).map(task => <TaskCard key={task.id} task={task} />)}
          </div>
        </section>
      )}
    </div>
  );
}

function TaskCard({ task }: { task: ReturnType<typeof extractTasks>[0] }) {
  const priorityColors = {
    high: 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/10',
    medium: 'border-yellow-300 dark:border-yellow-700 bg-yellow-50 dark:bg-yellow-900/10',
    low: 'border-green-300 dark:border-green-700 bg-green-50 dark:bg-green-900/10',
  };

  return (
    <div className={`
      flex items-start gap-3 p-4 rounded-lg border
      ${task.completed 
        ? 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50' 
        : priorityColors[task.priority || 'low']
      }
    `}>
      <div className="mt-0.5">
        {task.completed ? (
          <CheckCircle2 className="w-5 h-5 text-green-500" />
        ) : (
          <Circle className="w-5 h-5 text-gray-400" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`${task.completed ? 'line-through text-gray-500' : ''}`}>
          {task.text}
        </p>
        <Link
          href={`/memory/${encodeURIComponent(task.source.replace('.md', ''))}`}
          className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 mt-2"
        >
          <FileText className="w-3 h-3" />
          {task.source}
        </Link>
      </div>
    </div>
  );
}
