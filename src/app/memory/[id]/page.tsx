import { getAllMemoryFiles, formatBytes, formatDate } from '@/lib/data';
import Link from 'next/link';
import { ArrowLeft, Calendar, HardDrive, FileText, Clock } from 'lucide-react';
import MarkdownContent from '@/components/MarkdownContent';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MemoryDetailPage({ params }: Props) {
  const { id } = await params;
  const files = await getAllMemoryFiles();
  const file = files.find(f => f.id === decodeURIComponent(id));
  
  if (!file) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Back Button & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Link
          href="/memory"
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to memories
        </Link>
      </div>

      {/* File Info Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
            <FileText className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{file.name}</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">{file.path}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <Stat icon={HardDrive} label="Size" value={formatBytes(file.size)} />
          <Stat icon={FileText} label="Lines" value={file.lineCount.toString()} />
          <Stat icon={Clock} label="Modified" value={formatDate(file.modifiedAt)} />
          <Stat icon={Calendar} label="Created" value={formatDate(file.createdAt)} />
        </div>
      </div>

      {/* Content */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
          <h2 className="font-semibold">Content</h2>
        </div>
        <div className="p-6">
          <MarkdownContent content={file.content} />
        </div>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="text-center sm:text-left">
      <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wide mb-1">
        <Icon className="w-3 h-3" />
        {label}
      </div>
      <p className="font-medium text-sm">{value}</p>
    </div>
  );
}
