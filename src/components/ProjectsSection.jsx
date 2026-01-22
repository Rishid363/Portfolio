import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function ProjectsSection({ projects, onSelectProject }) {
  return (
    <div className="space-y-4">
      <h3 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">Projects</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
        {projects.map((p, idx) => (
          <motion.article
            key={p.id}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
            className="project-card p-5 lg:p-6 rounded-xl border border-blue-200 dark:border-slate-700 bg-gradient-to-br from-white to-blue-50 dark:from-slate-800 dark:to-slate-900 cursor-pointer group transition-all duration-300 hover:shadow-glow-blue"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"></div>
            
            <h4 className="font-bold text-base lg:text-lg text-gray-900 dark:text-white relative z-10">{p.title}</h4>
            <p className="text-sm opacity-70 mt-2 text-gray-700 dark:text-gray-300 relative z-10 line-clamp-2">{p.desc}</p>
            <p className="text-xs mt-3 font-mono bg-gradient-to-r from-blue-100 to-purple-100 dark:from-slate-700 dark:to-slate-600 px-3 py-1 rounded-lg w-fit text-blue-800 dark:text-blue-200 relative z-10 hover:shadow-glow-blue transition-all">Tech: {p.tech}</p>
            
            <div className="mt-4 flex flex-wrap items-center gap-2 lg:gap-3 relative z-10">
              <button
                onClick={() => onSelectProject(p)}
                className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-purple-600 dark:hover:text-purple-400 underline decoration-2 underline-offset-2 hover:decoration-purple-500 transition-all duration-300 hover:scale-110"
              >
                View details
              </button>
              {p.links?.repo && (
                <a
                  href={p.links.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold flex items-center gap-1 text-purple-600 dark:text-purple-400 hover:text-pink-600 dark:hover:text-pink-400 transition-all duration-300 hover:scale-110 group/link"
                >
                  Repo <ExternalLink size={14} className="group-hover/link:rotate-45 transition-transform" />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
