/* SlashMenu - Command palette for block type insertion */
import { useState, useEffect, useRef, useCallback } from 'react';
import './SlashMenu.css';

const SLASH_ITEMS = [
    {
        section: 'Basic blocks',
        items: [
            { type: 'text', icon: 'Aa', title: 'Text', desc: 'Just start writing with plain text.' },
            { type: 'heading-1', icon: 'H1', title: 'Heading 1', desc: 'Big section heading.' },
            { type: 'heading-2', icon: 'H2', title: 'Heading 2', desc: 'Medium section heading.' },
            { type: 'heading-3', icon: 'H3', title: 'Heading 3', desc: 'Small section heading.' },
            { type: 'bullet', icon: ':::', title: 'Bulleted list', desc: 'Create a simple bulleted list.' },
            { type: 'numbered', icon: '1.', title: 'Numbered list', desc: 'Create a list with numbering.' },
            { type: 'todo', icon: '[]', title: 'To-do list', desc: 'Track tasks with a to-do list.' },
            { type: 'toggle', icon: '>', title: 'Toggle list', desc: 'Toggles can hide and show content.' },
        ],
    },
    {
        section: 'Media',
        items: [
            { type: 'code', icon: '</>', title: 'Code', desc: 'Capture a code snippet.' },
            { type: 'quote', icon: '"', title: 'Quote', desc: 'Capture a quote.' },
            { type: 'callout', icon: '!', title: 'Callout', desc: 'Make writing stand out.' },
            { type: 'divider', icon: '--', title: 'Divider', desc: 'Visually divide blocks.' },
        ],
    },
];

export default function SlashMenu({ position, onSelect, onClose }) {
    const [filter, setFilter] = useState('');
    const [activeIndex, setActiveIndex] = useState(0);
    const menuRef = useRef(null);

    const getFiltered = useCallback(() => {
        const f = filter.toLowerCase();
        const results = [];
        SLASH_ITEMS.forEach(section => {
            const items = section.items.filter(
                i => !f || i.title.toLowerCase().includes(f) || i.type.includes(f)
            );
            if (items.length) results.push({ section: section.section, items });
        });
        return results;
    }, [filter]);

    const flatItems = useCallback(() => {
        return getFiltered().flatMap(s => s.items);
    }, [getFiltered]);

    useEffect(() => {
        setActiveIndex(0);
    }, [filter]);

    // Update filter from external input
    useEffect(() => {
        if (position?.filter !== undefined) {
            setFilter(position.filter);
        }
    }, [position?.filter]);

    // Keyboard handler
    useEffect(() => {
        const handleKey = (e) => {
            const items = flatItems();
            if (!items.length) return;

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                e.stopPropagation();
                setActiveIndex(i => (i + 1) % items.length);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                e.stopPropagation();
                setActiveIndex(i => (i - 1 + items.length) % items.length);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                e.stopPropagation();
                const item = items[activeIndex];
                if (item) handleSelect(item);
            } else if (e.key === 'Escape') {
                e.preventDefault();
                onClose();
            }
        };

        document.addEventListener('keydown', handleKey, true);
        return () => document.removeEventListener('keydown', handleKey, true);
    }, [activeIndex, flatItems, onClose]);

    // Click outside
    useEffect(() => {
        const handleClick = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                onClose();
            }
        };
        setTimeout(() => document.addEventListener('mousedown', handleClick), 10);
        return () => document.removeEventListener('mousedown', handleClick);
    }, [onClose]);

    const handleSelect = (item) => {
        const extra = {};
        if (item.type === 'toggle') { extra.toggleOpen = true; extra.toggleChildren = []; }
        if (item.type === 'code') extra.language = 'JavaScript';
        if (item.type === 'todo') extra.checked = false;
        onSelect(item.type, extra);
    };

    const sections = getFiltered();
    let globalIdx = 0;

    // Position calculation
    const style = {};
    if (position) {
        style.left = position.x;
        const menuH = 320;
        if (position.y + menuH > window.innerHeight - 20) {
            style.top = Math.max(10, position.y - menuH - 10);
        } else {
            style.top = position.y;
        }
    }

    return (
        <div className="slash-menu" ref={menuRef} style={style}>
            {sections.length === 0 ? (
                <div className="slash-menu-empty">No results</div>
            ) : (
                sections.map(section => (
                    <div key={section.section}>
                        <div className="slash-menu-section-label">{section.section}</div>
                        {section.items.map(item => {
                            const idx = globalIdx++;
                            return (
                                <div
                                    key={item.type}
                                    className={`slash-menu-item ${idx === activeIndex ? 'active' : ''}`}
                                    onMouseEnter={() => setActiveIndex(idx)}
                                    onClick={(e) => { e.stopPropagation(); handleSelect(item); }}
                                >
                                    <div className="slash-menu-item-icon">{item.icon}</div>
                                    <div className="slash-menu-item-text">
                                        <div className="slash-menu-item-title">{item.title}</div>
                                        <div className="slash-menu-item-desc">{item.desc}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ))
            )}
        </div>
    );
}
