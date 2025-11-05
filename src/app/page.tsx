// src/app/page.tsx

import { FeatureSection } from "@/components/FeatureSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ImageTool } from "@/components/ImageTool";

// Import the new components from their proper directories


export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-cyan-50/30 dark:from-gray-950 dark:via-blue-950/20 dark:to-cyan-950/20">
      
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>
      
      <main className="relative flex min-h-screen flex-col items-center p-6 sm:p-12 md:p-24">
        
        {/* Our new, clean, component-based layout */}
        <Header />
        <Hero />
        <ImageTool />
        <FeatureSection />
        <Footer />
        
      </main>

      {/* Your original gradient animation style */}

    </div>
  );
}