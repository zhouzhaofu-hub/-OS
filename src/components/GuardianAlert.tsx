import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, Phone, PhoneCall, ShieldAlert } from 'lucide-react';

interface GuardianAlertProps {
  isOpen: boolean;
  onClose: () => void;
  onCall120: () => void;
  onCallMom: () => void;
}

export const GuardianAlert = ({ isOpen, onClose, onCall120, onCallMom }: GuardianAlertProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-danger/20 backdrop-blur-md p-8"
        >
          {/* Pulsing background effect */}
          <motion.div 
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 bg-brand-danger"
          />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white w-full max-w-sm rounded-[40px] overflow-hidden p-8 flex flex-col items-center text-center gap-8 shadow-[0_32px_64px_-12px_rgba(225,29,72,0.5)] relative z-10 border-4 border-brand-danger"
          >
            <div className="w-24 h-24 bg-brand-danger rounded-full flex items-center justify-center animate-bounce">
              <ShieldAlert className="w-12 h-12 text-white" />
            </div>

            <div className="space-y-3">
              <h2 className="text-brand-danger font-black text-[32px] tracking-tight leading-none">系统紧急告警</h2>
              <p className="text-slate-500 text-[18px] font-bold">李奶奶处检测到【意外跌倒】</p>
              <p className="text-sm text-slate-400 font-medium">地点：客厅 · 发生于 1 分钟前</p>
            </div>

            <div className="flex flex-col w-full gap-4 pt-2">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={onCallMom}
                className="w-full h-18 bg-brand-primary text-white rounded-2xl text-[20px] font-black flex items-center justify-center gap-3 shadow-lg shadow-blue-200"
              >
                <PhoneCall className="w-6 h-6" />
                视频连线母亲
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={onCall120}
                className="w-full h-18 bg-brand-danger text-white rounded-2xl text-[20px] font-black flex items-center justify-center gap-3 shadow-lg shadow-red-200"
              >
                <Phone className="w-6 h-6" />
                协助代拨 120
              </motion.button>
              
              <button
                onClick={onClose}
                className="text-slate-400 font-bold text-sm hover:text-slate-600 transition-colors py-2"
              >
                忽略此警报 (确认为误报)
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
