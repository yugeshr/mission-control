# Second Brain Dashboard

A Next.js web application that integrates with the OpenClaw workspace memory system. This dashboard provides a unified interface to review all memories, documents, and tasks in one place.

## Features

- **Dashboard Overview** — Daily summary, recent memories, active tasks, and quick stats
- **Memory Browser** — Searchable/filterable view of all memory files organized by type
- **Task Manager** — Extract and track todos from memory files with priority levels
- **Timeline View** — Chronological view of events across all memories
- **Full-Text Search** — Search across all documents using Fuse.js
- **Statistics** — Token usage, memory count, file sizes, and activity charts

## Data Sources

The dashboard reads from the following workspace files:

1. `/data/.openclaw/workspace/memory/*.md` — daily memory logs
2. `/data/.openclaw/workspace/MEMORY.md` — long-term curated memory
3. `/data/.openclaw/workspace/USER.md` — user profile and preferences
4. `/data/.openclaw/workspace/IDENTITY.md` — agent identity
5. `/data/.openclaw/workspace/AGENTS.md` — workspace conventions
6. `/data/.openclaw/workspace/HEARTBEAT.md` — periodic task checklist
7. `/data/.openclaw/workspace/SOUL.md` — personality guidelines

## Tech Stack

- **Next.js 14+** with App Router
- **TypeScript**
- **Tailwind CSS** for styling
- **react-markdown** for Markdown rendering
- **Fuse.js** for client-side search
- **date-fns** for date formatting
- **Lucide React** for icons

## Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the app directory:
```bash
cd /data/.openclaw/workspace/apps/second-brain
```

2. Install dependencies (already done during setup):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

### Production Build

To create a production build:

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── memory/            # Memory browser and detail pages
│   ├── search/            # Search functionality
│   ├── tasks/             # Task manager
│   ├── timeline/          # Timeline view
│   ├── stats/             # Statistics page
│   ├── layout.tsx         # Root layout with navigation
│   ├── page.tsx           # Dashboard home
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navigation.tsx     # Top navigation bar
│   └── MarkdownContent.tsx # Markdown renderer
├── lib/                   # Utility functions
│   ├── types.ts          # TypeScript types
│   └── data.ts           # Data fetching utilities
└── ...
```

## Usage

### Dashboard
The main dashboard provides an overview of:
- Total memories, tasks, and storage used
- Recent memory files
- Pending tasks
- Today's summary (if a daily log exists)

### Memory Browser
Browse all memory files organized by type:
- Click any file to view its contents
- Files are categorized: Daily Logs, Curated Memory, Profile, Identity, Conventions, Heartbeat, Soul, Other

### Tasks
View and track all tasks extracted from memory files:
- Tasks are extracted from checkbox syntax: `- [ ]` and `- [x]`
- Priority is determined by keywords (urgent/critical = high, low/optional = low)
- Grouped by priority level

### Timeline
Chronological view of events:
- Completed tasks
- Milestones
- Automation events
- Notes and decisions

### Search
Full-text search across all documents:
- Fuse.js provides fuzzy matching
- Filter by document type
- Highlighted search results with context

### Stats
Analytics and insights:
- Files and storage by type
- Task completion rates
- Recent activity chart
- Overall statistics

## Configuration

The dashboard automatically reads from the OpenClaw workspace directory. No configuration is needed as long as the workspace is located at:

```
/data/.openclaw/workspace
```

## Development

### Adding New Features

1. Create new pages in `src/app/`
2. Add components in `src/components/`
3. Update data utilities in `src/lib/data.ts` for new data sources

### Customizing Styles

- Tailwind CSS classes are used throughout
- Dark mode is supported via `dark:` variants
- Custom styles can be added to `src/app/globals.css`

## License

MIT - Part of the OpenClaw workspace system.
