/* Editor Component - Main page editor pane */
import { useRef, useState, useCallback } from 'react';
import { useStore, useActivePage } from '../../store/store';
import { DoubleChevronRight, Star, MoreHorizontal } from '../../assets/Icons';
import Block from '../Block/Block';
import SlashMenu from '../SlashMenu/SlashMenu';
import './Editor.css';

export default function Editor() {
    const { state, dispatch } = useStore();
    const page = useActivePage();
    const [slashMenu, setSlashMenu] = useState(null);
    const titleRef = useRef(null);

    const handleSlashMenu = useCallback((val) => {
        if (typeof val === 'function') {
            setSlashMenu(val);
        } else {
            setSlashMenu(val);
        }
    }, []);

    if (!page) {
        return (
            <div className="editor-pane">
                <div className="editor-empty">
                    <div className="editor-empty-icon">Select a page from the sidebar to get started</div>
                </div>
            </div>
        );
    }

    // Find parent
    const parentPage = Object.values(state.pages).find(p => p.children?.includes(page.id));

    return (
        <div className="editor-pane">
            {/* Top bar */}
            <div className="topbar">
                <div className="topbar-left">
                    {state.sidebarCollapsed && (
                        <button
                            className="topbar-sidebar-toggle"
                            title="Open sidebar"
                            onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
                        >
                            <DoubleChevronRight size={18} />
                        </button>
                    )}
                    <div className="breadcrumb">
                        {parentPage && (
                            <>
                                <div
                                    className="breadcrumb-item"
                                    onClick={() => dispatch({ type: 'SET_ACTIVE_PAGE', pageId: parentPage.id })}
                                >
                                    <span>{parentPage.title || 'Untitled'}</span>
                                </div>
                                <span className="breadcrumb-sep">/</span>
                            </>
                        )}
                        <div className="breadcrumb-item">
                            <span>{page.title || 'Untitled'}</span>
                        </div>
                    </div>
                </div>
                <div className="topbar-right">
                    <button className="topbar-btn share">Share</button>
                    <button
                        className="topbar-icon-btn"
                        title={page.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                        style={{ color: page.isFavorite ? 'var(--text-yellow)' : undefined }}
                        onClick={() => dispatch({ type: 'TOGGLE_FAVORITE', pageId: page.id })}
                    >
                        <Star size={18} filled={page.isFavorite} />
                    </button>
                    <button className="topbar-icon-btn" title="More">
                        <MoreHorizontal size={18} />
                    </button>
                </div>
            </div>

            {/* Scrollable editor */}
            <div className="editor-scroll">
                {/* Cover image */}
                {page.cover && (
                    <div className="editor-cover">
                        <img src={page.cover} alt="Page cover" loading="lazy" />
                        <div className="editor-cover-overlay">
                            <button className="editor-cover-btn">Change cover</button>
                            <button
                                className="editor-cover-btn"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    dispatch({ type: 'UPDATE_PAGE', pageId: page.id, updates: { cover: null } });
                                }}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                )}

                {/* Content area */}
                <div className="editor-content">


                    {/* Page title */}
                    <div
                        ref={titleRef}
                        className="editor-title"
                        contentEditable
                        suppressContentEditableWarning
                        spellCheck={false}
                        data-placeholder="Untitled"
                        onInput={() => {
                            dispatch({ type: 'UPDATE_PAGE', pageId: page.id, updates: { title: titleRef.current.textContent } });
                        }}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                const firstBlock = document.querySelector('.blocks-container [contenteditable]');
                                if (firstBlock) firstBlock.focus();
                            }
                        }}
                    >
                        {page.title}
                    </div>

                    {/* Page controls */}
                    <div className="editor-page-controls">
                        {!page.cover && (
                            <button
                                className="editor-page-control-btn"
                                onClick={() => dispatch({
                                    type: 'UPDATE_PAGE', pageId: page.id,
                                    updates: { cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1400&h=400&fit=crop&q=80' }
                                })}
                            >
                                Add cover
                            </button>
                        )}
                    </div>

                    {/* Blocks */}
                    <div className="blocks-container">
                        {page.blocks.map((block, i) => (
                            <Block
                                key={block.id}
                                block={block}
                                pageId={page.id}
                                index={i}
                                totalBlocks={page.blocks.length}
                                onSlashMenu={handleSlashMenu}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Slash menu portal */}
            {slashMenu && (
                <SlashMenu
                    position={slashMenu}
                    onSelect={(type, extra) => slashMenu.onSelect?.(type, extra)}
                    onClose={() => setSlashMenu(null)}
                />
            )}
        </div>
    );
}
