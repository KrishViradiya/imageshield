// src/components/LandingContent.tsx
"use client";

import { motion } from "framer-motion";
import { Lock, Zap, Award } from "lucide-react";

export function LandingContent() {
  return (
    <div className="w-full max-w-6xl mt-32 md:mt-48">
      {/* Section Header */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          Your Files Never Leave Your Browser.
        </h2>
        <p className="mt-6 text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          We built a tool that is fundamentally different. We don't need
          your data, so we never ask for it.
        </p>
      </motion.div>

      {/* Animated Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
        
        {/* Feature 1: 100% Private */}
        <motion.div
          className="flex flex-col p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full">
            <Lock className="w-8 h-8 text-green-600 dark:text-green-300" />
          </div>
          <h3 className="mt-6 text-2xl font-bold text-gray-900 dark:text-white">
            100% Private & Offline
          </h3>
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            Your images **never leave your computer.** All conversion and
            resizing happens instantly in your browser. We never see,
Do (or store) your files.
          </p>
        </motion.div>

        {/* Feature 2: Instant Speed */}
        <motion.div
          className="flex flex-col p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full">
            <Zap className="w-8 h-8 text-blue-600 dark:text-blue-300" />
          </div>
          <h3 className="mt-6 text-2xl font-bold text-gray-900 dark:text-white">
            Instant Speed
          </h3>
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            Since there are no uploads or downloads, your conversions are
            **instant.** No more waiting for big files to go to a server
            and come back.
          </p>
        </motion.div>

        {/* Feature 3: No Limits */}
        <motion.div
          className="flex flex-col p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full">
            <Award className="w-8 h-8 text-purple-600 dark:text-purple-300" />
          </div>
          <h3 className="mt-6 text-2xl font-bold text-gray-900 dark:text-white">
            Completely Free, No Limits
          </h3>
          <p className="mt-4 text-base text-gray-600 dark:text-gray-400">
            Because it costs us $0 to run, we charge you $0 to use.
            Convert 1 file or 1,000 files. No daily limits, no file size
            caps, and no "Pro" version.
          </p>
        </motion.div>
      </div>
    </div>
  );
}