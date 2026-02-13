# Getting Started with Second Brain Dashboard

## Prerequisites

- **Node.js:** 18.17 or later
- **npm:** 9 or later
- **npm packages:** Already installed ✅

## Running the Development Server

### Option 1: Default Port (3000)

```bash
cd /data/.openclaw/workspace/apps/second-brain
npm run dev
```

The application will start at: **http://localhost:3000**

### Option 2: Custom Port

If port 3000 is already in use, specify a different port:

```bash
PORT=3001 npm run dev
```

Then open: **http://localhost:3001**

## First Time Setup

The app automatically reads from your OpenClaw workspace at `/data/.openclaw/workspace/`. 

No additional configuration needed! Just run `npm run dev` and start exploring your memories.

## What to Explore

### 1. **Dashboard** (http://localhost:3000)
   - Overview of your memory system
   - Quick stats and recent memories
   - Today's summary

### 2. **Memory** (http://localhost:3000/memory)
   - Browse all files organized by type
   - Click any file to view its contents
   - See file sizes and modification dates

### 3. **Tasks** (http://localhost:3000/tasks)
   - All tasks extracted from your memories
   - Organized by priority
   - Track completion status

### 4. **Timeline** (http://localhost:3000/timeline)
   - Chronological view of events
   - See all significant moments
   - Visual timeline display

### 5. **Search** (http://localhost:3000/search)
   - Full-text search across all files
   - Filter by file type
   - See results with context

### 6. **Stats** (http://localhost:3000/stats)
   - Storage analytics
   - Activity charts
   - File statistics

## Production Build

To create an optimized production build:

```bash
npm run build
```

Then start the production server:

```bash
npm start
```

## Troubleshooting

### Port Already in Use
```bash
PORT=3001 npm run dev
```

### Rebuild Node Modules
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Clear Cache and Rebuild
```bash
rm -rf .next node_modules package-lock.json
npm install
npm run build
npm run dev
```

## File Locations

- **App code:** `src/app/` — Page routes
- **Components:** `src/components/` — Reusable UI components
- **Utilities:** `src/lib/` — Data fetching and types
- **Styles:** `src/app/globals.css` — Global styles
- **Config:** `next.config.ts`, `tailwind.config.ts`

## Development Tips

### Adding New Pages

1. Create a new directory in `src/app/`
2. Add a `page.tsx` file
3. Automatically routed based on directory name

Example: `src/app/my-feature/page.tsx` → `/my-feature`

### Customizing Styles

- Edit `src/app/globals.css` for global styles
- Use Tailwind CSS classes inline
- Dark mode classes use `dark:` prefix

### Adding New Data Sources

Edit `src/lib/data.ts` to:
1. Add new file reading logic
2. Extract additional data
3. Create new utility functions

## Performance

- **Fast builds:** Turbopack enabled (faster than webpack)
- **Optimized images:** Next.js Image component ready
- **Code splitting:** Automatic route-based code splitting
- **Caching:** Server-side rendering with intelligent caching

## Next Steps

1. Run `npm run dev`
2. Open http://localhost:3000
3. Explore your memories!
4. Customize the dashboard to your needs
5. Add features as needed

## Help

For more information, see:
- `README.md` — Detailed documentation
- `BUILD_SUMMARY.md` — What was built and why
- Next.js docs: https://nextjs.org/docs

---

Happy exploring! 🧠
