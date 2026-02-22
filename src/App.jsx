/* App - Root component */
import { useEffect } from 'react';
import { StoreProvider, useStore } from './store/store';
import Sidebar from './components/Sidebar/Sidebar';
import Editor from './components/Editor/Editor';
import './App.css';

function AppLayout() {
    const { state, dispatch } = useStore();

    // Keyboard shortcut: Cmd/Ctrl + \ to toggle sidebar
    useEffect(() => {
        const handleKey = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === '\\') {
                e.preventDefault();
                dispatch({ type: 'TOGGLE_SIDEBAR' });
            }
        };
        document.addEventListener('keydown', handleKey);
        return () => document.removeEventListener('keydown', handleKey);
    }, [dispatch]);

    return (
        <div className="app-layout">
            <Sidebar />
            <Editor />
        </div>
    );
}

export default function App() {
    return (
        <StoreProvider>
            <AppLayout />
        </StoreProvider>
    );
}
