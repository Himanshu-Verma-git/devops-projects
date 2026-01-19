import { create } from 'zustand';

export const useStore = create((set, get) => ({
    mode: 'NORMAL', // NORMAL, INSERT, HINT, COMMAND
    isNavbarOpen: false,
    currentLocation: '/blogs', // For display in command box
    inputBuffer: '', // For command mode or insert mode

    setMode: (mode) => set({ mode }),
    toggleNavbar: () => set((state) => ({ isNavbarOpen: !state.isNavbarOpen })),
    setNavbarOpen: (isOpen) => set({ isNavbarOpen: isOpen }),
    setCurrentLocation: (loc) => set({ currentLocation: loc }),
    setInputBuffer: (text) => set({ inputBuffer: text }),
}));
