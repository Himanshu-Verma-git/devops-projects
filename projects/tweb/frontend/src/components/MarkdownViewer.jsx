import React from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import clsx from 'clsx';
// Simple highlighting or styling via Tailwind prose
// We will custom style elements to match Tokyo Night

const MarkdownViewer = ({ content }) => {
    return (
        <div className="prose prose-invert max-w-none prose-pre:bg-[#1a1b26] prose-pre:border prose-pre:border-[#32344a]">
            <Markdown
                remarkPlugins={[remarkGfm]}
                components={{
                    h1: ({ node, ...props }) => <h1 className="text-3xl font-bold text-blue mb-4 border-b border-[#32344a] pb-2" {...props} />,
                    h2: ({ node, ...props }) => <h2 className="text-2xl font-bold text-green mb-3 mt-6" {...props} />,
                    h3: ({ node, ...props }) => <h3 className="text-xl font-bold text-yellow mb-2 mt-4" {...props} />,
                    p: ({ node, ...props }) => <p className="text-foreground mb-4 leading-relaxed" {...props} />,
                    a: ({ node, ...props }) => <a className="text-cyan hover:underline cursor-pointer" {...props} />,
                    code: ({ node, inline, className, children, ...props }) => {
                        const match = /language-(\w+)/.exec(className || '')
                        return !inline ? (
                            <code className={clsx("block bg-black p-4 rounded text-sm font-mono overflow-x-auto my-4 text-orange", className)} {...props}>
                                {children}
                            </code>
                        ) : (
                            <code className="bg-black/50 px-1.5 py-0.5 rounded text-magenta font-mono text-sm" {...props}>
                                {children}
                            </code>
                        )
                    },
                    ul: ({ node, ...props }) => <ul className="list-disc list-inside mb-4 ml-4" {...props} />,
                    ol: ({ node, ...props }) => <ol className="list-decimal list-inside mb-4 ml-4" {...props} />,
                    blockquote: ({ node, ...props }) => <blockquote className="border-l-4 border-blue pl-4 italic text-gray-400 my-4" {...props} />,
                }}
            >
                {content}
            </Markdown>
        </div>
    );
};

export default MarkdownViewer;
