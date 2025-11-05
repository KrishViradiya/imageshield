// src/components/landing/FeatureSection.tsx
"use client";

import { motion } from "framer-motion";
import { Lock, Zap, Award } from "lucide-react";

// This is our custom animated SVG. It SHOWS the privacy.
const PrivacyAnimation = () => (
  <svg width="100%" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Your Computer */}
    <motion.rect
      x="50" y="100" width="120" height="100" rx="10"
      className="fill-blue-500/20 stroke-blue-500" strokeWidth="2"
    />
    <text x="110" y="155" textAnchor="middle" className="font-semibold fill-gray-900 dark:fill-white">
      Your PC
    </text>

    {/* The Cloud Server */}
    <motion.rect
      x="230" y="100" width="120" height="100" rx="10"
      className="fill-gray-500/20 stroke-gray-500" strokeWidth="2"
    />
    <text x="290" y="155" textAnchor="middle" className="font-semibold fill-gray-900 dark:fill-white">
      Cloud Server
    </text>

    {/* File Icon (Our path) */}
    <motion.g
      initial={{ x: 80, y: 50, opacity: 0 }}
      whileInView={{ opacity: [0, 1, 1, 0] }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
    >
      <rect x="0" y="0" width="40" height="50" rx="5" className="fill-green-500" />
      <text x="20" y="30" textAnchor="middle" className="fill-white font-bold">.jpg</text>
    </motion.g>

    {/* Green "Local" Path (a loop) */}
    <motion.path
      d="M100 100 Q 100 70 130 70 L 140 70 Q 170 70 170 100"
      strokeDasharray="4"
      className="stroke-green-500"
      strokeWidth="3"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1, ease: "easeInOut", delay: 1.5 }}
    />

    {/* Red "Upload" Path with X */}
    <motion.line
      x1="170" y1="125" x2="230" y2="125"
      className="stroke-red-500"
      strokeWidth="3"
      strokeDasharray="5 5"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, ease: "easeInOut", delay: 0.5 }}
    />
    <motion.g
      className="stroke-red-500"
      strokeWidth="4"
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, delay: 1 }}
    >
      <line x1="190" y1="115" x2="210" y2="135" />
      <line x1="190" y1="135" x2="210" y2="115" />
    </motion.g>
  </svg>
);

export function FeatureSection() {
  return (
    <div className="w-full max-w-6xl mt-32 md:mt-48">
      {/* Animated Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left Column: The Animation */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <PrivacyAnimation />
        </motion.div>
        
        {/* Right Column: The Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="flex items-center gap-3">
            <Lock className="w-8 h-8 text-green-500" />
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              100% Private & Offline
            </h2>
          </div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Your images **never leave your computer.** All conversion and
            resizing happens instantly in your browser. We never see,
            touch, or store your files.
          </p>

          <div className="mt-10 flex items-center gap-3">
            <Zap className="w-8 h-8 text-blue-500" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Instant Speed, No Uploads
            </h3>
          </div>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            Since nothing is uploaded, your conversions are instant.
            No more waiting for big files to go to a server and back.
          </p>
          
          <div className="mt-10 flex items-center gap-3">
            <Award className="w-8 h-8 text-purple-500" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Completely Free, No Limits
            </h3>
          </div>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            This tool costs us $0 to run, so we charge you $0.
            Convert 1 file or 1,000. No daily limits, no file size
            caps, and no "Pro" version.
          </p>
        </motion.div>
      </div>
    </div>
  );
}