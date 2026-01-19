import React, { useEffect, useState } from 'react';
import { useStore } from '../store/useStore';

// Helper to generate hint strings (a, b, ... aa, ab, ...)
const generateHints = (count) => {
    const chars = 'asdfghjklqwertyuiopzxcvbnm';
    const hints = [];
    for (let i = 0; i < count; i++) {
        // Simple single char generation for now, can extend to 2 chars if needed
        // If count > 26, should use 2 chars
        if (i < chars.length) {
            hints.push(chars[i]);
        } else {
            // minimal fallback for now
            hints.push('z' + i);
        }
    }
    return hints;
};

const HintOverlay = () => {
    const { setMode } = useStore();
    const [hints, setHints] = useState([]);
    const [input, setInput] = useState('');

    useEffect(() => {
        // scan DOM for clickable elements
        // This is a naive implementation; in a real complex app, we might need a more robust way to find elements
        // but for this blog, getting 'a', 'button' and '.clickable' is explicit enough.
        const elements = Array.from(document.querySelectorAll('a, button, [role="button"], input, textarea'));

        // Filter out invisible elements if possible (basic check)
        const visibleElements = elements.filter(el => {
            const rect = el.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0 &&
                rect.top >= 0 && rect.left >= 0 &&
                rect.bottom <= window.innerHeight && rect.right <= window.innerWidth;
        });

        const generated = generateHints(visibleElements.length);
        const hintsMap = visibleElements.map((el, i) => ({
            el,
            label: generated[i],
            rect: el.getBoundingClientRect(),
        }));

        setHints(hintsMap);

        const handleKeyPress = (e) => {
            // Hint mode key handling
            // Allow typing hint chars
            if (e.key === 'Escape') {
                setMode('NORMAL');
                return;
            }

            // Check if key matches start of any hint
            const char = e.key.toLowerCase();
            const newInput = input + char; // Note: 'input' state in closure is stale in this listener!
            // We need to use functional update or ref, but easier to just use local var if we reconstruct logic
            // Actually, best to just use a ref for 'current input' or re-bind.
            // Let's rely on re-render for simplicity? No, listeners need dependencies.
        };
        // Changing listener approach to rely on window event inside effect with dependency on 'input'
        // But 'input' changes on every keypress, re-attaching listener is okay.
    }, []); // Run once on mount (when mode switches to HINT)

    // Separate effect for key handling to include 'input' dependency
    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === 'Escape') return; // Handled global or local
            if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) return;

            const char = e.key.toLowerCase();
            const newInput = input + char;
            setInput(newInput);

            // Check matches
            const match = hints.find(h => h.label === newInput);
            if (match) {
                match.el.click();
                match.el.focus();
                setMode('NORMAL');
            } else {
                // Check if any starts with this prefix
                const possible = hints.some(h => h.label.startsWith(newInput));
                if (!possible) {
                    // Invalid key, reset input or stay? Resetting is better UX
                    setInput('');
                    // flash error?
                }
            }
        };

        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [input, hints, setMode]);


    return (
        <div className="fixed inset-0 z-[100] pointer-events-none">
            {hints.map((hint, i) => {
                // Skip if doesn't match current input prefix
                if (!hint.label.startsWith(input)) return null;

                return (
                    <div
                        key={i}
                        className="absolute bg-yellow text-black font-bold text-xs px-1 rounded shadow-md border border-white"
                        style={{
                            top: hint.rect.top + window.scrollY, // Adjust if using scroll container
                            left: hint.rect.left + window.scrollX,
                        }}
                    >
                        <span className="text-gray-500">{input}</span>
                        <span>{hint.label.slice(input.length)}</span>
                    </div>
                );
            })}
        </div>
    );
};

export default HintOverlay;
