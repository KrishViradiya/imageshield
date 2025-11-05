// src/components/landing/Hero.tsx
"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

// StatCard is part of the Hero
const StatCard = ({
  label,
  value,
  delay,
}: {
  label: string;
  value: string | number;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ delay, duration: 0.4, ease: "easeOut" }}
    className="relative group"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all opacity-0 group-hover:opacity-100"></div>
    <div className="relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 dark:border-gray-800/50 shadow-lg hover:shadow-xl transition-all">
      <div className="text-3xl font-bold bg-gradient-to-br from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-1">
        {value}
      </div>
      <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
        {label}
      </div>
    </div>
  </motion.div>
);

export function Hero() {
  return (
    <div className="w-full max-w-6xl">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center mb-12"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 mb-6"
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
            100% Offline & Private
          </span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-gray-900 dark:text-white mb-6">
          Convert Images{" "}
          <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
            Instantly
          </span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          A free, private, and blazing-fast tool to convert, resize,
          and compress your images.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Privacy" value="100%" delay={0.3} />
        <StatCard label="Speed" value="Instant" delay={0.35} />
        <StatCard label="Cost" value="Free" delay={0.4} />
        <StatCard label="Server" value="None" delay={0.45} />
      </div>
      <style jsx>{`
        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
}