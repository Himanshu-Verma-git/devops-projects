import React from 'react';

const Help = () => {
    const bindings = [
        { key: 'n / N', desc: 'Toggle Navbar' },
        { key: 'j / k', desc: 'Scroll Down / Up (Normal Mode)' },
        { key: 'gg / G', desc: 'Scroll to Top / Bottom' },
        { key: 'f', desc: 'Enter Hint Mode (Follow links)' },
        { key: 'i', desc: 'Enter Insert Mode' },
        { key: 'Esc', desc: 'Exit Mode / Close Menus' },
    ];

    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-blue mb-8 border-b border-[#32344a] pb-4">Help & Keybindings</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bindings.map((b, i) => (
                    <div key={i} className="flex items-center justify-between border border-[#32344a] bg-black p-4 rounded hover:border-blue transition-colors">
                        <span className="text-magenta font-bold font-mono text-lg">{b.key}</span>
                        <span className="text-foreground text-sm">{b.desc}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Help;
