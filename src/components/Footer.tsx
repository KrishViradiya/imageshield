// src/components/layout/Footer.tsx
"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full max-w-6xl mt-32 md:mt-48 text-center">
      <div className="py-8 border-t border-gray-200 dark:border-gray-800">
        <div className="flex justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
          {/* We'll create these pages later for AdSense */}
          <Link href="/privacy" className="hover:underline">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:underline">
            Terms of Service
          </Link>
        </div>
        <p className="mt-6 text-sm text-gray-500">
          © {new Date().getFullYear()} ImageShield. All rights reserved.
        </p>
      </div>
    </footer>
  );
}