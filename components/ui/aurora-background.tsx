"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface AuroraBackgroundProps {
  children?: React.ReactNode;
}

export function AuroraBackground({ children }: AuroraBackgroundProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="relative min-h-screen w-full bg-[#050505]">
        {children}
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050505]">
      {/* 基础背景层 */}
      <div className="fixed inset-0 bg-[#050505]" />
      
      {/* Aurora 渐变层 */}
      <div className="fixed inset-0 overflow-hidden">
        {/* 主极光 - 紫色 */}
        <motion.div
          className="absolute -top-1/2 -left-1/2 h-full w-full"
          animate={{
            x: [0, 100, 50, 0],
            y: [0, 50, 100, 0],
            rotate: [0, 90, 180, 360],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div
            className="h-full w-full opacity-30"
            style={{
              background: `radial-gradient(ellipse 80% 50% at 50% 50%, rgba(168, 85, 247, 0.4) 0%, transparent 70%)`,
            }}
          />
        </motion.div>

        {/* 次极光 - 青色 */}
        <motion.div
          className="absolute -bottom-1/2 -right-1/2 h-full w-full"
          animate={{
            x: [0, -80, -40, 0],
            y: [0, -60, -120, 0],
            rotate: [360, 270, 180, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div
            className="h-full w-full opacity-25"
            style={{
              background: `radial-gradient(ellipse 60% 80% at 50% 50%, rgba(34, 211, 238, 0.35) 0%, transparent 70%)`,
            }}
          />
        </motion.div>

        {/* 辅助极光 - 粉色 */}
        <motion.div
          className="absolute top-1/4 left-1/4 h-1/2 w-1/2"
          animate={{
            x: [0, 150, 75, 0],
            y: [0, -75, 75, 0],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div
            className="h-full w-full opacity-20"
            style={{
              background: `radial-gradient(ellipse 100% 100% at 50% 50%, rgba(236, 72, 153, 0.3) 0%, transparent 60%)`,
            }}
          />
        </motion.div>

        {/* 深蓝光晕 */}
        <motion.div
          className="absolute bottom-0 left-1/3 h-2/3 w-2/3"
          animate={{
            x: [0, -50, 50, 0],
            y: [0, 30, -30, 0],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div
            className="h-full w-full"
            style={{
              background: `radial-gradient(ellipse 70% 70% at 50% 80%, rgba(59, 130, 246, 0.25) 0%, transparent 70%)`,
            }}
          />
        </motion.div>
      </div>

      {/* 网格叠加层 - 增加深度感 */}
      <div 
        className="fixed inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
      />

      {/* 径向暗角 */}
      <div 
        className="fixed inset-0"
        style={{
          background: `radial-gradient(ellipse 80% 80% at 50% 50%, transparent 0%, rgba(5,5,5,0.4) 100%)`,
        }}
      />

      {/* 顶部渐变遮罩 */}
      <div 
        className="fixed inset-x-0 top-0 h-32"
        style={{
          background: `linear-gradient(to bottom, rgba(5,5,5,0.8) 0%, transparent 100%)`,
        }}
      />

      {/* 底部渐变遮罩 */}
      <div 
        className="fixed inset-x-0 bottom-0 h-32"
        style={{
          background: `linear-gradient(to top, rgba(5,5,5,0.6) 0%, transparent 100%)`,
        }}
      />

      {/* 噪点纹理 */}
      <div className="noise-overlay" />

      {/* 内容层 */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

