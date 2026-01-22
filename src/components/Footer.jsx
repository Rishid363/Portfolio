import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Footer({ name }) {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-8 lg:mt-12 text-center text-xs lg:text-sm opacity-70 dark:opacity-60 hover:opacity-100 transition-opacity duration-300 pb-4 flex items-center justify-center gap-1"
    >
      <span>Made with</span>
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 2 }}
      >
        <Heart size={14} className="text-red-500 fill-red-500" />
      </motion.div>
      <span>by {name} — {new Date().getFullYear()}</span>
    </motion.footer>
  );
}
