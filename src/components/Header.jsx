import React, { useState } from "react";
import { Moon, Sun, Github, Linkedin, ChevronDown } from "lucide-react";

export default function Header({ dark, setDark, profile }) {
  const [showQuickActions, setShowQuickActions] = useState(false);

  return (
    <header className="sticky top-0 z-20 rounded-2xl bg-gradient-to-r from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 border border-blue-100 dark:border-slate-700 shadow-lg backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95">
      <div className="flex items-center justify-between p-4 lg:p-6 gap-4">
        <div className="flex-1">
          <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent truncate">
            {profile.name}
          </h1>
          <p className="text-xs lg:text-sm opacity-70 mt-1 font-medium truncate">
            {profile.title}
          </p>
          <p className="hidden sm:block text-xs opacity-60 mt-0.5">
            {profile.location}
          </p>
        </div>
        
        <div className="flex items-center gap-2 lg:gap-3">
          <div className="relative">
            <button
              onClick={() => setShowQuickActions(!showQuickActions)}
              className="p-2 rounded-lg border border-blue-300 dark:border-purple-500 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-600 dark:text-blue-300 hover:shadow-glow-blue hover:scale-110 transition-all lg:hidden"
              aria-label="Quick actions"
            >
              <ChevronDown size={18} />
            </button>
            
            {showQuickActions && (
              <div className="absolute right-0 top-full mt-2 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-blue-200 dark:border-slate-700 overflow-hidden">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors"
                >
                  <Github size={16} /> GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2 hover:bg-purple-50 dark:hover:bg-slate-700 transition-colors border-t border-blue-100 dark:border-slate-700"
                >
                  <Linkedin size={16} /> LinkedIn
                </a>
              </div>
            )}
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="hidden lg:flex p-2 rounded-lg border border-blue-300 dark:border-purple-500 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-700 dark:to-slate-800 items-center gap-2 hover:shadow-glow-blue hover:border-blue-500 transition-all text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 group"
          >
            <Github size={16} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">GitHub</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hidden lg:flex p-2 rounded-lg border border-purple-300 dark:border-pink-500 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-slate-700 dark:to-slate-800 items-center gap-2 hover:shadow-glow-pink hover:border-pink-500 transition-all text-gray-700 dark:text-gray-200 hover:text-pink-600 dark:hover:text-pink-400 group"
          >
            <Linkedin size={16} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm font-medium">LinkedIn</span>
          </a>
          
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-full border border-blue-300 dark:border-purple-500 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-600 dark:text-blue-300 hover:shadow-glow-blue hover:scale-110 transition-all"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
