# Notion Document Editor - High-Fidelity Replica

A fully functional, pixel-accurate prototype replicating the core UI and interaction model of **Notion's document editor** - built with **React 19 + Vite 7**. Features 10 block types, a slash command menu, drag-and-drop, light/dark mode, and localStorage persistence with zero external UI libraries.

---

## Reference Component

**Notion** ([notion.so](https://notion.so)) - specifically the **Page Editor** view, which includes:

- **Left sidebar**: Workspace header, search, favorites section, private page tree with nested expand/collapse, page CRUD operations, dark mode toggle, and drag-to-resize handle
- **Top bar**: Breadcrumb navigation with parent-child hierarchy, share button, star/favorite toggle, more actions
- **Editor area**: Cover image with hover overlay controls, editable page title, block-based content area
- **Block system**: 10 distinct block types with drag-and-drop reordering, slash command menu, Enter/Backspace lifecycle management

### Why Notion?

Notion's editor is one of the most interaction-dense components in modern web applications. It combines contentEditable text editing, a command palette system, drag-and-drop block management, nested page hierarchies, and theme switching into a single cohesive UI. This makes it an ideal candidate for demonstrating full-stack replication skills.

---

## Block Types Implemented

| Block | Description |
|-------|-------------|
| **Text** | Rich paragraph with placeholder prompting slash commands |
| **Heading 1/2/3** | Three heading levels matching Notion's exact sizing |
| **Bulleted List** | Filled circle marker, auto-continues on Enter |
| **Numbered List** | Auto-numbering with sequential counting logic |
| **To-do** | Checkbox with strikethrough on completion |
| **Toggle** | Expandable/collapsible with nested child content |
| **Callout** | Colored background with icon indicator |
| **Divider** | Thin horizontal separator |
| **Code** | Monospace font with language label and Tab key support |
| **Quote** | Left-bordered blockquote |

---

## Getting Started

```bash
npm install
npm run dev
# Opens at http://localhost:3000
```

---

## External Libraries and AI Tools Used

| Tool | Purpose |
|------|---------|
| **React 19** | Component architecture and virtual DOM rendering |
| **Vite 7** | Build tool and dev server with hot module replacement |
| **Google Fonts** (Inter, JetBrains Mono) | Typography matching Notion's visual identity |
| **Gemini AI Coding Assistant** | AI-assisted development for rapid prototyping, component generation, CSS design system extraction, and iterative debugging |

No external UI component libraries (Material UI, Chakra, Radix, etc.) were used. All components, styling, and interactions are built from scratch.

---

## Project Structure

```
notion-app/
  index.html              # Entry point with font links
  vite.config.js           # Vite config (React plugin, port 3000)
  package.json
  README.md
  src/
    main.jsx               # React DOM render entry
    App.jsx                # Root layout + keyboard shortcuts
    App.css                # Flexbox app layout
    index.css              # Design system (50+ CSS custom properties)
    assets/
      Icons.jsx            # SVG icon components (no emoji dependencies)
    store/
      store.jsx            # Context + useReducer + localStorage persistence
    components/
      Sidebar/
        Sidebar.jsx        # Workspace nav, favorites, page tree, resize
        Sidebar.css
      Editor/
        Editor.jsx         # Topbar, cover image, title, block container
        Editor.css
      Block/
        Block.jsx          # 10 block renderers + useBlockEditing hook
        Block.css
      SlashMenu/
        SlashMenu.jsx      # Command palette with keyboard navigation
        SlashMenu.css
```

---

## Workflow Efficiency Report

### 1. CSS Custom Properties as a Design System

Rather than styling each component independently, I extracted Notion's entire visual language into 50+ CSS custom properties organized as design tokens:

```css
:root {
  --bg-primary: #ffffff;
  --bg-sidebar: #f7f7f5;
  --text-primary: rgb(55, 53, 47);
  --text-secondary: rgb(120, 119, 116);
  --transition-fast: 120ms ease;
  /* 45+ more tokens */
}
```

This approach delivered two major velocity wins:
- **Dark mode came for free.** By defining a second set of token values under `[data-theme="dark"]`, every component automatically inherited dark theming without touching any component CSS.
- **Visual consistency was guaranteed.** Components reference tokens like `var(--bg-hover)` instead of hardcoded colors, eliminating visual drift and reducing back-and-forth debugging.

### 2. React Context + useReducer with Custom Hooks

Instead of introducing external state management (Redux, Zustand), I implemented a lightweight reactive store using React's built-in Context + useReducer pattern. The `useBlockEditing` custom hook extracts all shared editing logic (slash command detection, Enter/Backspace handling, content synchronization) into a single reusable hook consumed by all 10 block type renderers. This eliminated significant code duplication and allowed each block renderer to be a focused, 10-15 line function.

### 3. AI-Assisted Iterative Development

I used AI coding tools throughout the process for:
- **Design system extraction**: Rapidly identifying and encoding Notion's colors, spacing, and typography into CSS tokens
- **Component scaffolding**: Generating component boilerplate with proper React patterns (memo, useCallback, refs)
- **Iterative debugging**: Browser-based testing with automated screenshot capture to identify and fix visual discrepancies in real-time

This approach allowed the entire prototype to be built, tested, and polished within the target timeframe while maintaining clean, production-quality code.

---

## Key Implementation Details

- **contentEditable management**: Each block uses `contentEditable` divs with React refs to avoid the cursor-position-reset issues that normally plague controlled contentEditable components
- **Block lifecycle**: Enter on a non-empty list block creates a continuation block of the same type; Enter on an empty list block converts it back to text (matching Notion's exact behavior)
- **Slash command positioning**: The command menu calculates its position relative to the cursor using `Selection.getRangeAt()`, with automatic upward repositioning when near the viewport bottom
- **Drag-and-drop**: Uses native HTML5 drag events with visual drop indicators (blue lines) that appear above or below blocks based on cursor position
- **Sidebar resize**: Implements mouse-event-based resize with `col-resize` cursor and configurable min/max width constraints
- **Persistence**: All state (pages, blocks, theme preference, sidebar width) automatically persists to localStorage on every state change
