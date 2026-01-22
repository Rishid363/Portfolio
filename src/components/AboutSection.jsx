import React from "react";
import { motion } from "framer-motion";

export default function AboutSection({ profile, onCopyEmail }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl p-6 lg:p-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-900 border border-blue-200 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      <h2 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">About</h2>
      <p className="mt-3 leading-relaxed text-gray-700 dark:text-gray-300 font-medium text-sm lg:text-base">{profile.objective}</p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="p-4 rounded-xl bg-gradient-to-br from-white to-blue-50 dark:from-slate-700 dark:to-slate-800 border border-blue-100 dark:border-slate-600 hover:shadow-glow-blue transition-all duration-300 cursor-pointer"
        >
          <h3 className="font-bold text-blue-600 dark:text-blue-400 text-sm lg:text-base">Contact</h3>
          <p className="text-xs lg:text-sm mt-2 text-gray-700 dark:text-gray-300">
            {profile.phone} •{" "}
            <button onClick={onCopyEmail} className="underline text-blue-600 dark:text-blue-400 hover:text-purple-600 dark:hover:text-purple-400 font-semibold transition-colors hover:scale-105 inline-block">
              {profile.email}
            </button>
          </p>
        </motion.div>
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="p-4 rounded-xl bg-gradient-to-br from-white to-purple-50 dark:from-slate-700 dark:to-slate-800 border border-purple-100 dark:border-slate-600 hover:shadow-glow-purple transition-all duration-300 cursor-pointer"
        >
          <h3 className="font-bold text-purple-600 dark:text-purple-400 text-sm lg:text-base">Education</h3>
          <p className="text-xs lg:text-sm mt-2 text-gray-700 dark:text-gray-300">
            {profile.education[0].degree} — {profile.education[0].school} (
            {profile.education[0].cgpa})
          </p>
        </motion.div>
      </div>

      <div className="mt-6">
        <h3 className="font-bold text-lg lg:text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">Skills</h3>
        <div className="flex flex-wrap gap-2">
          {profile.skills.map((s, idx) => (
            <motion.span
              key={s}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.15, rotate: 5 }}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 border border-blue-300 dark:border-blue-600 text-gray-700 dark:text-gray-200 text-sm font-medium hover:shadow-glow-blue transition-all duration-300 cursor-pointer"
            >
              {s}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <h3 className="font-bold text-lg lg:text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">Certifications</h3>
        <ul className="mt-2 space-y-2">
          {profile.certifications.map((c, idx) => (
            <motion.li 
              key={c}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="flex items-start gap-3 hover:translate-x-2 transition-transform duration-300"
            >
              <span className="inline-block w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mt-2 flex-shrink-0 animate-pulse"></span>
              <span className="text-xs lg:text-sm text-gray-700 dark:text-gray-300">{c}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
