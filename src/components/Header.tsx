// src/components/layout/Header.tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield } from "lucide-react"; // Use the correct icon for ImageShield
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-6xl mb-12"
    >
      <div className="flex items-center justify-between">
        {/* Logo/Brand Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
            <div className="relative bg-gradient-to-br from-blue-600 to-cyan-500 p-2 rounded-xl">
              <Shield className="w-5 h-5 text-white" />
            </div>
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">
            ImageShield
          </span>
        </Link>
        
        {/* Navigation */}
        <nav className="flex items-center gap-4">
          <ThemeToggle />
        </nav>
      </div>
    </motion.header>
  );
}