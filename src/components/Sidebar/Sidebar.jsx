/* Sidebar Component */
import { useCallback, useRef } from 'react';
import { useStore } from '../../store/store';
import { ChevronRight, Search, Plus, MoreHorizontal, DoubleChevronLeft, Settings, Trash, Moon, Sun } from '../../assets/Icons';
import './Sidebar.css';

export default function Sidebar() {
    const { state, dispatch } = useStore();
    const sidebarRef = useRef(null);

    const favorites = Object.values(state.pages).filter(p => p.isFavorite);

    const handleResize = useCallback((e) => {
        e.preventDefault();
        const startX = e.clientX;
        const startW = state.sidebarWidth;
        const onMove = (ev) => {
            dispatch({ type: 'SET_SIDEBAR_WIDTH', width: startW + (ev.clientX - startX) });
        };
        const onUp = () => {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
        };
        document.body.style.cursor = 'col-resize';
        document.body.style.userSelect = 'none';
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
    }, [state.sidebarWidth, dispatch]);

    if (state.sidebarCollapsed) return null;

    return (
        <aside
            className="sidebar"
            ref={sidebarRef}
            style={{ width: state.sidebarWidth }}
        >
            {/* Header */}
            <div className="sidebar-header">
                <div className="workspace-switcher">
                    <div className="workspace-avatar">{state.workspaceName.charAt(0)}</div>
                    <span className="workspace-name">{state.workspaceName}</span>
                </div>
                <div className="sidebar-header-actions">
                    <button
                        className="sidebar-icon-btn"
                        title="Close sidebar"
                        onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
                    >
                        <DoubleChevronLeft />
                    </button>
                </div>
            </div>

            {/* Search */}
            <div className="sidebar-search">
                <button className="sidebar-search-btn">
                    <Search />
                    <span>Search</span>
                </button>
            </div>

            {/* Quick actions */}
            <div className="sidebar-quick-actions">
                <button className="sidebar-action-item">
                    <Settings /><span>Settings</span>
                </button>
                <button
                    className="sidebar-action-item"
                    onClick={() => dispatch({ type: 'ADD_PAGE' })}
                >
                    <Plus /><span>New page</span>
                </button>
            </div>

            {/* Content */}
            <div className="sidebar-content">
                {/* Favorites */}
                {favorites.length > 0 && (
                    <div className="sidebar-section">
                        <div className="sidebar-section-header">
                            <span className="sidebar-section-label">Favorites</span>
                        </div>
                        {favorites.map(page => (
                            <PageItem key={page.id} page={page} depth={0} isFav />
                        ))}
                    </div>
                )}

                {/* Private */}
                <div className="sidebar-section">
                    <div className="sidebar-section-header">
                        <span className="sidebar-section-label">Private</span>
                        <div className="sidebar-section-actions">
                            <button
                                className="sidebar-icon-btn"
                                title="Add a page"
                                onClick={(e) => { e.stopPropagation(); dispatch({ type: 'ADD_PAGE' }); }}
                            >
                                <Plus size={14} />
                            </button>
                        </div>
                    </div>
                    {state.rootPageIds.map(id => {
                        const page = state.pages[id];
                        return page ? <PageItem key={id} page={page} depth={0} /> : null;
                    })}
                </div>
            </div>

            {/* Bottom */}
            <div className="sidebar-bottom">
                <button
                    className="sidebar-action-item"
                    onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
                >
                    {state.theme === 'dark' ? <Sun /> : <Moon />}
                    <span>{state.theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
                </button>
                <button className="sidebar-action-item">
                    <Trash /><span>Trash</span>
                </button>
            </div>

            {/* Resize handle */}
            <div className="sidebar-resize-handle" onMouseDown={handleResize} />
        </aside>
    );
}

function PageItem({ page, depth = 0, isFav = false }) {
    const { state, dispatch } = useStore();
    const isActive = page.id === state.activePageId;
    const hasChildren = page.children?.length > 0;

    return (
        <>
            <div
                className={`page-tree-item ${isActive ? 'active' : ''}`}
                style={{ paddingLeft: `${12 + depth * 12}px` }}
                onClick={() => dispatch({ type: 'SET_ACTIVE_PAGE', pageId: page.id })}
            >
                <div
                    className={`page-tree-toggle ${page.expanded ? 'expanded' : ''}`}
                    style={{ visibility: hasChildren ? 'visible' : 'hidden' }}
                    onClick={(e) => {
                        e.stopPropagation();
                        dispatch({ type: 'TOGGLE_PAGE_EXPANDED', pageId: page.id });
                    }}
                >
                    <ChevronRight size={12} />
                </div>
                <span className="page-tree-icon">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style={{ color: 'var(--text-tertiary)' }}>
                        <path d="M4.5 2A1.5 1.5 0 003 3.5v9A1.5 1.5 0 004.5 14h7a1.5 1.5 0 001.5-1.5V6.621a1.5 1.5 0 00-.44-1.06L9.44 2.44A1.5 1.5 0 008.378 2H4.5zM4 3.5a.5.5 0 01.5-.5h3.378a.5.5 0 01.354.146l3.121 3.122a.5.5 0 01.147.353V12.5a.5.5 0 01-.5.5h-7a.5.5 0 01-.5-.5v-9z" />
                    </svg>
                </span>
                <span className="page-tree-title">{page.title || 'Untitled'}</span>
                <div className="page-tree-hover-actions">
                    <button
                        className="sidebar-icon-btn"
                        title="Delete"
                        onClick={(e) => {
                            e.stopPropagation();
                            dispatch({ type: 'DELETE_PAGE', pageId: page.id });
                        }}
                    >
                        <MoreHorizontal size={14} />
                    </button>
                    <button
                        className="sidebar-icon-btn"
                        title="Add sub-page"
                        onClick={(e) => {
                            e.stopPropagation();
                            dispatch({ type: 'ADD_PAGE', parentId: page.id });
                        }}
                    >
                        <Plus size={14} />
                    </button>
                </div>
            </div>
            {hasChildren && page.expanded && !isFav && (
                <div className="page-tree-children">
                    {page.children.map(childId => {
                        const child = state.pages[childId];
                        return child ? <PageItem key={childId} page={child} depth={depth + 1} /> : null;
                    })}
                </div>
            )}
        </>
    );
}
