import { getAllMemoryFiles, formatBytes, formatDate } from '@/lib/data';
import Link from 'next/link';
import { FileText, Calendar, HardDrive } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function MemoryPage() {
  const files = await getAllMemoryFiles();
  
  // Group files by type
  const groupedFiles = files.reduce((acc, file) => {
    if (!acc[file.type]) acc[file.type] = [];
    acc[file.type].push(file);
    return acc;
  }, {} as Record<string, typeof files>);

  const typeLabels: Record<string, string> = {
    daily: '📅 Daily Logs',
    curated: '🧠 Curated Memory',
    profile: '👤 Profile',
    identity: '🆔 Identity',
    conventions: '📋 Conventions',
    heartbeat: '💓 Heartbeat',
    soul: '✨ Soul',
    other: '📄 Other',
  };

  const typeOrder = ['daily', 'curated', 'profile', 'identity', 'conventions', 'heartbeat', 'soul', 'other'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Memory Browser</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Browse and explore all your memory files
        </p>
      </div>

      {/* Filter/Sort Bar */}
      <div className="flex flex-wrap gap-2">
        <span className="text-sm text-gray-500 dark:text-gray-400 py-2">Filter by type:</span>
        {typeOrder.map(type => (
          groupedFiles[type]?.length > 0 && (
            <a
              key={type}
              href={`#${type}`}
              className="px-3 py-1.5 text-sm rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              {typeLabels[type]} ({groupedFiles[type].length})
            </a>
          )
        ))}
      </div>

      {/* File Groups */}
      <div className="space-y-8">
        {typeOrder.map(type => {
          const typeFiles = groupedFiles[type];
          if (!typeFiles || typeFiles.length === 0) return null;

          return (
            <section key={type} id={type} className="scroll-mt-20">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                {typeLabels[type]}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {typeFiles.map(file => (
                  <Link
                    key={file.id}
                    href={`/memory/${encodeURIComponent(file.id)}`}
                    className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/30 transition-colors">
                        <FileText className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-sm truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {file.name}
                        </h3>
                        <div className="flex items-center gap-3 mt-2 text-xs text-gray-500 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <HardDrive className="w-3 h-3" />
                            {formatBytes(file.size)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(file.modifiedAt)}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                          {file.lineCount} lines
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
