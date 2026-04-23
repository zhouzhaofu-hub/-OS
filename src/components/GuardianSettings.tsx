import { cloneElement } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Smartphone, 
  Bell, 
  ShieldCheck, 
  RefreshCw, 
  Cpu, 
  ChevronRight, 
  LogOut,
  Sparkles,
  ShieldAlert,
  Eye,
  HelpCircle,
  Link2
} from 'lucide-react';

interface GuardianSettingsProps {
  isElderMode: boolean;
  onToggleElderMode: () => void;
}

export const GuardianSettings = ({ isElderMode, onToggleElderMode }: GuardianSettingsProps) => {
  return (
    <div className="flex flex-col h-full bg-brand-bg overflow-y-auto pb-20 no-scrollbar">
      <div className="p-8 bg-white border-b border-slate-200">
        <h2 className="text-[28px] font-black tracking-tight">系统设置</h2>
        <p className="text-slate-400 font-bold text-[13px] uppercase tracking-widest mt-1">Version V1.1.20260422</p>
      </div>

      <div className="p-6 space-y-8">
        {/* User Account */}
        <div className="space-y-3">
           <h3 className="text-[13px] font-black text-slate-400 uppercase tracking-widest pl-2">账号管理</h3>
           <div className="bg-white rounded-[32px] p-6 card-shadow flex items-center justify-between group active:bg-slate-50 border border-slate-50">
              <div className="flex items-center gap-4">
                 <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center">
                    <User className="w-7 h-7 text-brand-primary" />
                 </div>
                 <div>
                    <h3 className="text-[17px] font-black text-brand-text">周志强 (管理员)</h3>
                    <p className="text-[13px] text-slate-400 font-bold">138****8888</p>
                 </div>
              </div>
              <ChevronRight className="w-6 h-6 text-slate-200" />
           </div>
        </div>

        {/* Global Configuration */}
        <div className="space-y-3">
           <h3 className="text-[13px] font-black text-slate-400 uppercase tracking-widest pl-2">通用配置</h3>
           <div className="bg-white rounded-[32px] overflow-hidden card-shadow border border-slate-50">
              <SettingItem icon={<Sparkles />} label="长辈模式" toggle value={isElderMode} onChange={onToggleElderMode} />
              <SettingItem icon={<ShieldAlert />} label="告警阈值设定" />
              <SettingItem icon={<Bell />} label="通知方式优先级" />
              <SettingItem icon={<Eye />} label="摄像头隐私遮蔽" last />
           </div>
        </div>

        {/* Device & System */}
        <div className="space-y-3">
           <h3 className="text-[13px] font-black text-slate-400 uppercase tracking-widest pl-2">设备管理</h3>
           <div className="bg-white rounded-[32px] overflow-hidden card-shadow border border-slate-50">
              <SettingItem icon={<Link2 />} label="已绑定机器人 (1)" status="JH-8820-A" />
              <SettingItem icon={<Cpu />} label="固件升级" status="V1.1 (最新)" />
              <SettingItem icon={<RefreshCw />} label="缓存清理" last />
           </div>
        </div>

        {/* Support */}
        <div className="space-y-3">
           <h3 className="text-[13px] font-black text-slate-400 uppercase tracking-widest pl-2">帮助与支持</h3>
           <div className="bg-white rounded-[32px] overflow-hidden card-shadow border border-slate-50">
              <SettingItem icon={<HelpCircle />} label="使用指南" />
              <SettingItem icon={<MessageSquareIcon />} label="意见反馈" last />
           </div>
        </div>

        {/* Logout */}
        <button className="w-full h-16 bg-white border-2 border-slate-50 rounded-[28px] text-brand-danger font-black text-[16px] flex items-center justify-center gap-3 active:bg-red-50 active:border-red-100 transition-all card-shadow">
          <LogOut className="w-5 h-5" />
          安全退出登录
        </button>

        <div className="text-center space-y-1 pb-4">
           <p className="text-[11px] text-slate-300 font-black uppercase tracking-widest">
             嘉和智健机器人有限公司 · 智护产品团队
           </p>
           <p className="text-[10px] text-slate-200 font-bold">Copyright © 2026 JIAHE Intelligent Care. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

function SettingItem({ icon, label, toggle, value, onChange, last, status }: any) {
  return (
    <div className={`p-6 flex items-center justify-between group active:bg-slate-50 transition-colors ${!last ? 'border-b border-slate-100' : ''}`}>
       <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-active:text-brand-primary transition-colors">
            {cloneElement(icon, { className: 'w-5 h-5' })}
          </div>
          <span className="text-[16px] font-black text-brand-text">{label}</span>
       </div>
       <div className="flex items-center gap-2">
          {status && <span className="text-[13px] font-black text-slate-400 tracking-tighter mr-2">{status}</span>}
          {toggle ? (
            <button 
              onClick={onChange}
              className={`w-14 h-8 rounded-full relative transition-colors duration-200 ${value ? 'bg-brand-primary' : 'bg-slate-200'}`}
            >
              <motion.div 
                animate={{ x: value ? 26 : 4 }}
                className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-sm"
              />
            </button>
          ) : (
            <ChevronRight className="w-5 h-5 text-slate-200" />
          )}
       </div>
    </div>
  );
}

const MessageSquareIcon = (props: any) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);
