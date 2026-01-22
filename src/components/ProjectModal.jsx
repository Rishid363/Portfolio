import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="max-w-2xl w-full bg-white dark:bg-slate-800 rounded-2xl p-6 lg:p-8 shadow-2xl border border-blue-100 dark:border-slate-700"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-start gap-4 mb-4">
            <div className="flex-1">
              <h3 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {project.title}
              </h3>
              <p className="text-sm opacity-70 mt-2 text-gray-600 dark:text-gray-400">{project.tech}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors group"
              aria-label="Close modal"
            >
              <X size={24} className="group-hover:scale-110 transition-transform" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Description</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{project.desc}</p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.split(", ").map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 text-blue-700 dark:text-blue-200 text-sm font-medium hover:shadow-glow-blue transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200 dark:border-slate-600 flex flex-col sm:flex-row gap-3">
              {project.links?.repo && (
                <a
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105 group"
                  href={project.links.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={18} className="group-hover:rotate-12 transition-transform" /> View Repository
                </a>
              )}
              {project.links?.demo && (
                <a
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-blue-300 dark:border-purple-500 hover:bg-blue-50 dark:hover:bg-slate-700 text-blue-600 dark:text-blue-400 font-semibold transition-all hover:scale-105 group"
                  href={project.links.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" /> Live Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
