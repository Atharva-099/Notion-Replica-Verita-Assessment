/* Block Component - renders individual content blocks with editing */
import { useRef, useCallback, useState, memo } from 'react';
import { useStore, createBlock } from '../../store/store';
import { DragHandle, Plus, ChevronRight, Check } from '../../assets/Icons';
import './Block.css';

const Block = memo(function Block({ block, pageId, index, totalBlocks, onSlashMenu }) {
    const { dispatch } = useStore();
    const [dragOver, setDragOver] = useState(null);

    const handleDragStart = (e) => {
        e.dataTransfer.setData('text/plain', block.id);
        e.dataTransfer.effectAllowed = 'move';
        e.currentTarget.closest('.block-wrapper').style.opacity = '0.4';
    };

    const handleDragEnd = (e) => {
        e.currentTarget.closest('.block-wrapper').style.opacity = '';
        setDragOver(null);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        const rect = e.currentTarget.getBoundingClientRect();
        setDragOver(e.clientY < rect.top + rect.height / 2 ? 'top' : 'bottom');
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(null);
        const draggedId = e.dataTransfer.getData('text/plain');
        if (draggedId === block.id) return;
        const rect = e.currentTarget.getBoundingClientRect();
        let targetIdx = index;
        if (e.clientY >= rect.top + rect.height / 2) targetIdx += 1;
        dispatch({ type: 'MOVE_BLOCK', pageId, blockId: draggedId, targetIndex: targetIdx });
    };

    return (
        <div
            className={`block-wrapper ${dragOver === 'top' ? 'drag-over-top' : ''} ${dragOver === 'bottom' ? 'drag-over-bottom' : ''}`}
            data-block-id={block.id}
            onDragOver={handleDragOver}
            onDragLeave={() => setDragOver(null)}
            onDrop={handleDrop}
        >
            <div className="block-handle-area">
                <button
                    className="block-add-btn"
                    title="Click to add below"
                    onClick={() => {
                        const nb = createBlock();
                        dispatch({ type: 'ADD_BLOCK', pageId, block: nb, afterBlockId: block.id });
                        requestAnimationFrame(() => {
                            const el = document.querySelector(`[data-block-id="${nb.id}"] [contenteditable]`);
                            if (el) el.focus();
                        });
                    }}
                >
                    <Plus size={14} />
                </button>
                <button
                    className="block-drag-handle"
                    title="Drag to move"
                    draggable
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                >
                    <DragHandle />
                </button>
            </div>
            <BlockContent
                block={block}
                pageId={pageId}
                index={index}
                totalBlocks={totalBlocks}
                dispatch={dispatch}
                onSlashMenu={onSlashMenu}
            />
        </div>
    );
});

export default Block;

/* BlockContent renders type-specific content */
function BlockContent({ block, pageId, index, totalBlocks, dispatch, onSlashMenu }) {
    switch (block.type) {
        case 'heading-1': case 'heading-2': case 'heading-3':
        case 'text':
            return <TextBlock block={block} pageId={pageId} index={index} dispatch={dispatch} onSlashMenu={onSlashMenu} />;
        case 'bullet':
            return <BulletBlock block={block} pageId={pageId} index={index} dispatch={dispatch} onSlashMenu={onSlashMenu} />;
        case 'numbered':
            return <NumberedBlock block={block} pageId={pageId} index={index} dispatch={dispatch} onSlashMenu={onSlashMenu} />;
        case 'todo':
            return <TodoBlock block={block} pageId={pageId} index={index} dispatch={dispatch} onSlashMenu={onSlashMenu} />;
        case 'toggle':
            return <ToggleBlock block={block} pageId={pageId} dispatch={dispatch} />;
        case 'callout':
            return <CalloutBlock block={block} pageId={pageId} index={index} dispatch={dispatch} onSlashMenu={onSlashMenu} />;
        case 'divider':
            return <div className="block-divider"><hr /></div>;
        case 'code':
            return <CodeBlock block={block} pageId={pageId} dispatch={dispatch} />;
        case 'quote':
            return <QuoteBlock block={block} pageId={pageId} index={index} dispatch={dispatch} onSlashMenu={onSlashMenu} />;
        default:
            return <TextBlock block={block} pageId={pageId} index={index} dispatch={dispatch} onSlashMenu={onSlashMenu} />;
    }
}

/* Hook for shared editing logic */
function useBlockEditing(block, pageId, dispatch, onSlashMenu) {
    const ref = useRef(null);
    const slashRef = useRef({ active: false, startPos: 0 });

    const handleInput = useCallback(() => {
        if (!ref.current) return;
        const text = ref.current.textContent;
        dispatch({ type: 'UPDATE_BLOCK', pageId, blockId: block.id, updates: { content: text } });

        if (slashRef.current.active) {
            const after = text.slice(slashRef.current.startPos + 1);
            if (after.includes(' ') || text.length < slashRef.current.startPos) {
                onSlashMenu?.(null);
                slashRef.current.active = false;
            } else {
                // Update filter in slash menu
                onSlashMenu?.((prev) => prev ? { ...prev, filter: after } : null);
            }
        }
    }, [block.id, pageId, dispatch, onSlashMenu]);

    const handleKeyDown = useCallback((e) => {
        const el = ref.current;
        if (!el) return;

        // Enter: new block
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onSlashMenu?.(null);
            slashRef.current.active = false;

            const listTypes = ['bullet', 'numbered', 'todo'];
            let newType = 'text';
            if (listTypes.includes(block.type) && el.textContent.trim() !== '') {
                newType = block.type;
            }
            if (listTypes.includes(block.type) && el.textContent.trim() === '') {
                dispatch({ type: 'CONVERT_BLOCK', pageId, blockId: block.id, newType: 'text', extra: {} });
                return;
            }
            const extra = newType === 'todo' ? { checked: false } : {};
            const nb = createBlock(newType, '', extra);
            dispatch({ type: 'ADD_BLOCK', pageId, block: nb, afterBlockId: block.id });
            requestAnimationFrame(() => {
                const newEl = document.querySelector(`[data-block-id="${nb.id}"] [contenteditable]`);
                if (newEl) {
                    newEl.focus();
                    const range = document.createRange();
                    range.selectNodeContents(newEl);
                    range.collapse(true);
                    window.getSelection().removeAllRanges();
                    window.getSelection().addRange(range);
                }
            });
        }

        // Backspace on empty: delete block
        if (e.key === 'Backspace' && el.textContent === '') {
            e.preventDefault();
            // Find previous block
            const allBlocks = document.querySelectorAll('[data-block-id]');
            const arr = Array.from(allBlocks);
            const myIdx = arr.findIndex(w => w.dataset.blockId === block.id);
            const prev = arr[myIdx - 1];
            dispatch({ type: 'REMOVE_BLOCK', pageId, blockId: block.id });
            if (prev) {
                requestAnimationFrame(() => {
                    const prevEdit = prev.querySelector('[contenteditable]');
                    if (prevEdit) {
                        prevEdit.focus();
                        const range = document.createRange();
                        range.selectNodeContents(prevEdit);
                        range.collapse(false);
                        window.getSelection().removeAllRanges();
                        window.getSelection().addRange(range);
                    }
                });
            }
        }

        // Slash command
        if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
            setTimeout(() => {
                const rect = el.getBoundingClientRect();
                const sel = window.getSelection();
                let x = rect.left, y = rect.bottom;
                if (sel.rangeCount > 0) {
                    const r = sel.getRangeAt(0).getBoundingClientRect();
                    if (r.width || r.height) { x = r.left; y = r.bottom + 4; }
                }
                slashRef.current = { active: true, startPos: el.textContent.lastIndexOf('/') };
                onSlashMenu?.({
                    x, y, filter: '',
                    blockId: block.id,
                    onSelect: (type, extra) => {
                        const text = el.textContent;
                        const before = text.slice(0, slashRef.current.startPos);
                        el.textContent = before;
                        dispatch({ type: 'UPDATE_BLOCK', pageId, blockId: block.id, updates: { content: before } });
                        dispatch({ type: 'CONVERT_BLOCK', pageId, blockId: block.id, newType: type, extra });
                        slashRef.current.active = false;
                        onSlashMenu?.(null);
                    }
                });
            }, 10);
        }
    }, [block, pageId, dispatch, onSlashMenu]);

    return { ref, handleInput, handleKeyDown };
}

/* --- Block Type Renderers --- */

function TextBlock({ block, pageId, index, dispatch, onSlashMenu }) {
    const { ref, handleInput, handleKeyDown } = useBlockEditing(block, pageId, dispatch, onSlashMenu);
    const placeholders = { 'text': "Type '/' for commands", 'heading-1': 'Heading 1', 'heading-2': 'Heading 2', 'heading-3': 'Heading 3' };
    const classMap = { 'heading-1': 'heading-1', 'heading-2': 'heading-2', 'heading-3': 'heading-3' };

    return (
        <div
            ref={ref}
            className={`block-content ${classMap[block.type] || ''}`}
            contentEditable
            suppressContentEditableWarning
            spellCheck={false}
            data-placeholder={placeholders[block.type] || ''}
            onInput={handleInput}
            onKeyDown={handleKeyDown}
        >
            {block.content}
        </div>
    );
}

function BulletBlock({ block, pageId, index, dispatch, onSlashMenu }) {
    const { ref, handleInput, handleKeyDown } = useBlockEditing(block, pageId, dispatch, onSlashMenu);
    return (
        <div className="block-bullet-wrapper">
            <div className="block-bullet-marker">•</div>
            <div ref={ref} className="block-bullet-content" contentEditable suppressContentEditableWarning spellCheck={false}
                data-placeholder="List" onInput={handleInput} onKeyDown={handleKeyDown}>{block.content}</div>
        </div>
    );
}

function NumberedBlock({ block, pageId, index, dispatch, onSlashMenu }) {
    const { ref, handleInput, handleKeyDown } = useBlockEditing(block, pageId, dispatch, onSlashMenu);
    const { state } = useStore();
    const page = state.pages[pageId];
    let num = 1;
    if (page) {
        for (let i = page.blocks.findIndex(b => b.id === block.id) - 1; i >= 0; i--) {
            if (page.blocks[i].type === 'numbered') num++;
            else break;
        }
    }
    return (
        <div className="block-numbered-wrapper">
            <div className="block-numbered-marker">{num}.</div>
            <div ref={ref} className="block-numbered-content" contentEditable suppressContentEditableWarning spellCheck={false}
                data-placeholder="List" onInput={handleInput} onKeyDown={handleKeyDown}>{block.content}</div>
        </div>
    );
}

function TodoBlock({ block, pageId, index, dispatch, onSlashMenu }) {
    const { ref, handleInput, handleKeyDown } = useBlockEditing(block, pageId, dispatch, onSlashMenu);
    return (
        <div className="block-todo-wrapper">
            <div
                className={`block-todo-checkbox ${block.checked ? 'checked' : ''}`}
                onClick={() => dispatch({ type: 'UPDATE_BLOCK', pageId, blockId: block.id, updates: { checked: !block.checked } })}
            >
                <Check />
            </div>
            <div ref={ref} className={`block-todo-content ${block.checked ? 'done' : ''}`} contentEditable suppressContentEditableWarning spellCheck={false}
                data-placeholder="To-do" onInput={handleInput} onKeyDown={handleKeyDown}>{block.content}</div>
        </div>
    );
}

function ToggleBlock({ block, pageId, dispatch }) {
    const titleRef = useRef(null);
    return (
        <div className="block-toggle-wrapper">
            <div className="block-toggle-header">
                <div
                    className={`block-toggle-arrow ${block.toggleOpen ? 'open' : ''}`}
                    onClick={() => dispatch({ type: 'UPDATE_BLOCK', pageId, blockId: block.id, updates: { toggleOpen: !block.toggleOpen } })}
                >
                    <ChevronRight size={12} />
                </div>
                <div ref={titleRef} className="block-toggle-title" contentEditable suppressContentEditableWarning spellCheck={false}
                    data-placeholder="Toggle"
                    onInput={() => dispatch({ type: 'UPDATE_BLOCK', pageId, blockId: block.id, updates: { content: titleRef.current.textContent } })}
                >{block.content}</div>
            </div>
            <div className={`block-toggle-children ${block.toggleOpen ? 'open' : ''}`}>
                {block.toggleChildren?.length > 0 ? (
                    block.toggleChildren.map((child, i) => (
                        <Block key={child.id} block={child} pageId={pageId} index={i} totalBlocks={block.toggleChildren.length} />
                    ))
                ) : (
                    <div className="block-content" style={{ color: 'var(--text-placeholder)', padding: '3px 2px' }}>
                        Empty toggle. Click arrow to show content.
                    </div>
                )}
            </div>
        </div>
    );
}

function CalloutBlock({ block, pageId, index, dispatch, onSlashMenu }) {
    const { ref, handleInput, handleKeyDown } = useBlockEditing(block, pageId, dispatch, onSlashMenu);
    return (
        <div className="block-callout">
            <div className="block-callout-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" style={{ color: 'var(--text-yellow)' }}>
                    <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 3a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 8a1 1 0 100-2 1 1 0 000 2z" />
                </svg>
            </div>
            <div ref={ref} className="block-callout-content" contentEditable suppressContentEditableWarning spellCheck={false}
                data-placeholder="Type something..." onInput={handleInput} onKeyDown={handleKeyDown}>{block.content}</div>
        </div>
    );
}

function CodeBlock({ block, pageId, dispatch }) {
    const ref = useRef(null);
    return (
        <div className="block-code-wrapper">
            <div className="block-code-header">
                <span className="block-code-lang">{block.language || 'Plain text'}</span>
            </div>
            <div ref={ref} className="block-code-content" contentEditable suppressContentEditableWarning spellCheck={false}
                data-placeholder="Write code..."
                onInput={() => dispatch({ type: 'UPDATE_BLOCK', pageId, blockId: block.id, updates: { content: ref.current.textContent } })}
                onKeyDown={(e) => {
                    if (e.key === 'Tab') { e.preventDefault(); document.execCommand('insertText', false, '  '); }
                    if (e.key === 'Enter') e.stopPropagation();
                }}
            >{block.content}</div>
        </div>
    );
}

function QuoteBlock({ block, pageId, index, dispatch, onSlashMenu }) {
    const { ref, handleInput, handleKeyDown } = useBlockEditing(block, pageId, dispatch, onSlashMenu);
    return (
        <div className="block-quote">
            <div ref={ref} className="block-quote-content" contentEditable suppressContentEditableWarning spellCheck={false}
                data-placeholder="Empty quote" onInput={handleInput} onKeyDown={handleKeyDown}>{block.content}</div>
        </div>
    );
}
