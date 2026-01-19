import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Home, User, BookOpen, Briefcase, HelpCircle, Mail } from 'lucide-react';
import clsx from 'clsx';

const MENU_ITEMS = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'About', path: '/about', icon: User },
    { label: 'Blogs', path: '/blogs', icon: BookOpen },
    { label: 'Projects', path: '/projects', icon: Briefcase },
    { label: 'Help', path: '/help', icon: HelpCircle },
    { label: 'Contact', path: '/contact', icon: Mail },
];

const Navbar = () => {
    const { isNavbarOpen, setNavbarOpen } = useStore();
    const navigate = useNavigate();
    const location = useLocation();
    const [focusedIndex, setFocusedIndex] = useState(0);

    // Sync focus with current path on open
    useEffect(() => {
        if (isNavbarOpen) {
            const idx = MENU_ITEMS.findIndex(item => item.path === location.pathname);
            setFocusedIndex(idx >= 0 ? idx : 0);
        }
    }, [isNavbarOpen, location.pathname]);

    // Handle Keyboard Navigation within Navbar
    useEffect(() => {
        if (!isNavbarOpen) return;

        const handleNavKeys = (e) => {
            if (e.key === 'j' || e.key === 'ArrowDown') {
                setFocusedIndex(prev => (prev + 1) % MENU_ITEMS.length);
            } else if (e.key === 'k' || e.key === 'ArrowUp') {
                setFocusedIndex(prev => (prev - 1 + MENU_ITEMS.length) % MENU_ITEMS.length);
            } else if (e.key === 'l' || e.key === 'Enter' || e.key === 'ArrowRight') {
                navigate(MENU_ITEMS[focusedIndex].path);
                setNavbarOpen(false);
            }
        };

        window.addEventListener('keydown', handleNavKeys);
        return () => window.removeEventListener('keydown', handleNavKeys);
    }, [isNavbarOpen, focusedIndex, navigate, setNavbarOpen]);

    return (
        <nav className="h-full w-64 bg-black border-r border-[#32344a] flex flex-col p-4 shadow-xl">
            <div className="text-2xl font-bold mb-8 text-blue px-2">
                ~/menu
            </div>

            <ul className="space-y-2">
                {MENU_ITEMS.map((item, index) => {
                    const Icon = item.icon;
                    const isFocused = index === focusedIndex;
                    const isActive = location.pathname === item.path;

                    return (
                        <li key={item.path}>
                            <div
                                className={clsx(
                                    "flex items-center gap-3 px-4 py-3 rounded cursor-pointer transition-all duration-200",
                                    isFocused ? "bg-blue/20 text-blue" : "text-foreground",
                                    isActive && !isFocused && "text-green",
                                    isActive && isFocused && "bg-green/20 text-green"
                                )}
                                onClick={() => {
                                    navigate(item.path);
                                    setNavbarOpen(false);
                                }}
                            >
                                <Icon size={20} />
                                <span className="font-medium">{item.label}</span>
                                {isFocused && <span className="ml-auto text-xs">⏎</span>}
                            </div>
                        </li>
                    );
                })}
            </ul>

            <div className="mt-auto text-xs text-center text-[#565f89]">
                [j] down • [k] up • [l] select
            </div>
        </nav>
    );
};

export default Navbar;
