'use client';

import { useState, useCallback } from 'react';
import { motion, Reorder, AnimatePresence } from 'framer-motion';
import { GripVertical, Sparkles } from 'lucide-react';
import { useFluxStore, Task } from '../../store/useFluxStore';

export default function QuantumTaskMatrix() {
  const { tasks, toggleTask, reorderTasks } = useFluxStore();
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const handleReorder = useCallback((newOrder: Task[]) => {
    reorderTasks(newOrder);
  }, [reorderTasks]);

  // 计算总时长
  const totalMinutes = tasks.reduce((acc, task) => {
    const duration = task.duration;
    if (duration.includes('h')) {
      const hours = parseFloat(duration);
      return acc + hours * 60;
    }
    return acc + parseFloat(duration);
  }, 0);

  const completedMinutes = tasks
    .filter(t => t.completed)
    .reduce((acc, task) => {
      const duration = task.duration;
      if (duration.includes('h')) {
        const hours = parseFloat(duration);
        return acc + hours * 60;
      }
      return acc + parseFloat(duration);
    }, 0);

  const progressPercent = totalMinutes > 0 ? (completedMinutes / totalMinutes) * 100 : 0;

  return (
    <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-white/10">
              <Sparkles className="h-5 w-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-white/90">量子任务矩阵</h3>
              <p className="text-xs text-white/40">拖拽调整优先级</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-light text-white/80">
              {tasks.filter(t => t.completed).length}/{tasks.length}
            </div>
            <div className="text-xs text-white/40">已完成</div>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
          <motion.div 
            className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-500"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-y-auto p-4">
        <Reorder.Group 
          axis="y" 
          values={tasks} 
          onReorder={handleReorder}
          className="space-y-2"
        >
          <AnimatePresence mode="popLayout">
            {tasks.map((task, index) => (
              <Reorder.Item 
                key={task.id} 
                value={task}
                onDragStart={() => setDraggedId(task.id)}
                onDragEnd={() => setDraggedId(null)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className={`
                  relative flex items-center gap-3 p-4 rounded-xl cursor-grab active:cursor-grabbing
                  border transition-all duration-300
                  ${task.completed 
                    ? 'bg-white/[0.02] border-white/5 opacity-50' 
                    : 'bg-white/[0.05] border-white/10 hover:bg-white/[0.08] hover:border-white/15'
                  }
                  ${draggedId === task.id ? 'shadow-lg shadow-purple-500/20 scale-[1.02] z-10' : ''}
                `}
              >
                {/* Drag handle */}
                <div className="text-white/20 hover:text-white/40 transition-colors">
                  <GripVertical className="h-4 w-4" />
                </div>
                
                {/* Glowing checkbox */}
                <button
                  onClick={() => toggleTask(task.id)}
                  className="relative flex-shrink-0"
                >
                  <div className={`
                    h-6 w-6 rounded-full border-2 transition-all duration-300 flex items-center justify-center
                    ${task.completed 
                      ? 'bg-gradient-to-r from-purple-500 to-cyan-500 border-transparent' 
                      : 'border-white/20 hover:border-purple-400/50'
                    }
                  `}>
                    {task.completed && (
                      <motion.svg 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="h-3 w-3 text-white"
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="3"
                      >
                        <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                      </motion.svg>
                    )}
                  </div>
                  {/* Glow effect */}
                  {!task.completed && (
                    <div className="absolute inset-0 rounded-full bg-purple-500/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </button>

                {/* Task content */}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate transition-all duration-300 ${
                    task.completed ? 'text-white/40 line-through' : 'text-white/80'
                  }`}>
                    {task.title}
                  </p>
                </div>

                {/* Duration badge */}
                <div className={`
                  px-3 py-1 rounded-lg text-xs font-mono transition-all duration-300
                  ${task.completed 
                    ? 'bg-white/5 text-white/30' 
                    : 'bg-purple-500/10 text-purple-300 border border-purple-500/20'
                  }
                `}>
                  {task.duration}
                </div>
              </Reorder.Item>
            ))}
          </AnimatePresence>
        </Reorder.Group>
      </div>
    </div>
  );
}
