'use client';

import { useFluxStore, LayoutType } from "../store/useFluxStore";
import { motion } from "framer-motion";
import QuantumTaskMatrix from "./modules/QuantumTaskMatrix";
import DeepFocusTunnel from "./modules/DeepFocusTunnel";
import IdeaLoom from "./modules/IdeaLoom";
import TimeSpaceVisualizer from "./modules/TimeSpaceVisualizer";

// 模块配置
const moduleComponents: Record<LayoutType, React.ComponentType> = {
  "task-matrix": QuantumTaskMatrix,
  "focus-tunnel": DeepFocusTunnel,
  "idea-loom": IdeaLoom,
  "time-visualizer": TimeSpaceVisualizer,
};

// Bento Grid 布局配置 - 使用明确的网格位置
const getGridClass = (moduleId: LayoutType): string => {
  const layoutMap: Record<LayoutType, string> = {
    // 任务矩阵 - 左列，占 2 行
    "task-matrix": "md:col-start-1 md:row-start-1 md:row-span-2",
    // 专注隧道 - 右上角
    "focus-tunnel": "md:col-start-2 md:row-start-1 md:row-span-1",
    // 灵感织布机 - 右边第二行
    "idea-loom": "md:col-start-2 md:row-start-2 md:row-span-1",
    // 时空可视化 - 底部横跨 2 列
    "time-visualizer": "md:col-span-2 md:row-start-3 md:row-span-1",
  };
  return layoutMap[moduleId] || "md:col-span-1 md:row-span-1";
};

// 容器动画
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

// 子元素飞入动画
const itemVariants = {
  hidden: { 
    opacity: 0, 
    y: 40,
    scale: 0.95,
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
      mass: 0.8,
    },
  },
};

export default function Dashboard() {
  const { analysisData } = useFluxStore();

  if (!analysisData) return null;

  const { suggestedLayout, analysis } = analysisData;

  // 过滤出有效的模块
  const activeModules = suggestedLayout.filter(
    (id) => moduleComponents[id]
  );

  return (
    <div className="container mx-auto px-6 pt-24 pb-12 min-h-screen">
      {/* Header */}
    <motion.div 
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
    >
        <h2 className="text-2xl font-light text-white/90 mb-2">AI 分析概览</h2>
        <p className="text-white/50 max-w-2xl">{analysis}</p>
          </motion.div>

      {/* Bento Grid - 便当盒布局 */}
          <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-5 auto-rows-[260px]"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {activeModules.map((moduleId) => {
          const ModuleComponent = moduleComponents[moduleId];
          const gridClass = getGridClass(moduleId);
          
          return (
          <motion.div 
              key={moduleId}
              variants={itemVariants}
              className={`${gridClass} min-h-0`}
          >
              <ModuleComponent />
          </motion.div>
          );
        })}
          </motion.div>
      </div>
  );
}
