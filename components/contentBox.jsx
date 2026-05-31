"use client";

export default function ContentBox({ color }) {
    return (
        <div className="w-full max-w-md mt-12 h-48 rounded-lg transition-all duration-500"
            style={{ backgroundColor: color }}>
        </div>
    );
}