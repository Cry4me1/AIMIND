'use server';

import { AnalysisResult } from './store/useFluxStore';

export async function analyzeIntent(prompt: string): Promise<AnalysisResult> {
  // 模拟网络延迟 / Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Mock response - 返回所有 4 个核心模块
  return {
    analysis: `基于您的输入 "${prompt.substring(0, 20)}${prompt.length > 20 ? '...' : ''}"，我已经为您生成了相应的任务规划。`,
    suggestedLayout: ["task-matrix", "focus-tunnel", "idea-loom", "time-visualizer"],
    tasks: [
      { id: "task-1", title: "初步构思与规划", duration: "30m", completed: false },
      { id: "task-2", title: "核心功能开发", duration: "2h", completed: false },
      { id: "task-3", title: "界面优化与调整", duration: "1h", completed: false },
      { id: "task-4", title: "代码审查与测试", duration: "45m", completed: false },
      { id: "task-5", title: "文档编写", duration: "30m", completed: false },
      { id: "task-6", title: "最终回顾与总结", duration: "15m", completed: false }
    ],
    contextHints: [
      "帮我生成详细的执行计划",
      "优化我的任务优先级",
      "评估当前进度",
      "给出效率提升建议"
    ]
  };
}
