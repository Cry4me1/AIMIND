'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, MessageCircle, Bot, User } from 'lucide-react';
import { useFluxStore, ChatMessage } from '../../store/useFluxStore';

export default function IdeaLoom() {
  const { analysisData, chatMessages, addChatMessage } = useFluxStore();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const contextHints = analysisData?.contextHints || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const handleSend = async (message: string) => {
    if (!message.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: message,
    };
    addChatMessage(userMessage);
    setInput('');

    // Simulate AI response
    setIsTyping(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const aiResponses = [
      "好的，我来帮你分析一下这个问题。根据当前的任务安排，我建议你可以先完成核心功能开发，这样可以为后续工作打下基础。",
      "这是个好问题！基于你的目标，我推荐采用分阶段执行的策略。首先集中精力在高优先级任务上。",
      "我理解你的需求。让我为你重新规划一下任务顺序，确保效率最大化。",
      "根据我的分析，你目前的进度很好。建议在完成当前任务后，适当休息以保持专注力。",
    ];

    const aiMessage: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      role: 'assistant',
      content: aiResponses[Math.floor(Math.random() * aiResponses.length)],
    };
    addChatMessage(aiMessage);
    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  const handleHintClick = (hint: string) => {
    handleSend(hint);
  };

  return (
    <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500/20 to-orange-500/20 border border-white/10">
            <MessageCircle className="h-5 w-5 text-pink-400" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-white/90">灵感织布机</h3>
            <p className="text-xs text-white/40">AI 智能助手</p>
          </div>
        </div>
      </div>

      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatMessages.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center h-full text-center p-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-white/10 flex items-center justify-center mb-4">
              <Sparkles className="h-8 w-8 text-purple-400" />
            </div>
            <h4 className="text-lg font-medium text-white/80 mb-2">准备就绪</h4>
            <p className="text-sm text-white/40 max-w-xs">
              点击下方的快捷提示，或直接输入你的问题开始对话
            </p>
          </motion.div>
        ) : (
          <AnimatePresence mode="popLayout">
            {chatMessages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div className={`
                  flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center
                  ${message.role === 'user' 
                    ? 'bg-gradient-to-br from-purple-500/30 to-cyan-500/30' 
                    : 'bg-gradient-to-br from-pink-500/20 to-orange-500/20'
                  }
                  border border-white/10
                `}>
                  {message.role === 'user' ? (
                    <User className="h-4 w-4 text-purple-300" />
                  ) : (
                    <Bot className="h-4 w-4 text-pink-300" />
                  )}
                </div>

                {/* Message bubble */}
                <div className={`
                  max-w-[80%] p-3 rounded-2xl
                  ${message.role === 'user' 
                    ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/20 rounded-br-md' 
                    : 'bg-white/5 border border-white/10 rounded-bl-md'
                  }
                `}>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {message.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-3"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500/20 to-orange-500/20 border border-white/10 flex items-center justify-center">
              <Bot className="h-4 w-4 text-pink-300" />
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex gap-1">
                <motion.span
                  className="w-2 h-2 rounded-full bg-white/40"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <motion.span
                  className="w-2 h-2 rounded-full bg-white/40"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                />
                <motion.span
                  className="w-2 h-2 rounded-full bg-white/40"
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Context hints */}
      {contextHints.length > 0 && chatMessages.length < 3 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-white/30 mb-2">快捷提示</p>
          <div className="flex flex-wrap gap-2">
            {contextHints.map((hint, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleHintClick(hint)}
                className="px-3 py-1.5 rounded-full text-xs text-white/60 bg-white/5 
                  border border-white/10 hover:bg-white/10 hover:border-purple-500/30 
                  hover:text-purple-300 transition-all"
              >
                {hint}
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Input area */}
      <div className="p-4 border-t border-white/5">
        <div className="relative flex items-center gap-3">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入你的问题..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/90
              placeholder:text-white/30 focus:outline-none focus:border-purple-500/50 
              focus:ring-1 focus:ring-purple-500/30 transition-all"
          />
          <motion.button
            onClick={() => handleSend(input)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={!input.trim()}
            className={`
              flex h-11 w-11 items-center justify-center rounded-xl transition-all
              ${input.trim() 
                ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/25' 
                : 'bg-white/5 text-white/30 border border-white/10'
              }
            `}
          >
            <Send className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
