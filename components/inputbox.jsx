"use client";
import { useState, useRef } from 'react';
import ContentBox from './contentBox';

export default function InBox() {
    const inputRef = useRef<HTMLInputElement>(null);
    const [color, setColor] = useState('');

    const handleSubmission = async () => {
        const prompt = inputRef.current?.value.trim();
        if (!prompt) return;

        try {
            const res = await fetch('/api/ollama/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt })
            });
            const data = await res.json();
            setColor(data.color);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="w-full max-w-md mt-12">
            <div className="mb-4">
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Enter your vibe"
                    className="w-full px-4 py-3 border border-gray-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
            </div>
            <button
                onClick={handleSubmission}
                className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
            >
                Submit
            </button>
            <ContentBox color={color} />
        </div>
    );
}