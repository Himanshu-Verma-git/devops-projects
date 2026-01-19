import React from 'react';
import { useStore } from '../store/useStore';

const Home = () => {
    const { setMode } = useStore();

    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-6xl font-bold text-blue mb-4 animate-pulse">
                Terminal Blog
            </h1>
            <p className="text-xl text-green mb-8">
                Welcome to my digital garden.
            </p>
            <div className="border border-[#32344a] bg-black p-6 rounded-lg max-w-lg text-left shadow-lg">
                <p className="text-yellow mb-2 font-bold">Quick Start:</p>
                <ul className="space-y-2 text-sm text-foreground">
                    <li><span className="text-magenta font-bold">n</span> - Toggle Navigation Menu</li>
                    <li><span className="text-magenta font-bold">j / k</span> - Scroll page</li>
                    <li><span className="text-magenta font-bold">f</span> - Hint Mode (Follow links)</li>
                    <li><span className="text-magenta font-bold">i</span> - Insert Mode (Typing)</li>
                </ul>
            </div>

            <div className="mt-8 text-xs text-gray-500">
                Press <span className="bg-gray-800 px-1 rounded text-gray-300">n</span> to explore.
            </div>
        </div>
    );
};

export default Home;
