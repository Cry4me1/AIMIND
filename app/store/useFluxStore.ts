import { create } from 'zustand';

export type LayoutType = "task-matrix" | "focus-tunnel" | "idea-loom" | "time-visualizer";

export interface Task {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export interface AnalysisResult {
  analysis: string;
  suggestedLayout: LayoutType[];
  tasks: Task[];
  contextHints: string[];
}

interface FluxState {
  prompt: string;
  isAnalyzing: boolean;
  hasAnalyzed: boolean;
  analysisData: AnalysisResult | null;
  
  // Task management
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  toggleTask: (id: string) => void;
  reorderTasks: (tasks: Task[]) => void;
  
  // Chat management
  chatMessages: ChatMessage[];
  addChatMessage: (message: ChatMessage) => void;
  
  setPrompt: (prompt: string) => void;
  startAnalysis: () => void;
  finishAnalysis: (data: AnalysisResult) => void;
  reset: () => void;
}

export const useFluxStore = create<FluxState>((set) => ({
  prompt: '',
  isAnalyzing: false,
  hasAnalyzed: false,
  analysisData: null,
  tasks: [],
  chatMessages: [],

  setPrompt: (prompt) => set({ prompt }),
  startAnalysis: () => set({ isAnalyzing: true, hasAnalyzed: false }),
  finishAnalysis: (data) => set({ 
    isAnalyzing: false, 
    hasAnalyzed: true, 
    analysisData: data,
    tasks: data.tasks 
  }),
  reset: () => set({ 
    prompt: '', 
    isAnalyzing: false, 
    hasAnalyzed: false, 
    analysisData: null,
    tasks: [],
    chatMessages: []
  }),
  
  // Task management
  setTasks: (tasks) => set({ tasks }),
  toggleTask: (id) => set((state) => ({
    tasks: state.tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    )
  })),
  reorderTasks: (tasks) => set({ tasks }),
  
  // Chat management
  addChatMessage: (message) => set((state) => ({
    chatMessages: [...state.chatMessages, message]
  })),
}));
