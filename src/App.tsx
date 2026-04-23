import React, { useState, useEffect, cloneElement } from 'react';
import { RobotTerminal } from './components/RobotTerminal';
import { GuardianHome } from './components/GuardianHome';
import { GuardianMonitor } from './components/GuardianMonitor';
import { GuardianSettings } from './components/GuardianSettings';
import { GuardianAlert } from './components/GuardianAlert';
import { 
  ShieldAlert, 
  LayoutDashboard, 
  Radio, 
  Settings, 
  Power, 
  Scan, 
  ChevronRight, 
  CheckCircle2,
  X,
  Bell,
  Info,
  Phone,
  Shield,
  ArrowUpRight,
  Apple,
  Bot
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const WeChatIcon = () => (
  <svg viewBox="0 0 128 128" className="w-8 h-8">
    <path fill="#50B674" d="M83.4 72.1c0-14.8-15.6-26.8-34.8-26.8S13.8 57.3 13.8 72.1c0 8.1 4.7 15.3 11.8 20.3l-3 9.1 10.5-5.3c3.7 1 7.7 1.6 11.9 1.6 2.3 0 4.5-.2 6.6-.5-.9-1.6-1.4-3.4-1.4-5.2 0-11 10.4-20 23.2-20z" />
    <path fill="#50B674" d="M114.2 41.5c0-11-10.4-20-23.2-20s-23.2 9-23.2 20 10.4 20 23.2 20c3.1 0 6-.5 8.7-1.4l7.6 3.9-2.2-6.6c5.5-3.6 9.1-8.9 9.1-15.9z" />
    <circle cx="34.9" cy="67.3" r="3.2" fill="#fff" />
    <circle cx="62.7" cy="67.3" r="3.2" fill="#fff" />
    <circle cx="81.2" cy="38" r="2.4" fill="#fff" />
    <circle cx="101.2" cy="38" r="2.4" fill="#fff" />
  </svg>
);

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-8 h-8" fill="#1C1E23">
    <path d="M17.05 20.28c-.96.95-2.14 1.72-3.36 1.72-1.22 0-1.61-.75-3.08-.75-1.47 0-1.92.73-3.08.75-1.16.02-2.32-.77-3.36-1.72C1.72 17.5.54 13.5.54 10c0-3.5 2.15-5.5 4.31-5.5 1.16 0 2.25.75 3.08.75.83 0 1.92-.75 3.08-.75 2.16 0 4.31 2 4.31 5.5 0 3.5-1.18 7.5-3.27 10.28zM12 4c.05-1.1.95-2 2-2 1.05 0 2 .9 2 2 0 1.1-.9 2.05-2 2-.05-.05-.95-.95-2-2z" />
  </svg>
);

const StatusBar = ({ className }: { className?: string }) => (
  <div className={`w-full flex justify-between px-6 pt-2 ${className}`}>
    <span className="text-[14px] font-black tracking-tight text-brand-text">09:41</span>
    <div className="flex gap-1.5 items-center">
      {/* Signal Bars */}
      <div className="flex items-end gap-[1px]">
        {[3, 5, 7, 9].map((h, i) => (
          <div key={i} className="w-[3px] bg-brand-text rounded-full" style={{ height: `${h}px` }} />
        ))}
      </div>
      {/* WiFi Icon */}
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-brand-text" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.55a11 11 0 0 1 14.08 0" /><path d="M1.42 9a16 16 0 0 1 21.16 0" /><path d="M8.53 16.11a6 6 0 0 1 6.95 0" /><line x1="12" y1="20" x2="12.01" y2="20" />
      </svg>
      {/* Battery */}
      <div className="w-6 h-3.5 border-2 border-brand-text/30 rounded-[4px] relative p-[1px]">
        <div className="w-full h-full bg-brand-text rounded-[1px]" style={{ width: '85%' }} />
        <div className="absolute -right-1 top-1 w-0.5 h-1.5 bg-brand-text/30 rounded-full" />
      </div>
    </div>
  </div>
);

type AppRole = 'robot' | 'guardian';
type GuardianTab = 'home' | 'monitor' | 'settings';
type LoginStep = 'login' | 'binding' | 'success';
type TermsType = 'none' | 'service' | 'privacy';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginStep, setLoginStep] = useState<LoginStep>('login');
  const [isRobotBound, setIsRobotBound] = useState(false); // Global robot bonding state
  const [role, setRole] = useState<AppRole>('guardian');
  const [tab, setTab] = useState<GuardianTab>('home');
  const [isElderMode, setIsElderMode] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [isMessageCenterOpen, setIsMessageCenterOpen] = useState(false);
  
  // Terms state
  const [isTermsAgreed, setIsTermsAgreed] = useState(false);
  const [termsModal, setTermsModal] = useState<TermsType>('none');
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    let timer: any;
    if (termsModal !== 'none' && countdown > 0) {
      timer = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [termsModal, countdown]);

  const openTerms = (type: TermsType) => {
    setCountdown(5);
    setTermsModal(type);
  };

  const handleAgreeInModal = () => {
    setIsTermsAgreed(true);
    setTermsModal('none');
  };

  const handleMainLogin = () => {
    if (!isTermsAgreed) return;
    
    if (isRobotBound) {
      // If already bound, go straight to home
      setIsLoggedIn(true);
    } else {
      // Otherwise, go to binding step
      setLoginStep('binding');
    }
  };

  useEffect(() => {
    if (isElderMode) {
      document.body.classList.add('elder-mode');
    } else {
      document.body.classList.remove('elder-mode');
    }
  }, [isElderMode]);

  if (!isLoggedIn) {
    return (
      <div className="h-screen w-screen bg-brand-bg flex items-center justify-center p-6 font-sans">
        <AnimatePresence mode="wait">
          {loginStep === 'login' && (
            <motion.div 
              key="login"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-[380px] bg-white rounded-[56px] pb-10 shadow-2xl flex flex-col items-center relative overflow-hidden"
            >
              <StatusBar className="mb-8" />

              {/* App Logo */}
              <div className="w-24 h-24 bg-brand-primary rounded-[32px] flex items-center justify-center shadow-xl shadow-blue-100 mb-6 font-display">
                <Bot className="w-12 h-12 text-white" />
              </div>

              {/* Title & Version */}
              <div className="text-center mb-10 space-y-1">
                <h1 className="text-[32px] font-black tracking-tight text-brand-text">智护OS</h1>
                <p className="text-slate-400 font-bold text-[15px] tracking-wide">Smart Care OS v5.0</p>
              </div>

              {/* Input Fields */}
              <div className="w-full px-8 space-y-4 mb-8">
                 <div className="relative flex items-center group">
                    <Phone className="absolute left-6 w-5 h-5 text-slate-300 group-focus-within:text-brand-primary transition-colors" />
                    <input type="text" defaultValue="13800138000" placeholder="手机号" className="w-full h-16 bg-slate-50 border-2 border-transparent rounded-[24px] pl-14 pr-6 font-black text-[17px] focus:border-brand-primary focus:bg-white outline-none transition-all" />
                 </div>
                 <div className="relative flex items-center group">
                    <Shield className="absolute left-6 w-5 h-5 text-slate-300 group-focus-within:text-brand-primary transition-colors" />
                    <input type="password" placeholder="验证码" className="w-full h-16 bg-slate-50 border-2 border-transparent rounded-[24px] pl-14 pr-20 font-black text-[17px] focus:border-brand-primary focus:bg-white outline-none transition-all" />
                    <button className="absolute right-6 text-brand-primary font-black text-[15px]">获取</button>
                 </div>
              </div>

              {/* Login Button */}
              <div className="w-full px-8 mb-10">
                <button 
                  disabled={!isTermsAgreed}
                  onClick={handleMainLogin}
                  className={`w-full h-16 rounded-[24px] font-black text-[18px] shadow-xl active:scale-95 transition-all flex items-center justify-center gap-2 ${isTermsAgreed ? 'bg-brand-primary text-white shadow-blue-100' : 'bg-slate-100 text-slate-300 shadow-none grayscale cursor-not-allowed'}`}
                >
                  <span>进入智护空间</span>
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </div>

              {/* Quick Login Section */}
              <div className="w-full px-8 flex flex-col items-center gap-6 mb-8">
                 <div className="w-full flex items-center gap-4">
                    <div className="flex-1 h-[1px] bg-slate-100" />
                    <span className="text-[12px] font-bold text-slate-300 uppercase tracking-widest whitespace-nowrap">快速登录</span>
                    <div className="flex-1 h-[1px] bg-slate-100" />
                 </div>
                 <div className="flex gap-8">
                    <button className="w-16 h-16 bg-white rounded-[24px] flex items-center justify-center hover:bg-slate-50 transition-all border border-slate-100 shadow-sm">
                       <WeChatIcon />
                    </button>
                    <button className="w-16 h-16 bg-white rounded-[24px] flex items-center justify-center hover:bg-slate-50 transition-all border border-slate-100 shadow-sm">
                       <AppleIcon />
                    </button>
                 </div>
              </div>

              {/* Footer Terms */}
              <div className="w-full px-12 flex items-start gap-2">
                <button 
                  onClick={() => setIsTermsAgreed(!isTermsAgreed)}
                  className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center transition-all ${isTermsAgreed ? 'bg-brand-primary border-brand-primary' : 'border-slate-200 bg-white'}`}
                >
                  {isTermsAgreed && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                </button>
                <p className="text-[11px] text-slate-400 font-bold leading-relaxed">
                  登录即代表您已阅读并同意<br/>
                  <span onClick={(e) => { e.stopPropagation(); openTerms('service'); }} className="text-brand-primary cursor-pointer hover:underline">《智护OS服务协议》</span> 与 <span onClick={(e) => { e.stopPropagation(); openTerms('privacy'); }} className="text-brand-primary cursor-pointer hover:underline">《隐私保护政策》</span>
                </p>
              </div>
            </motion.div>
          )}

          {loginStep === 'binding' && (
            <motion.div 
              key="binding"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -25, opacity: 0 }}
              className="w-full max-w-[380px] bg-white rounded-[56px] pb-10 shadow-2xl flex flex-col items-center relative overflow-hidden"
            >
              <StatusBar className="mb-8" />

              <div className="text-center mb-8 px-6">
                 <h2 className="text-[32px] font-black text-brand-text mb-2">绑定机器人</h2>
                 <p className="text-slate-300 font-black text-[18px]">请扫描机器人屏幕上的二维码</p>
              </div>

              {/* Scanning Area with Corner Borders */}
              <div className="relative w-72 h-72 mb-8 group">
                 {/* Corner decorations */}
                 <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-brand-primary rounded-tl-2xl" />
                 <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-brand-primary rounded-tr-2xl" />
                 <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-brand-primary rounded-bl-2xl" />
                 <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-brand-primary rounded-br-2xl" />
                 
                 <div className="absolute inset-4 bg-slate-50/50 rounded-[40px] flex items-center justify-center overflow-hidden">
                    <motion.div 
                      initial={{ y: -100 }}
                      animate={{ y: 280 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-brand-primary to-transparent shadow-[0_0_15px_#3B82F6]"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=400" 
                      alt="Robot with QR" 
                      className="w-full h-full object-cover rounded-[32px] opacity-90"
                    />
                    {/* Simulated QR Overlay - Larger and Fully Opaque */}
                    <div className="absolute w-32 h-32 bg-white p-2 rounded-2xl shadow-2xl flex items-center justify-center">
                       <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=ROBOT_ID_9901" alt="QR" className="w-full h-full" />
                    </div>
                 </div>
              </div>

              {/* Info Box */}
              <div className="mx-8 mb-8 p-6 bg-blue-50/60 rounded-[28px] flex gap-4 items-start border border-blue-100/50">
                 <div className="w-6 h-6 bg-brand-primary rounded-full flex items-center justify-center shrink-0 mt-0.5">
                    <Info className="w-3.5 h-3.5 text-white" />
                 </div>
                 <p className="text-[14px] text-brand-primary font-black leading-relaxed">
                   完成绑定后，您将成为该设备的超级管理员，可授权其他家属共同查看。
                 </p>
              </div>

              {/* Binding Successful Button */}
              <div className="w-full px-8">
                 <button 
                  onClick={() => {
                    setIsRobotBound(true);
                    setLoginStep('success');
                  }}
                  className="w-full h-18 bg-[#0F172A] text-white rounded-[24px] font-black text-[18px] shadow-xl active:scale-95 transition-all"
                >
                  已扫码，开始守护
                </button>
              </div>
            </motion.div>
          )}

          {loginStep === 'success' && (
            <motion.div 
              key="success"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-sm bg-white rounded-[40px] p-12 shadow-2xl text-center space-y-8"
            >
               <div className="w-24 h-24 bg-brand-success rounded-full mx-auto flex items-center justify-center shadow-xl shadow-green-100">
                  <CheckCircle2 className="w-12 h-12 text-white" />
               </div>
               <div className="space-y-2">
                  <h2 className="text-[32px] font-black text-brand-text">绑定成功</h2>
                  <p className="text-slate-400 font-black">欢迎使用智护OS</p>
               </div>
               <button 
                onClick={() => setIsLoggedIn(true)}
                className="w-full h-18 bg-slate-900 text-white rounded-[24px] font-black text-[19px] shadow-xl active:scale-95 transition-transform"
              >
                进入工作台
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-brand-bg flex items-center justify-center md:p-12 font-sans select-none relative">
      {/* Simulation Toggles */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-4">
         <motion.button 
           whileHover={{ scale: 1.1 }}
           whileTap={{ scale: 0.8 }}
           onClick={() => setRole(role === 'robot' ? 'guardian' : 'robot')}
           className="w-14 h-14 rounded-full bg-slate-800 text-white flex items-center justify-center shadow-xl border-4 border-white"
           title="切换终端 (机器人/APP)"
         >
           <Power className="w-6 h-6" />
         </motion.button>
         
         <motion.button 
           whileHover={{ scale: 1.1 }}
           whileTap={{ scale: 0.8 }}
           onClick={() => setIsAlertOpen(true)}
           className="w-14 h-14 rounded-full bg-brand-danger text-white flex items-center justify-center shadow-xl border-4 border-white"
           title="模拟紧急告警"
         >
           <ShieldAlert className="w-6 h-6" />
         </motion.button>

         <motion.button 
           whileHover={{ scale: 1.1 }}
           whileTap={{ scale: 0.8 }}
           onClick={() => setIsMessageCenterOpen(true)}
           className="w-14 h-14 rounded-full bg-brand-primary text-white flex items-center justify-center shadow-xl border-4 border-white"
           title="消息中心"
         >
           <Bell className="w-6 h-6" />
         </motion.button>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-[420px] h-full max-h-[850px] bg-brand-terminal rounded-[64px] terminal-border shadow-2xl relative flex flex-col overflow-hidden">
        {/* Persistent Status Bar for the "Phone" */}
        {isLoggedIn && role === 'guardian' && <StatusBar className="bg-white" />}
        
        <main className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {role === 'robot' ? (
              <motion.div key="robot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full">
                <RobotTerminal />
              </motion.div>
            ) : (
              <motion.div key="guardian" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col">
                <div className="flex-1 overflow-hidden">
                  {tab === 'home' && <GuardianHome />}
                  {tab === 'monitor' && <GuardianMonitor />}
                  {tab === 'settings' && <GuardianSettings isElderMode={isElderMode} onToggleElderMode={() => setIsElderMode(!isElderMode)} />}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Guardian Navigation */}
        {role === 'guardian' && (
          <nav className="h-24 bg-white/95 backdrop-blur-md border-t border-slate-200 flex items-center justify-around px-4 shadow-inner shrink-0 z-30">
            <NavButton active={tab === 'home'} onClick={() => setTab('home')} icon={<LayoutDashboard />} label="概览" />
            <NavButton active={tab === 'monitor'} onClick={() => setTab('monitor')} icon={<Radio />} label="安全" />
            <NavButton active={tab === 'settings'} onClick={() => setTab('settings')} icon={<Settings />} label="我的" />
          </nav>
        )}
      </div>

      {/* Emergency Alert Overlay */}
      <GuardianAlert 
        isOpen={isAlertOpen} 
        onClose={() => setIsAlertOpen(false)}
        onCall120={() => {
          console.log('Calling 120...');
          setIsAlertOpen(false);
        }}
        onCallMom={() => {
          setTab('monitor');
          setIsAlertOpen(false);
        }}
      />

      {/* Message Center Overlay */}
      <AnimatePresence>
        {isMessageCenterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-end md:items-center justify-center p-4"
          >
             <motion.div 
               initial={{ y: 100, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               exit={{ y: 100, opacity: 0 }}
               className="bg-white w-full max-w-sm rounded-[40px] p-8 shadow-2xl relative"
             >
                <div className="flex items-center justify-between mb-8">
                   <h3 className="text-[24px] font-black tracking-tight">消息中心</h3>
                   <button onClick={() => setIsMessageCenterOpen(false)} className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
                      <X className="w-6 h-6" />
                   </button>
                </div>

                <div className="space-y-6 max-h-[400px] overflow-y-auto no-scrollbar pb-4">
                   <MessageItem icon={<Info />} title="系统升级通知" content="智护OS V1.1.2 稳定版已推送" time="刚刚" />
                   <MessageItem icon={<CheckCircle2 />} title="康养任务完成" content="今日晨间血压测量已完成" time="1小时前" />
                   <MessageItem icon={<ShieldAlert />} title="设备低电量提醒" content="机器人电量低于 20%，请注意" time="3小时前" />
                   <MessageItem icon={<Radio />} title="位置变更通知" content="母亲已进入：洗手间" time="昨天" />
                </div>

                <button className="w-full h-16 mt-6 bg-slate-900 text-white rounded-[24px] font-black text-sm uppercase tracking-widest active:scale-95 transition-transform">
                   清除全部消息
                </button>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Terms Countdown Modal */}
      <AnimatePresence>
        {termsModal !== 'none' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-[360px] rounded-[48px] p-8 shadow-2xl flex flex-col h-[80vh] max-h-[600px]"
            >
              <div className="flex items-center justify-between mb-6 shrink-0">
                <h3 className="text-[20px] font-black">
                  {termsModal === 'service' ? '智护OS服务协议' : '隐私保护政策'}
                </h3>
                <button onClick={() => setTermsModal('none')} className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto pr-2 no-scrollbar space-y-4 text-slate-500 text-[14px] leading-relaxed font-bold">
                <p>欢迎使用智护OS（以下简称“本服务”）。在您使用本服务前，请认真阅读本协议所有条款。</p>
                <p>1. 服务内容：本服务为您提供智能机器人远程看护、健康数据监测及异常告警等功能。</p>
                <p>2. 用户规范：您应当确保绑定设备的合法性，不得利用本服务从事违法违规活动。</p>
                <p>3. 隐私保护：我们将严格保护您的个人信息，详见《隐私保护政策》。</p>
                <p>4. 责任限制：基于网络环境的复杂性，我们不对因不可抗力导致的服务中断承担损害赔偿责任。</p>
                <p>5. 协议修改：我们有权在必要时修改本协议条款，并在应用内进行公示。</p>
                <div className="h-20" /> {/* Extra space */}
              </div>

              <div className="pt-6 shrink-0">
                <button
                  disabled={countdown > 0}
                  onClick={handleAgreeInModal}
                  className={`w-full h-16 rounded-[24px] font-black text-[17px] active:scale-95 transition-all flex items-center justify-center gap-2 ${countdown > 0 ? 'bg-slate-100 text-slate-400 italic' : 'bg-brand-primary text-white shadow-lg shadow-blue-100'}`}
                >
                  {countdown > 0 ? (
                    <span>请认真阅读 ({countdown}s)</span>
                  ) : (
                    <span>我已阅读并同意</span>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MessageItem({ icon, title, content, time }: any) {
  return (
    <div className="flex gap-4 group">
       <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 shrink-0">
          {cloneElement(icon, { className: 'w-6 h-6' })}
       </div>
       <div className="border-b border-slate-50 pb-4 flex-1">
          <div className="flex justify-between items-start mb-1">
             <h4 className="font-black text-[16px] text-brand-text">{title}</h4>
             <span className="text-[11px] font-black text-slate-300 uppercase">{time}</span>
          </div>
          <p className="text-[14px] text-slate-400 font-medium leading-normal">{content}</p>
       </div>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 transition-all ${active ? 'text-brand-primary scale-105' : 'text-slate-400 opacity-60'}`}
    >
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${active ? 'bg-blue-50' : 'bg-transparent'}`}>
        {cloneElement(icon as React.ReactElement, { className: 'w-7 h-7' })}
      </div>
      <span className="text-[10px] font-black uppercase tracking-tighter">{label}</span>
    </button>
  );
}
