import React, { useState, cloneElement } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, 
  Mic, 
  Video, 
  Smartphone, 
  ShieldAlert, 
  ChevronLeft, 
  Maximize2,
  FileText,
  Clock,
  ExternalLink,
  ChevronRight,
  Activity,
  Heart,
  Moon,
  TrendingUp,
  MapPin
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area } from 'recharts';

const heartData = [
  { time: '08:00', bpm: 68 },
  { time: '09:00', bpm: 72 },
  { time: '10:00', bpm: 75 },
  { time: '11:00', bpm: 71 },
  { time: '12:00', bpm: 70 },
  { time: '13:00', bpm: 73 },
  { time: '14:00', bpm: 72 },
];

const sleepData = [
  { day: '周一', hours: 7.2 },
  { day: '周二', hours: 6.8 },
  { day: '周三', hours: 7.5 },
  { day: '周四', hours: 8.1 },
  { day: '周五', hours: 7.0 },
  { day: '周六', hours: 7.8 },
  { day: '周日', hours: 7.4 },
];

export const GuardianMonitor = () => {
  const [view, setView] = useState<'live' | 'health' | 'reports'>('live');

  return (
    <div className="flex flex-col h-full bg-brand-bg select-none">
      {/* Sub-navigation */}
      <div className="bg-white px-6 pt-4 pb-2 border-b border-slate-200 flex gap-6 shadow-sm overflow-x-auto no-scrollbar">
        <TabButton active={view === 'live'} onClick={() => setView('live')} label="实时画面" />
        <TabButton active={view === 'health'} onClick={() => setView('health')} label="数据中心" />
        <TabButton active={view === 'reports'} onClick={() => setView('reports')} label="报告中心" />
      </div>

      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {view === 'live' ? (
            <motion.div 
              key="live" 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              exit={{ opacity: 0, x: -20 }} 
              className="h-full flex flex-col pt-4 overflow-y-auto no-scrollbar"
            >
              {/* LIVE View Area */}
              <div className="px-6 min-h-[260px]">
                <div className="w-full aspect-video bg-slate-900 rounded-[32px] relative overflow-hidden group shadow-2xl border-4 border-white">
                   <img 
                     src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800" 
                     className="w-full h-full object-cover opacity-60" 
                     alt="Room view" 
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                   
                   <div className="absolute top-4 left-4 flex items-center gap-2">
                      <div className="px-2 py-0.5 bg-brand-danger text-white text-[10px] font-black rounded uppercase animate-pulse">LIVE</div>
                      <span className="text-white/80 text-[12px] font-medium tracking-wider">10:30:45 AM</span>
                   </div>
                   
                   <div className="absolute top-4 right-4 text-white/40">
                      <Maximize2 className="w-5 h-5" />
                   </div>
                </div>
              </div>

              {/* Controls Area */}
              <div className="flex-1 bg-white mt-4 rounded-t-[48px] p-8 flex flex-col items-center gap-10 shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
                <div className="w-48 h-48 bg-slate-50 rounded-full border border-slate-200 flex items-center justify-center relative inner-shadow">
                   <motion.div 
                     drag
                     dragConstraints={{ top: -80, bottom: 80, left: -80, right: 80 }}
                     dragElastic={0.1}
                     whileDrag={{ scale: 1.1 }}
                     className="w-20 h-20 bg-brand-primary rounded-full card-shadow flex items-center justify-center cursor-pointer active:bg-blue-600 transition-colors"
                   >
                     <div className="grid grid-cols-3 gap-1">
                        <div className="w-1 h-3 bg-white/40 rounded-full" />
                        <div className="w-1 h-3 bg-white/80 rounded-full" />
                        <div className="w-1 h-3 bg-white/40 rounded-full" />
                     </div>
                   </motion.div>
                </div>

                <div className="w-full grid grid-cols-3 gap-6">
                   <ControlButton icon={<Mic />} label="对讲" color="bg-blue-500" />
                   <ControlButton icon={<Camera />} label="抓拍" color="bg-slate-800" />
                   <ControlButton icon={<Video />} label="录像" color="bg-brand-danger" />
                </div>
              </div>
            </motion.div>
          ) : view === 'health' ? (
            <motion.div 
              key="health" 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }} 
              className="h-full overflow-y-auto p-6 space-y-6 pb-20 no-scrollbar"
            >
              {/* Heart Rate Section */}
              <section className="bg-white p-6 rounded-[32px] card-shadow space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-50 rounded-2xl flex items-center justify-center">
                       <Heart className="w-5 h-5 text-brand-danger" />
                    </div>
                    <h3 className="text-[18px] font-black">心率监测</h3>
                  </div>
                  <span className="text-brand-danger font-black text-[22px]">72 <span className="text-[12px] text-slate-400">bpm</span></span>
                </div>
                <div className="h-[160px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={heartData}>
                      <defs>
                        <linearGradient id="colorBpm" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#E11D48" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#E11D48" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="time" hide />
                      <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
                      <Tooltip />
                      <Area type="monotone" dataKey="bpm" stroke="#E11D48" fillOpacity={1} fill="url(#colorBpm)" strokeWidth={3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>

              {/* Sleep Analysis */}
              <section className="bg-white p-6 rounded-[32px] card-shadow space-y-4">
                 <div className="flex items-center justify-between">
                   <div className="flex items-center gap-3">
                     <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center">
                        <Moon className="w-5 h-5 text-blue-500" />
                     </div>
                     <h3 className="text-[18px] font-black">睡眠质量分析</h3>
                   </div>
                   <TrendingUp className="w-5 h-5 text-brand-success" />
                 </div>
                 <div className="h-[160px] w-full">
                   <ResponsiveContainer width="100%" height="100%">
                     <LineChart data={sleepData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: '#94a3b8' }} />
                        <YAxis hide />
                        <Tooltip />
                        <Line type="monotone" dataKey="hours" stroke="#3B82F6" strokeWidth={4} dot={{ r: 4, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }} />
                     </LineChart>
                   </ResponsiveContainer>
                 </div>
                 <div className="grid grid-cols-3 gap-2">
                    <SleepStat label="深睡" value="2.5h" />
                    <SleepStat label="浅睡" value="4.1h" />
                    <SleepStat label="清醒" value="35m" />
                 </div>
              </section>

              {/* Activity Track (Simplified) */}
              <section className="bg-white p-6 rounded-[32px] card-shadow space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-50 rounded-2xl flex items-center justify-center">
                       <MapPin className="w-5 h-5 text-brand-success" />
                    </div>
                    <h3 className="text-[18px] font-black">活动轨迹</h3>
                  </div>
                  <div className="h-24 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-400 font-bold text-sm">
                     室内定位引擎正在计算...
                  </div>
              </section>
            </motion.div>
          ) : (
            <motion.div 
              key="reports" 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              exit={{ opacity: 0, x: 20 }} 
              className="h-full overflow-y-auto p-6 space-y-4 pb-20 no-scrollbar"
            >
              <ReportItem title="每日安全简报" date="2026.04.22" type="早8点推送" status="正常" color="text-brand-success" />
              <ReportItem title="每周健康周报" date="2026.04.21" type="周一早9点推送" status="待读" color="text-brand-primary" unread />
              <ReportItem title="月度安全大屏" date="2026.04.01" type="每月1日推送" status="查看存档" color="text-slate-400" />
              <ReportItem title="每日安全简报" date="2026.04.20" type="早8点推送" status="正常" color="text-brand-success" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

function TabButton({ active, onClick, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={`pb-2 text-[16px] font-black transition-all border-b-4 shrink-0 whitespace-nowrap ${active ? 'text-brand-primary border-brand-primary' : 'text-slate-300 border-transparent'}`}
    >
      {label}
    </button>
  );
}

function SleepStat({ label, value }: any) {
  return (
    <div className="bg-slate-50 p-3 rounded-2xl text-center">
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-[16px] font-black text-brand-text">{value}</p>
    </div>
  );
}

function ControlButton({ icon, label, color }: any) {
  return (
    <motion.button whileTap={{ scale: 0.9 }} className="flex flex-col items-center gap-2 group">
      <div className={`w-16 h-16 ${color} text-white rounded-[24px] flex items-center justify-center shadow-lg group-active:brightness-90`}>
        {cloneElement(icon as React.ReactElement, { className: 'w-7 h-7' })}
      </div>
      <span className="text-[13px] font-black text-slate-400">{label}</span>
    </motion.button>
  );
}

function ReportItem({ title, date, type, status, color, unread }: any) {
  return (
    <div className="bg-white p-5 rounded-[28px] card-shadow flex items-center justify-between group active:bg-slate-50 border border-slate-50">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center relative border border-slate-100">
          <FileText className="w-7 h-7 text-slate-300" />
          {unread && <div className="absolute top-0 right-0 w-3 h-3 bg-brand-danger rounded-full border-2 border-white translate-x-1 -translate-y-1" />}
        </div>
        <div>
          <h4 className="text-[17px] font-black text-brand-text">{title}</h4>
          <div className="flex items-center gap-2 text-[11px] text-slate-400 font-black uppercase tracking-wider">
             <span>{date}</span>
             <span className="w-1 h-1 bg-slate-200 rounded-full" />
             <span>{type}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1 font-black text-[13px]">
         <span className={color}>{status}</span>
         <ChevronRight className="w-5 h-5 text-slate-200" />
      </div>
    </div>
  );
}
