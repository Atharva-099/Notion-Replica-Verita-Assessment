/* Store - React Context-based state management with localStorage */
import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'notion-app-data';
let uidCounter = 0;
export const uid = () => `b${Date.now().toString(36)}${(uidCounter++).toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function createBlock(type = 'text', content = '', extra = {}) {
    return { id: uid(), type, content, ...extra };
}

function createPage(title, icon, opts = {}) {
    return {
        id: uid(), title, icon,
        cover: opts.cover || null,
        blocks: opts.blocks || [createBlock()],
        children: opts.children || [],
        isFavorite: opts.isFavorite || false,
        expanded: opts.expanded !== undefined ? opts.expanded : true,
    };
}

function seedData() {
    const gettingStarted = createPage('Getting Started', null, {
        isFavorite: true,
        cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&h=400&fit=crop&q=80',
        blocks: [
            createBlock('heading-1', 'Welcome to your workspace'),
            createBlock('text', 'This is a pixel-perfect replica of the Notion document editor, built with React and Vite. Every interaction is faithfully reproduced - from sidebar navigation to the block-based editing system.'),
            createBlock('divider'),
            createBlock('heading-2', 'Quick Start Guide'),
            createBlock('text', 'Here are some things you can try:'),
            createBlock('bullet', 'Click on any text to start editing inline'),
            createBlock('bullet', 'Type / to open the slash command menu'),
            createBlock('bullet', 'Drag blocks using the ⋮⋮ handle on hover'),
            createBlock('bullet', 'Create new pages from the sidebar'),
            createBlock('bullet', 'Toggle between light and dark mode'),
            createBlock('divider'),
            createBlock('heading-2', 'Block Types'),
            createBlock('text', 'This editor supports all the essential Notion block types:'),
            createBlock('callout', 'Callouts highlight important information with a colored background.'),
            createBlock('toggle', 'Click me to expand this toggle block', {
                toggleOpen: true,
                toggleChildren: [
                    createBlock('text', 'Toggles hide and show nested content on click.'),
                    createBlock('bullet', 'Like this nested bullet point'),
                ],
            }),
            createBlock('todo', 'This is an unchecked to-do item', { checked: false }),
            createBlock('todo', 'This one is already done!', { checked: true }),
            createBlock('quote', 'The best way to predict the future is to invent it. - Alan Kay'),
            createBlock('code', 'function greet(name) {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greet("World"));', { language: 'JavaScript' }),
            createBlock('divider'),
            createBlock('heading-3', 'Keyboard shortcuts'),
            createBlock('numbered', 'Press Enter to create a new block'),
            createBlock('numbered', 'Press Backspace on empty block to delete it'),
            createBlock('numbered', 'Type / to open the command menu'),
            createBlock('text', ''),
        ],
    });

    const roadmap = createPage('Project Roadmap 2026', null, {
        isFavorite: true,
        blocks: [
            createBlock('heading-1', 'Project Roadmap 2026'),
            createBlock('text', 'This document outlines our key initiatives and milestones for the coming quarter.'),
            createBlock('divider'),
            createBlock('heading-2', 'Q1 Objectives'),
            createBlock('todo', 'Launch new onboarding flow', { checked: true }),
            createBlock('todo', 'Complete API v3 migration', { checked: true }),
            createBlock('todo', 'Ship mobile redesign', { checked: false }),
            createBlock('todo', 'Hire two senior engineers', { checked: false }),
            createBlock('divider'),
            createBlock('heading-2', 'Architecture Notes'),
            createBlock('callout', 'We are migrating from a monolith to microservices. All new features should be built as independent services.'),
            createBlock('code', '// Service Registry\nconst services = {\n  auth: "auth.internal:3001",\n  users: "users.internal:3002",\n  billing: "billing.internal:3003"\n};', { language: 'JavaScript' }),
            createBlock('heading-3', 'Key Decisions'),
            createBlock('toggle', 'Database choice: PostgreSQL vs. MongoDB', {
                toggleOpen: false,
                toggleChildren: [
                    createBlock('text', 'After evaluation, we chose PostgreSQL for:'),
                    createBlock('bullet', 'ACID compliance for financial data'),
                    createBlock('bullet', 'Better query performance for our access patterns'),
                    createBlock('bullet', 'Strong ecosystem and tooling support'),
                ],
            }),
            createBlock('quote', "Move fast but don't break things. - Engineering Principle"),
            createBlock('text', ''),
        ],
    });

    const standup = createPage('Weekly Standup - Feb 21', null, {
        blocks: [
            createBlock('heading-1', 'Weekly Standup - Feb 21'),
            createBlock('text', 'Attendees: Alice, Bob, Charlie, Diana'),
            createBlock('divider'),
            createBlock('heading-2', 'Updates'),
            createBlock('heading-3', 'Alice - Frontend'),
            createBlock('bullet', 'Completed the dashboard redesign'),
            createBlock('bullet', 'Started work on notification center'),
            createBlock('bullet', 'Blocked on API endpoints for preferences'),
            createBlock('heading-3', 'Bob - Backend'),
            createBlock('bullet', 'Deployed auth service v2.1'),
            createBlock('bullet', 'Fixed rate limiting bug in production'),
            createBlock('heading-3', 'Charlie - Design'),
            createBlock('bullet', 'Finalized component library v3'),
            createBlock('callout', 'New design tokens are available in Figma. Please update your local references.'),
            createBlock('divider'),
            createBlock('heading-2', 'Action Items'),
            createBlock('todo', 'Alice: Share API spec with Bob by Wednesday', { checked: false }),
            createBlock('todo', 'Bob: Deploy staging environment', { checked: false }),
            createBlock('todo', 'Charlie: Review mobile wireframes', { checked: true }),
            createBlock('text', ''),
        ],
    });

    const designSystem = createPage('Design System', null, {
        blocks: [
            createBlock('heading-1', 'Design System'),
            createBlock('text', 'A living document for our design principles and component standards.'),
            createBlock('divider'),
            createBlock('heading-2', 'Color Palette'),
            createBlock('callout', 'All colors should come from our design tokens. Never use raw hex values in components.'),
            createBlock('code', ':root {\n  --primary: #2383e2;\n  --primary-hover: #1b6ec2;\n  --success: #448361;\n  --warning: #cb9130;\n  --danger: #d44c47;\n}', { language: 'CSS' }),
            createBlock('heading-2', 'Typography'),
            createBlock('bullet', 'Body: Inter, 16px, line-height 1.5'),
            createBlock('bullet', 'Headings: Inter, weight 600-700'),
            createBlock('bullet', 'Code: JetBrains Mono, 14px'),
            createBlock('heading-2', 'Component Guidelines'),
            createBlock('toggle', 'Button variants', {
                toggleOpen: false,
                toggleChildren: [
                    createBlock('bullet', 'Primary - filled blue background'),
                    createBlock('bullet', 'Secondary - ghost with border'),
                    createBlock('bullet', 'Danger - red for destructive actions'),
                    createBlock('bullet', 'Ghost - no background, used in toolbars'),
                ],
            }),
            createBlock('text', ''),
        ],
    });

    // Wire parent-child
    roadmap.children = [standup.id];

    return {
        theme: 'light',
        workspaceName: 'My Workspace',
        activePageId: gettingStarted.id,
        pages: {
            [gettingStarted.id]: gettingStarted,
            [roadmap.id]: roadmap,
            [standup.id]: standup,
            [designSystem.id]: designSystem,
        },
        rootPageIds: [gettingStarted.id, roadmap.id, designSystem.id],
        sidebarWidth: 280,
        sidebarCollapsed: false,
    };
}

function loadState() {
    try {
        const s = localStorage.getItem(STORAGE_KEY);
        if (s) {
            const p = JSON.parse(s);
            if (p?.pages && p?.rootPageIds) return p;
        }
    } catch { }
    return seedData();
}

function saveState(state) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { }
}

// --- Reducer ---
function reducer(state, action) {
    const next = { ...state, pages: { ...state.pages } };
    const clonePage = (id) => {
        if (!next.pages[id]) return null;
        return (next.pages[id] = { ...next.pages[id], blocks: [...next.pages[id].blocks] });
    };

    switch (action.type) {
        case 'SET_ACTIVE_PAGE':
            next.activePageId = action.pageId;
            break;

        case 'UPDATE_PAGE': {
            const p = clonePage(action.pageId);
            if (p) Object.assign(p, action.updates);
            break;
        }

        case 'UPDATE_BLOCK': {
            const p = clonePage(action.pageId);
            if (p) {
                const i = p.blocks.findIndex(b => b.id === action.blockId);
                if (i >= 0) p.blocks[i] = { ...p.blocks[i], ...action.updates };
            }
            break;
        }

        case 'ADD_BLOCK': {
            const p = clonePage(action.pageId);
            if (p) {
                if (action.afterBlockId) {
                    const i = p.blocks.findIndex(b => b.id === action.afterBlockId);
                    p.blocks.splice(i + 1, 0, action.block);
                } else {
                    p.blocks.push(action.block);
                }
            }
            break;
        }

        case 'REMOVE_BLOCK': {
            const p = clonePage(action.pageId);
            if (p) {
                p.blocks = p.blocks.filter(b => b.id !== action.blockId);
                if (p.blocks.length === 0) p.blocks = [createBlock()];
            }
            break;
        }

        case 'MOVE_BLOCK': {
            const p = clonePage(action.pageId);
            if (p) {
                const from = p.blocks.findIndex(b => b.id === action.blockId);
                if (from >= 0) {
                    const [block] = p.blocks.splice(from, 1);
                    const to = action.targetIndex > from ? action.targetIndex - 1 : action.targetIndex;
                    p.blocks.splice(to, 0, block);
                }
            }
            break;
        }

        case 'CONVERT_BLOCK': {
            const p = clonePage(action.pageId);
            if (p) {
                const i = p.blocks.findIndex(b => b.id === action.blockId);
                if (i >= 0) p.blocks[i] = { ...p.blocks[i], type: action.newType, ...action.extra };
            }
            break;
        }

        case 'ADD_PAGE': {
            const page = createPage(action.title || 'Untitled', null);
            next.pages[page.id] = page;
            if (action.parentId && next.pages[action.parentId]) {
                const parent = (next.pages[action.parentId] = { ...next.pages[action.parentId], children: [...next.pages[action.parentId].children] });
                parent.children.push(page.id);
            } else {
                next.rootPageIds = [...next.rootPageIds, page.id];
            }
            next.activePageId = page.id;
            break;
        }

        case 'DELETE_PAGE': {
            delete next.pages[action.pageId];
            next.rootPageIds = next.rootPageIds.filter(id => id !== action.pageId);
            Object.values(next.pages).forEach(p => {
                if (p.children?.includes(action.pageId)) {
                    next.pages[p.id] = { ...p, children: p.children.filter(id => id !== action.pageId) };
                }
            });
            if (next.activePageId === action.pageId) {
                next.activePageId = next.rootPageIds[0] || null;
            }
            break;
        }

        case 'TOGGLE_FAVORITE': {
            const p = clonePage(action.pageId);
            if (p) p.isFavorite = !p.isFavorite;
            break;
        }

        case 'TOGGLE_PAGE_EXPANDED': {
            const p = clonePage(action.pageId);
            if (p) p.expanded = !p.expanded;
            break;
        }

        case 'SET_SIDEBAR_WIDTH':
            next.sidebarWidth = Math.max(220, Math.min(480, action.width));
            break;

        case 'TOGGLE_SIDEBAR':
            next.sidebarCollapsed = !next.sidebarCollapsed;
            break;

        case 'TOGGLE_THEME':
            next.theme = next.theme === 'dark' ? 'light' : 'dark';
            break;

        case 'RESET':
            return seedData();

        default:
            return state;
    }
    return next;
}

// --- Context ---
const StoreContext = createContext(null);

export function StoreProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, null, loadState);

    useEffect(() => {
        saveState(state);
        document.documentElement.setAttribute('data-theme', state.theme);
    }, [state]);

    return (
        <StoreContext.Provider value={{ state, dispatch }}>
            {children}
        </StoreContext.Provider>
    );
}

export function useStore() {
    return useContext(StoreContext);
}

export function useActivePage() {
    const { state } = useStore();
    return state.pages[state.activePageId] || null;
}
