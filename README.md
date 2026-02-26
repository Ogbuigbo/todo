# Todo App

A Kanban-style task board built with Next.js, React, and Tailwind CSS. Manage tasks across **To do**, **In progress**, and **Done** with a sidebar, 3D progress panel, and full light/dark theme support.

## Features

- **Kanban board** — Three columns (To do, In progress, Done) with task counts and “Add new task” per column
- **Drag and drop** — Drag cards between columns to change status; drop zones highlight on hover
- **Sidebar** — Projects title + add button, Team, expandable Projects & Tasks sections, Reminders, Messengers, theme toggle (Light/Dark), collapsible on desktop
- **Icon nav** — Left strip with logo, Board, Profile, Calendar, Analytics, Cloud, Docs, Settings, Log out; hamburger toggles sidebar
- **Header** — Welcome message, search, notifications, calendar, date, avatar; Board view / Add view; Filter, Sort, New template
- **3D progress panel** — Animated cube stacks reflecting task counts per status (right side on desktop)
- **Light & dark theme** — Theme toggle in sidebar; active sidemenu and toggle styling adapt to theme
- **Responsive** — Mobile: overlay sidebar + hamburger; tablet/desktop: full layout; Panel3D hidden on small screens

## Tech stack

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS 4**
- **TypeScript**
- **Three.js / React Three Fiber** — 3D progress visualization

## Getting started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Build for production:**

```bash
npm run build
npm start
```

## Project structure

```
todo-app/
├── app/
│   ├── layout.tsx       # Root layout, theme provider
│   ├── page.tsx         # Home: TodoProvider + TodoApp
│   └── globals.css      # Tailwind + theme variables (--tf-*)
├── components/
│   ├── TodoApp.tsx      # Main shell: IconNav, Sidebar, Header, Board, Panel3D, modal
│   ├── IconNav.tsx       # Left icon strip (logo, nav, theme toggle area)
│   ├── Sidebar.tsx       # Projects header, Team, Projects/Tasks dropdowns, Reminders, Messengers, theme toggle
│   ├── Header.tsx        # Welcome, actions, Board view, Filter, Sort, New template
│   ├── Board.tsx         # Column layout, drop handling
│   ├── Column.tsx        # Single column, task list, drop zone
│   ├── Card.tsx          # Task card (draggable), status dropdown, delete
│   ├── Panel3D.tsx       # 3D cubes + overview stats
│   ├── AddTaskModal.tsx  # Add new task form
│   └── icons/
│       ├── SidebarIcons.tsx   # Logo, Board, Profile, Calendar, etc.
│       └── HeaderIcons.tsx    # Search, Notifications, Calendar
├── context/
│   └── TodoContext.tsx   # tasks, filters, theme, addTask, deleteTask, moveTask
├── lib/
│   ├── todo-types.ts     # Task, StatusKey, ColumnDef, COLS
│   ├── todo-utils.ts     # formatDate, barColor, getAvatarProps, etc.
│   └── initial-tasks.ts # Seed tasks
└── package.json
```

## Usage

- **Add task** — “New template” in the header or “Add new task” on a column.
- **Move task** — Drag a card to another column, or use the status dropdown on the card.
- **Delete task** — Click the ✕ on the card.
- **Filter** — Sidebar: “All projects” / project name; “All tasks” / To do / In progress / Done.
- **Theme** — Use the Light/Dark toggle at the bottom of the sidebar.
- **Sidebar** — Hamburger (icon nav) or the ← / → button at the bottom to collapse/expand.

## Theme variables

The app uses CSS variables in `globals.css` under `[data-theme="light"]` and `[data-theme="dark"]` (e.g. `--tf-bg`, `--tf-text`, `--tf-accent`, `--tf-sidebar-bg`). The root `<html>` gets `data-theme` from context so the whole UI switches with the sidebar toggle.
