import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';

export const useKeyHandler = () => {
    const { mode, setMode, isNavbarOpen, toggleNavbar, setNavbarOpen } = useStore();
    const navigate = useNavigate();

    useEffect(() => {
        const handleKeyDown = (e) => {
            // Ignore if in INSERT mode (unless ESC)
            if (mode === 'INSERT') {
                if (e.key === 'Escape') {
                    setMode('NORMAL');
                    e.preventDefault();
                }
                return;
            }

            // Ignore if typing in an input element and not in INSERT mode (shouldn't happen ideally if we handle focus right, but safety)
            if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) && mode !== 'INSERT') {
                if (e.key === 'Escape') {
                    document.activeElement.blur();
                }
                return;
            }

            // GLOBAL SHORTCUTS
            if (e.key === 'i') {
                setMode('INSERT');
                e.preventDefault();
                return;
            }

            if (e.key === 'n' || (e.key === 'N' && e.shiftKey)) {
                toggleNavbar();
                e.preventDefault();
                return;
            }

            if (e.key === 'f') {
                setMode('HINT');
                e.preventDefault();
                return;
            }

            if (e.key === 'Escape') {
                if (mode === 'HINT') setMode('NORMAL');
                if (isNavbarOpen) setNavbarOpen(false);
                e.preventDefault();
                return;
            }

            // NAVBAR NAVIGATION
            if (isNavbarOpen) {
                if (e.key === 'h' || e.key === 'ArrowLeft') {
                    setNavbarOpen(false);
                }
                // j/k/l handled by Navbar component focus trap logic ideally, 
                // but we can Implement simple global interception if needed.
                // For now, let's assume Navbar listens to these when open.
                return;
            }

            // PAGE SCROLLING (j/k)
            if (mode === 'NORMAL' && !isNavbarOpen) {
                const scrollContainer = document.getElementById('main-scroll-container');
                if (scrollContainer) {
                    if (e.key === 'j' || e.key === 'ArrowDown') {
                        scrollContainer.scrollBy({ top: 50, behavior: 'smooth' });
                    }
                    if (e.key === 'k' || e.key === 'ArrowUp') {
                        scrollContainer.scrollBy({ top: -50, behavior: 'smooth' });
                    }
                    if (e.key === 'G' && e.shiftKey) {
                        scrollContainer.scrollTo({ top: scrollContainer.scrollHeight, behavior: 'smooth' });
                    }
                    if (e.key === 'g' && !e.shiftKey) {
                        // Very basic gg implementation (if pressed twice in quick succession? tricky without state)
                        // Simple fallback: 'g' goes to top for now as a simplification or we can track 'g' state.
                        // Let's just make 'g' go to top to be responsive, though 'gg' is standard.
                        scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                }
            }

        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [mode, isNavbarOpen, setMode, toggleNavbar, setNavbarOpen]);
};
