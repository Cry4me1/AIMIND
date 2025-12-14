'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Maximize2, Minimize2, Zap } from 'lucide-react';

const FOCUS_DURATION = 25 * 60; // 25 minutes in seconds
const BREAK_DURATION = 5 * 60; // 5 minutes in seconds

export default function DeepFocusTunnel() {
  const [timeLeft, setTimeLeft] = useState(FOCUS_DURATION);
  const [isRunning, setIsRunning] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');

  const totalTime = mode === 'focus' ? FOCUS_DURATION : BREAK_DURATION;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;
  const circumference = 2 * Math.PI * 120; // radius = 120
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  // Timer logic
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          // Switch mode
          if (mode === 'focus') {
            setMode('break');
            return BREAK_DURATION;
          } else {
            setMode('focus');
            return FOCUS_DURATION;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, mode]);

  const toggleTimer = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(mode === 'focus' ? FOCUS_DURATION : BREAK_DURATION);
  }, [mode]);

  const toggleFullscreen = useCallback(() => {
    setIsFullscreen((prev) => !prev);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const containerVariants = {
    normal: {
      position: 'relative' as const,
      inset: 'auto',
      zIndex: 'auto',
      borderRadius: '1rem',
    },
    fullscreen: {
      position: 'fixed' as const,
      inset: 0,
      zIndex: 50,
      borderRadius: 0,
    },
  };

  return (
    <AnimatePresence>
      <motion.div
        layout
        initial={false}
        animate={isFullscreen ? 'fullscreen' : 'normal'}
        variants={containerVariants}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
        className={`
          h-full rounded-2xl border border-white/10 bg-black/80 backdrop-blur-xl 
          flex flex-col items-center justify-center overflow-hidden
          ${isFullscreen ? 'fixed inset-0 z-50' : 'relative'}
        `}
      >
        {/* Background gradient */}
        <div className={`absolute inset-0 transition-opacity duration-500 ${
          mode === 'focus' 
            ? 'bg-gradient-to-br from-purple-900/30 via-transparent to-cyan-900/20' 
            : 'bg-gradient-to-br from-emerald-900/30 via-transparent to-teal-900/20'
        }`} />
        
        {/* Animated pulse rings when running */}
        {isRunning && (
          <>
            <motion.div
              className={`absolute rounded-full border ${
                mode === 'focus' ? 'border-purple-500/20' : 'border-emerald-500/20'
              }`}
              style={{ width: 300, height: 300 }}
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.div
              className={`absolute rounded-full border ${
                mode === 'focus' ? 'border-purple-500/20' : 'border-emerald-500/20'
              }`}
              style={{ width: 300, height: 300 }}
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
            />
          </>
        )}

        {/* Header */}
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 ${
              mode === 'focus' 
                ? 'bg-gradient-to-br from-purple-500/20 to-cyan-500/20' 
                : 'bg-gradient-to-br from-emerald-500/20 to-teal-500/20'
            }`}>
              <Zap className={`h-5 w-5 ${mode === 'focus' ? 'text-purple-400' : 'text-emerald-400'}`} />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white/90">深层聚焦隧道</h3>
              <p className={`text-xs ${mode === 'focus' ? 'text-purple-300/60' : 'text-emerald-300/60'}`}>
                {mode === 'focus' ? '专注时间' : '休息时间'}
              </p>
            </div>
          </div>
          
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4 text-white/60" />
            ) : (
              <Maximize2 className="h-4 w-4 text-white/60" />
            )}
          </button>
        </div>

        {/* Main Timer */}
        <div className="relative flex flex-col items-center justify-center z-10">
          {/* SVG Progress Ring */}
          <div className="relative">
            <svg
              width={isFullscreen ? 320 : 260}
              height={isFullscreen ? 320 : 260}
              className="transform -rotate-90"
            >
              {/* Background ring */}
              <circle
                cx={isFullscreen ? 160 : 130}
                cy={isFullscreen ? 160 : 130}
                r={120}
                fill="none"
                stroke="rgba(255, 255, 255, 0.05)"
                strokeWidth={isFullscreen ? 12 : 8}
              />
              {/* Progress ring */}
              <motion.circle
                cx={isFullscreen ? 160 : 130}
                cy={isFullscreen ? 160 : 130}
                r={120}
                fill="none"
                stroke={mode === 'focus' ? 'url(#focusGradient)' : 'url(#breakGradient)'}
                strokeWidth={isFullscreen ? 12 : 8}
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
              {/* Gradient definitions */}
              <defs>
                <linearGradient id="focusGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
                <linearGradient id="breakGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#14b8a6" />
                </linearGradient>
              </defs>
            </svg>

            {/* Time display in center */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.div
                key={timeLeft}
                initial={{ scale: 1.05, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`font-mono font-light tracking-widest ${
                  isFullscreen ? 'text-7xl' : 'text-5xl'
                } text-white`}
              >
                {formatTime(timeLeft)}
              </motion.div>
              <p className={`mt-2 text-white/40 ${isFullscreen ? 'text-base' : 'text-sm'}`}>
                {mode === 'focus' ? '保持专注' : '放松休息'}
              </p>
            </div>
          </div>

          {/* Control buttons */}
          <div className={`flex gap-4 ${isFullscreen ? 'mt-12' : 'mt-8'}`}>
            <motion.button
              onClick={toggleTimer}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`
                flex items-center justify-center rounded-full text-white shadow-lg transition-all
                ${isFullscreen ? 'h-16 w-16' : 'h-14 w-14'}
                ${mode === 'focus' 
                  ? 'bg-gradient-to-r from-purple-500 to-cyan-500 shadow-purple-500/25' 
                  : 'bg-gradient-to-r from-emerald-500 to-teal-500 shadow-emerald-500/25'
                }
              `}
            >
              {isRunning ? (
                <Pause className={isFullscreen ? 'h-7 w-7' : 'h-6 w-6'} />
              ) : (
                <Play className={`${isFullscreen ? 'h-7 w-7' : 'h-6 w-6'} ml-1`} />
              )}
            </motion.button>
            
            <motion.button
              onClick={resetTimer}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`
                flex items-center justify-center rounded-full bg-white/10 text-white 
                hover:bg-white/20 transition-colors border border-white/10
                ${isFullscreen ? 'h-16 w-16' : 'h-14 w-14'}
              `}
            >
              <RotateCcw className={isFullscreen ? 'h-6 w-6' : 'h-5 w-5'} />
            </motion.button>
          </div>

          {/* Session info */}
          <div className={`flex gap-6 text-center ${isFullscreen ? 'mt-10' : 'mt-6'}`}>
            <div>
              <p className={`font-mono ${isFullscreen ? 'text-2xl' : 'text-lg'} text-white/80`}>25:00</p>
              <p className="text-xs text-white/40">专注</p>
            </div>
            <div className="w-px bg-white/10" />
            <div>
              <p className={`font-mono ${isFullscreen ? 'text-2xl' : 'text-lg'} text-white/80`}>05:00</p>
              <p className="text-xs text-white/40">休息</p>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
