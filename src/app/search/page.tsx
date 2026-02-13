import { getAllMemoryFiles } from '@/lib/data';
import SearchClient from './SearchClient';

export const dynamic = 'force-dynamic';

export default async function SearchPage() {
  const files = await getAllMemoryFiles();
  return <SearchClient files={files} />;
}
