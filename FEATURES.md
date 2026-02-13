# Second Brain Dashboard - Feature Details

## 🎯 Core Features

### 1. Dashboard Overview
**Route:** `/`

**Displays:**
- 4 stat cards with key metrics
  - Total memories count
  - Pending tasks
  - Storage used
  - Today's task status
- Recent memories (6 most recent files)
  - File size, line count, modification date
  - Color-coded by type
- Pending tasks with priority indicators
  - High, medium, low priority grouping
  - Completion percentage
- Today's summary card
  - Word count
  - Task count
  - Event count

**Interactions:**
- Click on any file to view full content
- Click "View all" to browse all memories
- Click "View all" tasks to manage tasks

---

### 2. Memory Browser
**Route:** `/memory`

**Features:**
- View all workspace files
- Organized by 8 types:
  - Daily Logs (📅)
  - Curated Memory (🧠)
  - Profile (👤)
  - Identity (🆔)
  - Conventions (📋)
  - Heartbeat (💓)
  - Soul (✨)
  - Other (📄)
- Grid layout with cards
- Shows for each file:
  - File name
  - File size (formatted in KB/MB)
  - Last modified date
  - Line count
- Quick filter buttons to jump to sections
- Hover effects and smooth transitions

**Interactions:**
- Click type filter to jump to section
- Click any file card to view full content
- File type badges for quick identification

---

### 3. Memory Detail View
**Route:** `/memory/[id]`

**Features:**
- Full markdown rendering with:
  - Headers (h1-h6)
  - Lists (ordered and unordered)
  - Code blocks with syntax highlighting
  - Tables with GitHub Flavored Markdown
  - Blockquotes
  - Links with external link indicators
  - Strikethrough and bold/italic
- File metadata panel
  - File size (formatted)
  - Created date
  - Modified date
  - Line count
  - File path
- Navigation breadcrumbs
- Back button to memory list
- Responsive layout

**Markdown Features:**
- Syntax highlighting for code blocks
- Custom styled links
- Responsive tables
- Blockquote styling

---

### 4. Task Manager
**Route:** `/tasks`

**Features:**
- Extract tasks from all memory files
- Task extraction uses markdown checkbox syntax:
  - `- [ ]` for pending tasks
  - `- [x]` for completed tasks
- Priority detection from keywords:
  - High: "urgent", "critical"
  - Low: "low", "optional"
  - Default: "medium"
- Grouping by priority:
  - High priority (red)
  - Medium priority (yellow)
  - Low priority (green)
- Statistics panel showing:
  - High priority count
  - Total pending tasks
  - Completed tasks
- For each task:
  - Checkbox status visual
  - Task text
  - Source file link
  - Priority color indicator
- Empty state with completion emoji

---

### 5. Timeline View
**Route:** `/timeline`

**Features:**
- Chronological view of all events
- Visual timeline with dots and connecting line
- Grouped by date with date headers
- 5 event types with icons and colors:
  - ✅ Tasks (green) - Completed tasks
  - 📝 Notes (blue) - Memory entries
  - 💡 Decisions (yellow) - Important decisions
  - 🏆 Milestones (purple) - Major milestones
  - ⚡ Automation (orange) - System events
- Alternating layout (left/right on desktop, stacked on mobile)
- Event cards showing:
  - Event type with icon
  - Title
  - Description
  - Source file link
- Stats summary at top showing event counts by type
- Empty state with helpful message

---

### 6. Search
**Route:** `/search`

**Features:**
- Real-time full-text search
- Client-side search using Fuse.js
- Fuzzy matching for typo tolerance
- Filter by file type dropdown:
  - All Types
  - Daily Logs
  - Curated Memory
  - Profile
  - Identity
  - Conventions
  - Heartbeat
  - Soul
  - Other
- Search bar with icon
- Result display showing:
  - File icon
  - File name with type badge
  - Context snippet (first 150 chars or matched section)
  - Search term highlighted in yellow
  - File metadata (date, line count)
  - Result count
- Shows recent files when no query entered
- Empty state with encouragement message

**Search Behavior:**
- Searches file name and content (weighted)
- Shows up to 20 results
- Relevance-based sorting
- Highlights matching terms

---

### 7. Statistics
**Route:** `/stats`

**Displays:**
- **Overview Cards** (4 cards)
  - Total files
  - Storage used
  - Task completion rate
  - Daily logs count
- **Files by Type**
  - Horizontal bar chart showing file count per type
  - Percentages
  - Color-coded bars
- **Storage by Type**
  - Horizontal bar chart showing storage per type
  - Percentages
  - Color-coded bars
- **Task Completion by Source**
  - Grid of cards showing tasks per file
  - Completion percentage
  - Visual progress bar
  - Sorted by task count
- **Recent Activity (7 Days)**
  - Column chart showing files modified per day
  - Last 7 days
  - Interactive hover with counts
  - Color bars

---

## 🎨 Design Features

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Touch-friendly navigation
- Optimized for all screen sizes

### Dark Mode
- Full dark mode support
- Automatic system preference detection
- CSS variable-based theming
- `dark:` Tailwind classes throughout

### Color Scheme
- Primary: Indigo (600/400 for dark)
- Success: Green (500)
- Warning: Yellow (500)
- Error: Red (500)
- Info: Blue (500)

### Components
- Consistent card designs
- Unified button styles
- Consistent spacing (4px grid)
- Smooth transitions and animations
- Icon set from Lucide React (consistent style)

---

## 🔍 Data Processing

### Task Extraction
- Regex pattern: `^\s*[-*]\s*\[([ x])\]\s*(.+)$`
- Extracts checkbox status and task text
- Detects priority from keywords in text
- Creates unique IDs for tracking

### Timeline Events
- Multiple event detection patterns:
  - Completed tasks (checkboxes with x)
  - Headers with dates
  - "Completed:" mentions
  - Automation keywords
- Timestamps from file modification dates
- Event categorization by type

### File Classification
- Regex pattern matching on filename:
  - `YYYY-MM-DD.md` → Daily
  - `MEMORY.md` → Curated
  - `USER.md` → Profile
  - `IDENTITY.md` → Identity
  - `AGENTS.md` → Conventions
  - `HEARTBEAT.md` → Heartbeat
  - `SOUL.md` → Soul
  - Others → Other

---

## ⚡ Performance Features

- **Server-side rendering** for initial data load
- **Client-side search** (no server requests)
- **Code splitting** by route
- **Image optimization** (Next.js native)
- **CSS optimization** (Tailwind purging)
- **Caching** of file reads
- **Lazy loading** of components

---

## 🔐 Security Features

- **File system access restricted** to workspace directory
- **No external API calls** (search is local)
- **Input sanitization** for markdown rendering
- **Content Security Policy** ready
- **No sensitive data** exposed in frontend

---

## ✨ User Experience

### Navigation
- Top navigation bar with 6 main sections
- Active route highlighting
- Logo clickable to dashboard
- Responsive mobile menu

### Accessibility
- Semantic HTML
- ARIA labels on icons
- Keyboard navigation support
- Color-coded but not color-only indicators
- Sufficient contrast in dark mode

### Feedback
- Hover effects on interactive elements
- Loading indicators
- Empty states with helpful messages
- Error handling for missing files
- Success states with icons

---

## 📊 Data Sources

### Automatic Detection
- Scans `/data/.openclaw/workspace/` directory
- Finds all `.md` files
- Auto-classifies by filename
- Extracts metadata from file system

### Supported Files
1. `memory/YYYY-MM-DD.md` - Daily logs
2. `MEMORY.md` - Long-term memory
3. `USER.md` - User profile
4. `IDENTITY.md` - Agent identity
5. `AGENTS.md` - Workspace conventions
6. `HEARTBEAT.md` - Task checklist
7. `SOUL.md` - Personality guidelines
8. Other `.md` files in workspace

---

## 🚀 Future Enhancement Ideas

- Export memories to PDF
- Markdown editor inline
- Tags and categorization
- Advanced search filters
- Calendar view
- Memory recommendations
- Backup/sync features
- Mobile app
- API endpoints
- Theme customization
- Font size preferences

---

For detailed usage instructions, see GETTING_STARTED.md or README.md
