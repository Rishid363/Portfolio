import React from "react";
import { Send } from "lucide-react";

export default function ContactSection({
  form,
  setForm,
  onSubmit,
  sent,
  email,
}) {
  return (
    <section id="contact-section" className="rounded-2xl p-6 lg:p-8 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-slate-800 dark:to-slate-900 border border-purple-200 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-300">
      <h3 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">Get In Touch</h3>
      
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 block mb-2">Your Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full p-3 rounded-lg border border-purple-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-purple-500 focus:shadow-glow-purple transition-all duration-300"
              placeholder="John Doe"
              required
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 block mb-2">Your Email</label>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full p-3 rounded-lg border border-purple-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-purple-500 focus:shadow-glow-purple transition-all duration-300"
              placeholder="john@example.com"
              type="email"
              required
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 block mb-2">Message</label>
          <textarea
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full p-3 rounded-lg border border-purple-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:border-purple-500 focus:shadow-glow-purple transition-all duration-300"
            placeholder="Your message here..."
            rows={5}
            required
          />
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button 
            type="submit" 
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold flex items-center gap-2 shadow-lg hover:shadow-glow-pink transition-all duration-300 transform hover:scale-105"
          >
            <Send size={18} /> Send Message
          </button>
          {sent && (
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold animate-pulse">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Mail client opened — please send to complete.
            </div>
          )}
        </div>
      </form>
    </section>
  );
}
