import React from 'react';
import { useStore } from '../store/useStore';

const CommandBox = () => {
    const { currentLocation, mode } = useStore();

    return (
        <div className="flex items-center w-full text-sm">
            <span className="text-green font-bold mr-2">➜</span>
            <span className="text-blue mr-2">~{currentLocation}</span>
            <span className="flex-1"></span>
            <div className={`px-2 py-0.5 rounded text-xs font-bold ${mode === 'NORMAL' ? 'bg-blue text-black' :
                    mode === 'INSERT' ? 'bg-green text-black' :
                        mode === 'HINT' ? 'bg-yellow text-black' :
                            'bg-red text-black'
                }`}>
                {mode}
            </div>
        </div>
    );
};

export default CommandBox;
