import React from "react";
import { Mail, Github, Linkedin, MessageSquare } from "lucide-react";

export default function SideBar({ profile, onMobileMenuItemClick }) {
  return (
    <aside className="rounded-2xl p-4 lg:p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 border border-blue-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300">
      <h3 className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Quick Links</h3>
      <div className="mt-4 flex flex-col gap-2 lg:gap-3">
        <a
          className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-blue-100 to-blue-50 dark:from-blue-900 dark:to-slate-800 border border-blue-200 dark:border-blue-700 text-blue-600 dark:text-blue-400 hover:shadow-glow-blue hover:border-blue-500 hover:scale-105 transition-all duration-300 font-medium group cursor-pointer"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          onClick={onMobileMenuItemClick}
        >
          <Github size={18} className="group-hover:rotate-12 transition-transform" /> GitHub
        </a>
        <a
          className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-blue-100 to-purple-100 dark:from-slate-800 dark:to-purple-900 border border-purple-200 dark:border-purple-700 text-purple-600 dark:text-purple-400 hover:shadow-glow-purple hover:border-purple-500 hover:scale-105 transition-all duration-300 font-medium group cursor-pointer"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          onClick={onMobileMenuItemClick}
        >
          <Linkedin size={18} className="group-hover:rotate-12 transition-transform" /> LinkedIn
        </a>
        <a 
          className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900 dark:to-slate-800 border border-pink-200 dark:border-pink-700 text-pink-600 dark:text-pink-400 hover:shadow-glow-pink hover:border-pink-500 hover:scale-105 transition-all duration-300 font-medium group cursor-pointer" 
          href={`mailto:${profile.email}`}
          onClick={onMobileMenuItemClick}
        >
          <Mail size={18} className="group-hover:rotate-12 transition-transform" /> Email me
        </a>
        <button
          onClick={() => {
            const contactSection = document.getElementById("contact-section");
            contactSection?.scrollIntoView({ behavior: "smooth" });
            onMobileMenuItemClick?.();
          }}
          className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 border border-purple-200 dark:border-purple-700 text-purple-600 dark:text-purple-400 hover:shadow-glow-purple hover:border-purple-500 hover:scale-105 transition-all duration-300 font-medium group cursor-pointer"
        >
          <MessageSquare size={18} className="group-hover:rotate-12 transition-transform" /> Contact
        </button>
      </div>

      <div className="mt-6 p-4 rounded-lg bg-gradient-to-br from-white to-blue-50 dark:from-slate-700 dark:to-slate-800 border border-blue-100 dark:border-slate-600 hover:shadow-glow-blue transition-all duration-300">
        <h4 className="font-bold text-blue-600 dark:text-blue-400 text-sm flex items-center gap-2">
          <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></span>
          Interests
        </h4>
        <p className="text-sm mt-2 text-gray-700 dark:text-gray-300">
          Building web apps, learning cloud services, and experimenting with UI/UX design.
        </p>
      </div>

      <div className="mt-4 p-3 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900 dark:to-pink-900 border border-purple-100 dark:border-purple-700">
        <p className="text-xs font-semibold text-purple-600 dark:text-purple-300">Available for freelance & internship opportunities</p>
      </div>
    </aside>
  );
}
