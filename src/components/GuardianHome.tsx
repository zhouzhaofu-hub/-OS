import React, { cloneElement } from 'react';
import { motion } from 'motion/react';
import { Heart, Activity, Battery, Wifi, Phone, Home, ShieldCheck, Moon, Bell, MessageSquare } from 'lucide-react';

export const GuardianHome = () => {
  return (
    <div className="flex flex-col h-full bg-brand-bg overflow-y-auto pb-6">
      {/* User Status Header */}
      <div className="px-8 pb-8 pt-10 bg-white border-b border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full -mr-16 -mt-16 blur-3xl" />
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-slate-200 overflow-hidden ring-4 ring-blue-50 shadow-md">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Granny" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-brand-success rounded-full border-2 border-white" />
            </div>
            <div>
              <p className="text-[14px] text-slate-400 font-bold mb-0.5">早上好，志强</p>
              <h2 className="text-[20px] font-black text-brand-text">我的母亲 (王女士)</h2>
              <p className="text-[12px] text-brand-success font-bold flex items-center gap-1 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                机器人正在客厅巡检中
              </p>
            </div>
          </div>
          <div className="relative">
             <motion.button whileTap={{ scale: 0.9 }} className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 border border-slate-100">
                <Bell className="w-6 h-6" />
             </motion.button>
             <div className="absolute top-0 right-0 w-4 h-4 bg-brand-danger rounded-full border-2 border-white translate-x-1 -translate-y-1" />
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Robot Status Card */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-[28px] p-6 text-white card-shadow border-0 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <RadioIcon className="w-24 h-24" />
          </div>
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-6">
              <div className="flex flex-col">
                <span className="text-slate-400 font-bold uppercase tracking-widest text-[11px]">设备 ID: JH-8820-A</span>
                <span className="text-brand-success text-[13px] font-black italic mt-0.5">● 在线 · 运行良好</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 px-3 py-1.5 rounded-xl backdrop-blur-md">
                 <div className="flex items-center gap-1 text-brand-success">
                   <Battery className="w-4 h-4" />
                   <span className="text-[13px] font-black">85%</span>
                 </div>
                 <div className="w-px h-3 bg-white/20" />
                 <div className="flex items-center gap-1 text-blue-400">
                   <Wifi className="w-4 h-4" />
                   <span className="text-[13px] font-black">优</span>
                 </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
               <div className="w-12 h-12 bg-brand-primary/20 rounded-2xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-brand-primary" />
               </div>
               <div>
                  <p className="text-slate-400 text-[12px] font-bold">当前位置</p>
                  <p className="text-[18px] font-black">北京市海淀区 · 居家客厅</p>
               </div>
            </div>
          </div>
        </div>

        {/* Health Summary Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
             <h3 className="text-[16px] font-black text-brand-text">今日健康摘要</h3>
             <span className="text-[12px] text-slate-400 font-bold">更新于 09:30</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <HealthCard 
               icon={<Heart className="text-brand-danger" />} 
               label="实时心率" 
               value="72" 
               unit="bpm" 
               status="正常范围" 
               color="bg-red-50 text-brand-danger"
             />
             <HealthCard 
               icon={<Moon className="text-blue-500" />} 
               label="昨晚睡眠" 
               value="7h20" 
               unit="m" 
               status="质量优质" 
               color="bg-blue-50 text-blue-500"
             />
          </div>
        </div>

        {/* Dynamic Activity/Tasks */}
        <div className="bg-white rounded-[24px] p-6 card-shadow space-y-4">
          <div className="flex items-center justify-between border-b border-slate-50 pb-3">
            <h3 className="text-[16px] font-black text-brand-text">康养计划进度</h3>
            <div className="flex items-center gap-2">
               <div className="h-2 w-24 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-primary w-2/3" />
               </div>
               <span className="text-[12px] font-black text-brand-primary">66%</span>
            </div>
          </div>
          <div className="space-y-3">
             <TaskItem label="晨间血压检测" time="08:00" completed />
             <TaskItem label="餐后散步记录" time="12:30" pending />
          </div>
        </div>

        {/* Quick Shortcuts */}
        <div className="grid grid-cols-2 gap-4">
           <motion.button 
             whileHover={{ scale: 1.02 }}
             whileTap={{ scale: 0.95 }}
             className="bg-brand-primary text-white p-5 rounded-[28px] flex flex-col items-center gap-3 shadow-xl shadow-blue-100 border-b-4 border-blue-700"
           >
             <div className="p-2 bg-white/20 rounded-xl">
               <Phone className="w-5 h-5" />
             </div>
             <span className="font-black text-[16px]">视频通话</span>
           </motion.button>
           <motion.button 
             whileHover={{ scale: 1.02 }}
             whileTap={{ scale: 0.95 }}
             className="bg-white border-2 border-slate-100 text-brand-text p-5 rounded-[28px] flex flex-col items-center gap-3 card-shadow"
           >
             <div className="p-2 bg-slate-50 rounded-xl">
               <Home className="w-5 h-5 text-brand-primary" />
             </div>
             <span className="font-black text-[16px]">一键回家</span>
           </motion.button>
        </div>
      </div>
    </div>
  );
};

function HealthCard({ icon, label, value, unit, status, color }: any) {
  return (
    <div className="bg-white p-5 rounded-[28px] card-shadow space-y-3 border border-slate-50">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center">
          {cloneElement(icon, { className: 'w-4 h-4' })}
        </div>
        <span className="text-[13px] text-slate-400 font-bold">{label}</span>
      </div>
      <div>
        <span className="text-[24px] font-black text-brand-text tracking-tighter">{value}</span>
        <span className="text-[12px] text-slate-400 font-bold ml-1 uppercase">{unit}</span>
      </div>
      <div className={`px-2.5 py-1 rounded-full inline-block text-[10px] font-black uppercase tracking-wider ${color}`}>
        {status}
      </div>
    </div>
  );
}

function TaskItem({ label, time, completed, pending }: any) {
  return (
    <div className="flex items-center justify-between p-3.5 bg-slate-50/50 rounded-2xl border border-slate-50">
       <div className="flex items-center gap-3">
          <div className={`w-5 h-5 rounded-full flex items-center justify-center ${completed ? 'bg-brand-success' : pending ? 'bg-brand-warning' : 'bg-slate-200'}`}>
            {completed && <ShieldCheck className="w-3 h-3 text-white" />}
          </div>
          <span className={`text-[15px] font-bold ${completed ? 'text-brand-text' : 'text-slate-400'}`}>{label}</span>
       </div>
       <span className="text-[11px] font-black text-slate-300">{time}</span>
    </div>
  );
}

const RadioIcon = (props: any) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.4"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.4"/><path d="M19.1 4.9C23 8.8 23 15.2 19.1 19.1"/>
  </svg>
);
