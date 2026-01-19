import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { useKeyHandler } from '../hooks/useKeyHandler';
import Navbar from './Navbar';
import CommandBox from './CommandBox';
import HintOverlay from './HintOverlay';

const Layout = () => {
    useKeyHandler();
    const { isNavbarOpen, setCurrentLocation, mode } = useStore();
    const location = useLocation();

    useEffect(() => {
        setCurrentLocation(location.pathname);
    }, [location, setCurrentLocation]);

    return (
        <div className="flex h-screen w-screen bg-background text-foreground font-mono overflow-hidden">
            {/* Modal Navigation (Navbar) */}
            <div className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-200 ease-in-out ${isNavbarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <Navbar />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full relative">
                {/* Command Box */}
                <div className="h-10 border-b border-black bg-black/50 flex items-center px-4 shrink-0 relative">
                    {/* Hamburger Menu Trigger */}
                    <button
                        onClick={() => useStore.getState().toggleNavbar()}
                        className="mr-4 text-blue hover:text-green focus:outline-none"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </button>
                    <CommandBox />
                </div>

                {/* Page Content */}
                <div id="main-scroll-container" className="flex-1 overflow-y-auto relative p-8 scroll-smooth">
                    <Outlet />
                    {/* Hint Overlay */}
                    {mode === 'HINT' && <HintOverlay />}
                </div>
            </div>
        </div>
    );
};

export default Layout;
