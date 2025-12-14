'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useFluxStore } from '../../store/useFluxStore';

const AVAILABLE_HOURS = 8; // 可用工作时间

export default function TimeSpaceVisualizer() {
  const { tasks } = useFluxStore();

  // 计算总任务时间（分钟）
  const { totalMinutes, taskBreakdown } = useMemo(() => {
    const breakdown = tasks.map(task => {
      const duration = task.duration;
      let minutes = 0;
      
      if (duration.includes('h')) {
        const hours = parseFloat(duration);
        minutes = hours * 60;
      } else {
        minutes = parseFloat(duration);
      }
      
      return {
        ...task,
        minutes,
      };
    });
    
    const total = breakdown.reduce((acc, task) => acc + task.minutes, 0);
    
    return { totalMinutes: total, taskBreakdown: breakdown };
  }, [tasks]);

  const totalHours = totalMinutes / 60;
  const isOvertime = totalHours > AVAILABLE_HOURS;
  const usagePercent = Math.min((totalHours / AVAILABLE_HOURS) * 100, 100);
  const overtimePercent = isOvertime ? ((totalHours - AVAILABLE_HOURS) / AVAILABLE_HOURS) * 100 : 0;

  // 格式化时间显示
  const formatHours = (hours: number) => {
    if (hours >= 1) {
      const h = Math.floor(hours);
      const m = Math.round((hours - h) * 60);
      return m > 0 ? `${h}h ${m}m` : `${h}h`;
    }
    return `${Math.round(hours * 60)}m`;
  };

  // 为每个任务分配颜色
  const getTaskColor = (index: number) => {
    const colors = [
      'from-purple-500 to-purple-400',
      'from-cyan-500 to-cyan-400',
      'from-pink-500 to-pink-400',
      'from-blue-500 to-blue-400',
      'from-emerald-500 to-emerald-400',
      'from-orange-500 to-orange-400',
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 ${
              isOvertime 
                ? 'bg-gradient-to-br from-red-500/20 to-orange-500/20' 
                : 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20'
            }`}>
              {isOvertime ? (
                <AlertTriangle className="h-5 w-5 text-red-400" />
              ) : (
                <Clock className="h-5 w-5 text-blue-400" />
              )}
            </div>
            <div>
              <h3 className="text-lg font-medium text-white/90">时空可视化</h3>
              <p className="text-xs text-white/40">任务时间分布</p>
            </div>
          </div>
          
          {/* Status badge */}
          <div className={`
            px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5
            ${isOvertime 
              ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
              : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
            }
          `}>
            {isOvertime ? (
              <>
                <AlertTriangle className="h-3 w-3" />
                超时警告
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3 w-3" />
                时间充裕
              </>
            )}
          </div>
        </div>
      </div>

      {/* Time stats */}
      <div className="px-6 py-4 grid grid-cols-2 gap-4 border-b border-white/5">
        <div>
          <p className="text-xs text-white/40 mb-1">任务总时长</p>
          <p className={`text-2xl font-light ${isOvertime ? 'text-red-400' : 'text-white/90'}`}>
            {formatHours(totalHours)}
          </p>
        </div>
        <div>
          <p className="text-xs text-white/40 mb-1">可用时间</p>
          <p className="text-2xl font-light text-white/90">{AVAILABLE_HOURS}h</p>
        </div>
      </div>

      {/* Main visualization */}
      <div className="flex-1 p-6 flex flex-col">
        {/* Main progress bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-white/40 mb-2">
            <span>时间使用率</span>
            <span>{Math.round(usagePercent)}%</span>
          </div>
          <div className="relative h-6 rounded-full bg-white/5 overflow-hidden">
            {/* Available time background */}
            <div className="absolute inset-y-0 left-0 w-full bg-white/5" />
            
            {/* Used time */}
            <motion.div
              className={`absolute inset-y-0 left-0 rounded-full ${
                isOvertime 
                  ? 'bg-gradient-to-r from-amber-500 to-red-500' 
                  : 'bg-gradient-to-r from-blue-500 to-cyan-500'
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${usagePercent}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            
            {/* Overtime indicator */}
            {isOvertime && (
              <motion.div
                className="absolute inset-y-0 right-0 rounded-r-full bg-red-500/50"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(overtimePercent, 50)}%` }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="absolute inset-0 bg-red-500/30 animate-pulse" />
              </motion.div>
            )}
            
            {/* 8h marker */}
            {isOvertime && (
              <div className="absolute top-0 bottom-0 left-full -translate-x-full w-0.5 bg-white/30" />
            )}
          </div>
          
          {isOvertime && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 text-xs text-red-400 flex items-center gap-1.5"
            >
              <AlertTriangle className="h-3 w-3" />
              超出 {formatHours(totalHours - AVAILABLE_HOURS)}，建议精简任务
            </motion.p>
          )}
        </div>

        {/* Task breakdown bars */}
        <div className="flex-1 space-y-3 overflow-y-auto">
          <p className="text-xs text-white/40 mb-3">任务时间分布</p>
          {taskBreakdown.map((task, index) => {
            const taskPercent = (task.minutes / (AVAILABLE_HOURS * 60)) * 100;
            return (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`${task.completed ? 'opacity-50' : ''}`}
              >
                <div className="flex justify-between text-xs mb-1">
                  <span className={`text-white/70 truncate pr-2 ${task.completed ? 'line-through' : ''}`}>
                    {task.title}
                  </span>
                  <span className="text-white/40 flex-shrink-0">{task.duration}</span>
                </div>
                <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full bg-gradient-to-r ${getTaskColor(index)} ${
                      task.completed ? 'opacity-50' : ''
                    }`}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(taskPercent, 100)}%` }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-white/40">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500" />
              <span>正常</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-amber-500 to-red-500" />
              <span>超时</span>
            </div>
          </div>
          <span>每格 = {AVAILABLE_HOURS}小时</span>
        </div>
      </div>
    </div>
  );
}
