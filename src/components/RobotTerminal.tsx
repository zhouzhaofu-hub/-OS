import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, Phone, CheckCircle2, AlertCircle, Volume2, User2 } from 'lucide-react';
import { VoiceWaves } from './VoiceWaves';

export const RobotTerminal = () => {
  const [activeTask, setActiveTask] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [greeting, setGreeting] = useState("奶奶，该吃药了");

  // Simulate a proactive task after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveTask('medication');
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col h-full bg-brand-terminal relative overflow-hidden select-none">
      {/* Simulation Header */}
      <div className="absolute top-0 inset-x-0 h-10 bg-slate-800 text-white flex items-center justify-center text-[12px] font-black uppercase tracking-widest z-50">
         <span className="opacity-50">嘉和智健 · 机器人终端模拟</span>
      </div>

      <AnimatePresence>
        {activeTask === 'medication' && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="absolute inset-0 z-40 bg-white p-12 flex flex-col items-center justify-center text-center gap-12"
          >
             <div className="w-40 h-40 bg-blue-50 rounded-full flex items-center justify-center relative shadow-inner">
                <div className="w-32 h-32 bg-brand-primary rounded-full flex items-center justify-center card-shadow">
                   <Volume2 className="w-16 h-16 text-white" />
                </div>
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-blue-400 rounded-full" 
                />
             </div>

             <div className="space-y-6">
                <h1 className="text-[4.5rem] font-black text-brand-primary tracking-tight leading-none leading-[1.1]">
                   {greeting}
                </h1>
                <p className="text-[2.5rem] font-bold text-brand-text-muted">
                   请帮我确认：药吃了吗？
                </p>
             </div>

             <div className="flex w-full gap-8 mt-4">
                <motion.button 
                   whileTap={{ scale: 0.95 }}
                   onClick={() => setActiveTask(null)}
                   className="flex-1 h-32 bg-brand-success text-white rounded-[40px] flex items-center justify-center gap-4 card-shadow"
                >
                   <CheckCircle2 className="w-12 h-12" />
                   <span className="text-[3rem] font-black italic">吃了</span>
                </motion.button>
                <motion.button 
                   whileTap={{ scale: 0.95 }}
                   onClick={() => setIsListening(true)}
                   className="flex-1 h-32 bg-slate-100 text-slate-400 rounded-[40px] flex items-center justify-center gap-4"
                >
                   <Mic className="w-12 h-12" />
                   <span className="text-[2.5rem] font-black">语音回答</span>
                </motion.button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Standby Screen */}
      <div className="flex-1 flex flex-col items-start justify-center p-16 gap-12 pt-24">
         <div className="space-y-2">
            <h1 className="text-[10rem] font-black tracking-tighter leading-none text-brand-text opacity-90">10:30</h1>
            <p className="text-[3rem] font-black text-brand-primary italic -mt-8">天气晴 22°C</p>
         </div>

         <div className="w-full space-y-8">
            <motion.button 
              whileTap={{ scale: 0.95 }}
              className="w-full py-12 bg-brand-primary text-white rounded-[64px] flex flex-col items-center justify-center gap-4 card-shadow border-b-8 border-blue-700"
            >
               <Phone className="w-16 h-16" />
               <span className="text-[4rem] font-black tracking-tight leading-none">呼叫子女</span>
            </motion.button>
            
            <div className="text-center w-full">
               <p className="text-[2.5rem] font-bold text-slate-400">
                  或说： <span className="text-brand-primary underline decoration-4 underline-offset-8">“我也很好”</span>
               </p>
            </div>
         </div>
      </div>

      {/* Voice feedback area */}
      <div className="h-32 bg-slate-900 flex items-center px-12 gap-8 border-t border-slate-800">
         <div className="flex-1">
            <p className="text-[2rem] font-bold text-slate-500 italic">正在守护中...</p>
            {isListening && <VoiceWaves />}
         </div>
         <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center border-2 border-slate-700">
            <Mic className="w-8 h-8 text-blue-400" />
         </div>
      </div>
    </div>
  );
};
