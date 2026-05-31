"use client";

export default function ShowNav(){
    return(
        <nav className="w-full bg-white dark:bg-zinc-900 shadow-md border-b border-gray-200 dark:border-zinc-700">
            <ul className="flex items-center justify-start gap-8 px-6 py-4 max-w-3xl">
                <li><a href="./app/page.tsx" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors duration-200">Vibe page</a></li>
                <li><a href="./app/profile.tsx" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors duration-200">Profile</a></li>
            </ul>
        </nav>
    )
}