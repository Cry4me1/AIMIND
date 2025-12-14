'use client';

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Search } from "lucide-react";
import { useFluxStore } from "../store/useFluxStore";
import { useEffect, useState } from "react";
import { analyzeIntent } from "../actions";

export default function NavBar() {
  const { prompt, setPrompt, startAnalysis, finishAnalysis, reset } = useFluxStore();
  const [localPrompt, setLocalPrompt] = useState(prompt);

  const handleSubmit = async () => {
    if (!localPrompt.trim()) return;
    setPrompt(localPrompt);
    startAnalysis();
    try {
      const result = await analyzeIntent(localPrompt);
      finishAnalysis(result);
    } catch (error) {
      console.error("Analysis failed", error);
      // Handle error state if needed
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-white/5 bg-black/50 backdrop-blur-xl"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-3" onClick={reset} role="button">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/10">
          <Sparkles className="h-4 w-4 text-purple-400" />
        </div>
        <span className="text-sm font-medium uppercase tracking-widest text-white/80">
          FluxOS
        </span>
      </div>

      <div className="flex-1 max-w-2xl mx-8">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-white/30 group-focus-within:text-purple-400 transition-colors" />
          </div>
          <input
            type="text"
            value={localPrompt}
            onChange={(e) => setLocalPrompt(e.target.value)}
            onKeyDown={handleKeyDown}
            className="block w-full rounded-full border border-white/10 bg-white/5 py-2 pl-10 pr-4 leading-5 text-white placeholder-white/30 focus:border-purple-500/50 focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-purple-500/50 sm:text-sm transition-all"
            placeholder="告诉 AI 你的新目标..."
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-500 opacity-80" />
      </div>
    </motion.header>
  );
}
