import React from 'react';
import MarkdownViewer from '../components/MarkdownViewer';

const content = `
# About Me

Hi, I'm a developer who loves terminals, Vim, and efficiency. This website is an experiment in bringing that CLI experience to the web.

## Why this theme?
Tokyo Night is soothing, high contrast, and beautiful. Perfect for late night coding sessions.

## Tech Stack
- React
- Vite
- TailwindCSS
- Node.js
- Docker
`;

const About = () => {
    return (
        <div className="max-w-3xl mx-auto">
            <MarkdownViewer content={content} />
        </div>
    );
};

export default About;
