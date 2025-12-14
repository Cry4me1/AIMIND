"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Command, Brain } from "lucide-react";
import { useFluxStore } from "./store/useFluxStore";
import { analyzeIntent } from "./actions";
import NavBar from "./components/NavBar";
import Dashboard from "./components/Dashboard";

export default function Home() {
  const { 
    isAnalyzing, 
    hasAnalyzed, 
    startAnalysis, 
    finishAnalysis, 
    setPrompt 
  } = useFluxStore();

  const [isExpanded, setIsExpanded] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // 处理意图分析
  const handleIntentAnalysis = async (input: string) => {
    if (!input.trim()) return;
    
    // 立即收起键盘等
    inputRef.current?.blur();
    
    setPrompt(input);
    startAnalysis();

    try {
      const result = await analyzeIntent(input);
      finishAnalysis(result);
    } catch (e) {
      console.error(e);
      // 这里应该处理错误，比如恢复状态
    }
  };

  // 处理键盘事件
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim()) {
      handleIntentAnalysis(inputValue);
    }
    if (e.key === "Escape") {
      setIsExpanded(false);
      setIsFocused(false);
      inputRef.current?.blur();
    }
  };

  // 展开并聚焦
  const expandAndFocus = useCallback(() => {
    setIsExpanded(true);
  }, []);

  // 展开时自动聚焦输入框
  useEffect(() => {
    if (isExpanded && inputRef.current && !isAnalyzing && !hasAnalyzed) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [isExpanded, isAnalyzing, hasAnalyzed]);

  // 点击外部收起
  useEffect(() => {
    if (!isExpanded) return;
    
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node) &&
        !inputValue.trim()
      ) {
        setIsExpanded(false);
        setIsFocused(false);
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener("mousedown", handleClickOutside);
    }, 200);
    
    return () => {
      clearTimeout(timer);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [inputValue, isExpanded]);

  const suggestions = [
    "完成产品报告",
    "学习 React 框架",
    "准备明天的会议",
    "整理本周任务",
  ];

  const appleEase = "cubic-bezier(0.25, 0.1, 0.25, 1)";
  const appleBounce = "cubic-bezier(0.34, 1.56, 0.64, 1)";
  const appleOutExpo = "cubic-bezier(0.19, 1, 0.22, 1)";
  const appleOutExpoEase: [number, number, number, number] = [0.19, 1, 0.22, 1]; // Framer motion compatible array

  if (hasAnalyzed) {
    return (
      <main className="relative min-h-screen bg-black">
        <NavBar />
        <Dashboard />
      </main>
    );
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6">
       {/* 主交互区域 */}
       <div
        ref={containerRef}
        className="flex flex-col items-center"
      >
         {/* Logo 徽标 - 仅在未分析且未在分析中显示，或者保持显示直到转场 */}
         <AnimatePresence>
            {!isAnalyzing && (
                <motion.div 
                className="glass-card mb-8 flex items-center gap-3 px-6 py-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: appleOutExpoEase }}
                >
                <Sparkles className="h-5 w-5 text-purple-400" />
                <span className="text-sm font-medium uppercase tracking-widest text-white/60">
                    FluxOS
                </span>
                </motion.div>
            )}
         </AnimatePresence>

         {isAnalyzing ? (
             <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center"
             >
                <div className="relative">
                    <div className="absolute inset-0 animate-ping rounded-full bg-purple-500/20 duration-1000" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white/10 backdrop-blur-xl border border-white/20">
                        <Brain className="h-8 w-8 text-purple-400 animate-pulse" />
                    </div>
                </div>
                <p className="mt-8 text-lg font-light text-white/60 animate-pulse">
                    正在构建思维空间...
                </p>
             </motion.div>
         ) : (
             <motion.div 
                className="relative flex flex-col items-center"
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
             >
                  {/* 问候文字 */}
                  <button
                    type="button"
                    className="cursor-pointer select-none border-none bg-transparent text-center focus:outline-none"
                    onMouseEnter={expandAndFocus}
                    onClick={expandAndFocus}
                    aria-label="点击展开输入框"
                  >
                    <h1
                      className="text-4xl font-light text-white/80 sm:text-5xl md:text-6xl"
                      style={{
                        transform: isExpanded 
                          ? "translateY(-16px) scale(0.92)" 
                          : "translateY(0) scale(1)",
                        opacity: isExpanded ? 0.8 : 1,
                        transition: `all 0.5s ${appleOutExpo}`,
                        willChange: "transform, opacity",
                      }}
                    >
                      <span className="block">你好，创造者</span>
                      <span className="mt-2 block font-normal text-gradient-aurora">
                        今天你想专注什么？
                      </span>
                    </h1>
                  </button>

                  {/* 副标题 */}
                  <p
                    className="mt-6 max-w-md text-center text-lg text-white/40"
                    style={{
                      opacity: isExpanded ? 0 : 1,
                      transform: isExpanded 
                        ? "translateY(-8px) scale(0.98)" 
                        : "translateY(0) scale(1)",
                      height: isExpanded ? 0 : "auto",
                      marginTop: isExpanded ? 0 : "1.5rem",
                      overflow: "hidden",
                      transition: `all 0.4s ${appleEase}`,
                      transitionDelay: isExpanded ? "0ms" : "150ms",
                    }}
                  >
                    点击上方开始，让 AI 为你重构最合适的工具组合
                  </p>

                  {/* 发光输入框 */}
                  <div
                    className="mt-8 w-full max-w-2xl"
                    style={{
                      opacity: isExpanded ? 1 : 0,
                      transform: isExpanded 
                        ? "translateY(0) scale(1)" 
                        : "translateY(24px) scale(0.96)",
                      height: isExpanded ? "auto" : 0,
                      marginTop: isExpanded ? "2rem" : 0,
                      overflow: isExpanded ? "visible" : "hidden",
                      pointerEvents: isExpanded ? "auto" : "none",
                      transition: `all 0.5s ${appleOutExpo}`,
                      transitionDelay: isExpanded ? "80ms" : "0ms",
                      willChange: "transform, opacity",
                    }}
                  >
                    <div
                      className="relative overflow-hidden rounded-full bg-white/[0.03] backdrop-blur-xl border"
                      style={{
                        borderColor: isFocused 
                          ? "rgba(168, 85, 247, 0.4)" 
                          : "rgba(255, 255, 255, 0.08)",
                        boxShadow: isFocused 
                          ? "0 0 0 1px rgba(168, 85, 247, 0.2), 0 4px 30px rgba(168, 85, 247, 0.15), 0 0 60px rgba(168, 85, 247, 0.1)" 
                          : "0 0 0 1px transparent",
                        transition: `all 0.4s ${appleEase}`,
                      }}
                    >
                        <div className="relative flex items-center gap-4 px-6 py-5">
                          <div
                            style={{
                              transform: isFocused 
                                ? "rotate(180deg) scale(1.1)" 
                                : "rotate(0deg) scale(1)",
                              transition: `transform 0.5s ${appleBounce}`,
                            }}
                          >
                            <Sparkles 
                              className="h-5 w-5"
                              style={{
                                color: isFocused 
                                  ? "rgb(192, 132, 252)" 
                                  : "rgba(192, 132, 252, 0.5)",
                                transition: `color 0.3s ${appleEase}`,
                              }}
                            />
                          </div>

                          <input
                            ref={inputRef}
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            onKeyDown={handleKeyDown}
                            placeholder="描述你今天的目标..."
                            className="flex-1 bg-transparent text-lg text-white/90 placeholder:text-white/30 focus:outline-none"
                          />

                          <div className="relative h-10 w-20">
                            <motion.button
                              type="button"
                              onClick={() => handleIntentAnalysis(inputValue)}
                              className="absolute right-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/25"
                              style={{
                                opacity: inputValue.trim() ? 1 : 0,
                                transform: inputValue.trim() 
                                  ? "scale(1)" 
                                  : "scale(0.8)",
                                pointerEvents: inputValue.trim() ? "auto" : "none",
                                transition: `all 0.35s ${appleBounce}`,
                              }}
                              whileHover={{ scale: 1.08 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <ArrowRight className="h-5 w-5" />
                            </motion.button>

                            <div
                              className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-2 text-sm text-white/30"
                              style={{
                                opacity: inputValue.trim() ? 0 : 1,
                                transition: `opacity 0.3s ${appleEase}`,
                              }}
                            >
                              <kbd className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-1 font-mono text-xs">
                                <Command className="h-3 w-3" />
                                Enter
                              </kbd>
                            </div>
                          </div>
                        </div>
                    </div>
                  </div>

                  {/* 快捷建议 */}
                  <div
                    className="mt-6 flex flex-wrap justify-center gap-3"
                    style={{
                      opacity: isExpanded ? 1 : 0,
                      transform: isExpanded 
                        ? "translateY(0)" 
                        : "translateY(16px)",
                      height: isExpanded ? "auto" : 0,
                      marginTop: isExpanded ? "1.5rem" : 0,
                      overflow: "hidden",
                      pointerEvents: isExpanded ? "auto" : "none",
                      transition: `all 0.5s ${appleOutExpo}`,
                      transitionDelay: isExpanded ? "150ms" : "0ms",
                    }}
                  >
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => {
                          setInputValue(suggestion);
                          inputRef.current?.focus();
                        }}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/50 hover:border-white/20 hover:bg-white/[0.06] hover:text-white/70 active:scale-[0.97]"
                        style={{
                          opacity: isExpanded ? 1 : 0,
                          transform: isExpanded 
                            ? "translateY(0) scale(1)" 
                            : "translateY(12px) scale(0.95)",
                          transition: `all 0.45s ${appleBounce}`,
                          transitionDelay: isExpanded ? `${180 + index * 50}ms` : "0ms",
                        }}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
             </motion.div>
         )}
      </div>

       {/* 呼吸灯指示器 - 展开状态 (Only show if not analyzing) */}
      {!isAnalyzing && (
        <div
            className="pointer-events-none fixed inset-0"
            style={{
            opacity: isExpanded ? 1 : 0,
            transition: `opacity 0.6s ${appleEase}`,
            }}
        >
            <div
            className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 animate-pulse"
            style={{
                background: `radial-gradient(ellipse at center top, 
                rgba(168, 85, 247, 0.12) 0%, 
                transparent 70%)`,
                animationDuration: "4s",
            }}
            />
        </div>
      )}

      {/* 底部装饰线 */}
       {!isAnalyzing && (
        <div 
            className="absolute bottom-12 left-1/2 flex -translate-x-1/2 items-center gap-2"
            style={{
            opacity: 0,
            animation: `slideUp 0.7s ${appleOutExpo} 0.4s forwards`,
            }}
        >
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-white/20" />
            <span className="text-xs uppercase tracking-widest text-white/20">
            流体系统
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-white/20" />
        </div>
       )}
    </main>
  );
}
