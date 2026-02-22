/* SVG Icon Components */

export function ChevronRight({ size = 16, className = '' }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className}>
            <path d="M6.07 3.51a.75.75 0 0 1 1.06-.02l4.13 3.94a.75.75 0 0 1 0 1.09L7.13 12.5a.75.75 0 1 1-1.04-1.08L9.74 8l-3.65-3.4a.75.75 0 0 1-.02-1.06Z" />
        </svg>
    );
}

export function Search({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 20 20" fill="currentColor">
            <path d="M8.5 3a5.5 5.5 0 0 1 4.383 8.823l3.896 3.9a.75.75 0 0 1-1.06 1.06l-3.9-3.896A5.5 5.5 0 1 1 8.5 3Zm0 1.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
        </svg>
    );
}

export function Plus({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 2a.75.75 0 0 1 .75.75v4.5h4.5a.75.75 0 0 1 0 1.5h-4.5v4.5a.75.75 0 0 1-1.5 0v-4.5h-4.5a.75.75 0 0 1 0-1.5h4.5v-4.5A.75.75 0 0 1 8 2Z" />
        </svg>
    );
}

export function DragHandle({ size = 14 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor">
            <path d="M4 3.5a1 1 0 1 1 2 0 1 1 0 0 1-2 0Zm4 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0ZM4 7a1 1 0 1 1 2 0 1 1 0 0 1-2 0Zm4 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0ZM4 10.5a1 1 0 1 1 2 0 1 1 0 0 1-2 0Zm4 0a1 1 0 1 1 2 0 1 1 0 0 1-2 0Z" />
        </svg>
    );
}

export function MoreHorizontal({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
            <path d="M3 8a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm5 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm5 0a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" />
        </svg>
    );
}

export function DoubleChevronLeft({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
            <path d="M7.07 3.51a.75.75 0 0 1 0 1.06L4.13 8l2.94 3.43a.75.75 0 1 1-1.14.98L2.51 8.5a.75.75 0 0 1 0-.98l3.42-3.93a.75.75 0 0 1 1.14-.08Zm5 0a.75.75 0 0 1 0 1.06L9.13 8l2.94 3.43a.75.75 0 1 1-1.14.98L7.51 8.5a.75.75 0 0 1 0-.98l3.42-3.93a.75.75 0 0 1 1.14-.08Z" />
        </svg>
    );
}

export function DoubleChevronRight({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
            <path d="M8.93 3.51a.75.75 0 0 0 0 1.06L11.87 8l-2.94 3.43a.75.75 0 1 0 1.14.98l3.42-3.93a.75.75 0 0 0 0-.98L10.07 3.58a.75.75 0 0 0-1.14-.07Zm-5 0a.75.75 0 0 0 0 1.06L6.87 8l-2.94 3.43a.75.75 0 1 0 1.14.98l3.42-3.93a.75.75 0 0 0 0-.98L5.07 3.58a.75.75 0 0 0-1.14-.07Z" />
        </svg>
    );
}

export function Settings({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
            <path d="M7.07 1.55a1 1 0 0 1 1.86 0l.42 1.04a1 1 0 0 0 1.08.58l1.11-.17a1 1 0 0 1 .93 1.61l-.7.87a1 1 0 0 0 0 1.25l.7.87a1 1 0 0 1-.93 1.61l-1.11-.17a1 1 0 0 0-1.08.58l-.42 1.04a1 1 0 0 1-1.86 0l-.42-1.04a1 1 0 0 0-1.08-.58l-1.11.17a1 1 0 0 1-.93-1.61l.7-.87a1 1 0 0 0 0-1.25l-.7-.87a1 1 0 0 1 .93-1.61l1.11.17a1 1 0 0 0 1.08-.58l.42-1.04ZM8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
        </svg>
    );
}

export function Trash({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
            <path d="M6.5 2a.5.5 0 0 0-.5.5V3h4v-.5a.5.5 0 0 0-.5-.5h-3ZM11 3v-.5A1.5 1.5 0 0 0 9.5 1h-3A1.5 1.5 0 0 0 5 2.5V3H2.75a.75.75 0 0 0 0 1.5h.29l.72 8.66A1.5 1.5 0 0 0 5.26 15h5.48a1.5 1.5 0 0 0 1.5-1.34l.71-9.16h.3a.75.75 0 0 0 0-1.5H11Z" />
        </svg>
    );
}

export function Star({ size = 16, filled = false }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.2">
            <path d="M8 1.5l1.76 3.56 3.93.57-2.84 2.77.67 3.9L8 10.33 4.48 12.3l.67-3.9L2.31 5.63l3.93-.57L8 1.5Z" />
        </svg>
    );
}

export function Moon({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
            <path d="M6.2 1.7a.75.75 0 0 0-.9.9A5.25 5.25 0 0 0 13.4 10.7a.75.75 0 0 0 .9-.9A6.75 6.75 0 0 1 6.2 1.7Z" />
        </svg>
    );
}

export function Sun({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 1a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 8 1Zm0 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm6.25-3.25a.75.75 0 0 0 0-1.5h-1.5a.75.75 0 0 0 0 1.5h1.5ZM8 13a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 8 13ZM3.25 8.75a.75.75 0 0 0 0-1.5h-1.5a.75.75 0 0 0 0 1.5h1.5Zm9.19-5.19a.75.75 0 0 1 0 1.06l-1.06 1.06a.75.75 0 0 1-1.06-1.06l1.06-1.06a.75.75 0 0 1 1.06 0ZM5.68 11.38a.75.75 0 0 1 0 1.06l-1.06 1.06a.75.75 0 0 1-1.06-1.06l1.06-1.06a.75.75 0 0 1 1.06 0Zm6.76 1.06a.75.75 0 0 1-1.06 0l-1.06-1.06a.75.75 0 0 1 1.06-1.06l1.06 1.06a.75.75 0 0 1 0 1.06ZM4.62 5.68a.75.75 0 0 1-1.06 0L2.5 4.62a.75.75 0 0 1 1.06-1.06l1.06 1.06a.75.75 0 0 1 0 1.06Z" />
        </svg>
    );
}

export function Check({ size = 12 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
            <polyline points="3 7 6 10 11 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
