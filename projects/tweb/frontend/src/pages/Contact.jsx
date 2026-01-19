import React from 'react';

const Contact = () => {
    return (
        <div className="max-w-3xl mx-auto flex flex-col items-center justify-center h-[60vh]">
            <h1 className="text-4xl font-bold text-blue mb-8">Contact Me</h1>
            <div className="space-y-4 text-center">
                <p>Email: <a href="mailto:hello@example.com" className="text-green hover:underline">hello@example.com</a></p>
                <p>GitHub: <a href="https://github.com/example" className="text-green hover:underline">@example</a></p>
                <p>Twitter: <a href="https://twitter.com/example" className="text-green hover:underline">@example</a></p>
            </div>

            <div className="mt-12 p-4 border border-[#32344a] rounded bg-black/50">
                <p className="text-yellow text-sm">Message me using standard communication protocols.</p>
            </div>
        </div>
    );
};

export default Contact;
