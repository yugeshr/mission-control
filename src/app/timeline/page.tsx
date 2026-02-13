import { getAllMemoryFiles, extractTimelineEvents, formatDate } from '@/lib/data';
import { Clock, CheckCircle2, Lightbulb, Trophy, Zap, FileText } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function TimelinePage() {
  const files = await getAllMemoryFiles();
  
  // Extract all events
  const allEvents = files.flatMap(file => 
    extractTimelineEvents(file.content, file.name, file.path)
  );

  // Sort by date (newest first)
  const sortedEvents = allEvents.sort((a, b) => b.date.getTime() - a.date.getTime());

  // Group by date
  const groupedByDate = sortedEvents.reduce((acc, event) => {
    const dateKey = event.date.toISOString().split('T')[0];
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(event);
    return acc;
  }, {} as Record<string, typeof sortedEvents>);

  const sortedDates = Object.keys(groupedByDate).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  const typeIcons = {
    task: CheckCircle2,
    note: FileText,
    decision: Lightbulb,
    milestone: Trophy,
    automation: Zap,
  };

  const typeColors = {
    task: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
    note: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    decision: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
    milestone: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
    automation: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Timeline</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Chronological view of events across all memories
        </p>
      </div>

      {/* Stats */}
      <div className="flex flex-wrap gap-2">
        {(['task', 'note', 'decision', 'milestone', 'automation'] as const).map(type => {
          const count = allEvents.filter(e => e.type === type).length;
          if (count === 0) return null;
          const Icon = typeIcons[type];
          return (
            <div 
              key={type}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm ${typeColors[type]}`}
            >
              <Icon className="w-4 h-4" />
              <span className="capitalize">{type}s</span>
              <span className="font-semibold">{count}</span>
            </div>
          );
        })}
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 md:-ml-px" />

        <div className="space-y-8">
          {sortedDates.map((date, dateIndex) => (
            <div key={date} className="relative">
              {/* Date Header */}
              <div className="flex items-center justify-center mb-6">
                <div className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-4 py-2 rounded-full text-sm font-semibold z-10">
                  {new Date(date).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
              </div>

              {/* Events for this date */}
              <div className="space-y-4">
                {groupedByDate[date].map((event, eventIndex) => {
                  const Icon = typeIcons[event.type];
                  const isLeft = eventIndex % 2 === 0;

                  return (
                    <div 
                      key={event.id}
                      className={`
                        relative flex items-start gap-4
                        ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}
                      `}
                    >
                      {/* Timeline Dot */}
                      <div className={`
                        absolute left-4 md:left-1/2 w-3 h-3 rounded-full border-2 border-white dark:border-gray-900 z-10
                        ${typeColors[event.type].split(' ')[0].replace('bg-', 'bg-').replace('text-', '')}
                        md:-ml-1.5
                      `} />

                      {/* Content */}
                      <div className={`
                        ml-12 md:ml-0 md:w-[calc(50%-2rem)]
                        ${isLeft ? 'md:pr-8' : 'md:pl-8'}
                      `}>
                        <Link
                          href={`/memory/${encodeURIComponent(event.source.replace('.md', ''))}`}
                          className="block bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg ${typeColors[event.type]}`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm">{event.title}</p>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                {event.description}
                              </p>
                              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 flex items-center gap-1">
                                <FileText className="w-3 h-3" />
                                {event.source}
                              </p>
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {sortedDates.length === 0 && (
          <div className="text-center py-12">
            <Clock className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">No events yet</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Events will appear here as you add more memories.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
