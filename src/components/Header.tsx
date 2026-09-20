import React, { useState, useEffect } from 'react';
import { Radio, Activity, Clock, ShieldCheck, Tv, Youtube, HardDrive } from 'lucide-react';

interface HeaderProps {
  onOpenStageSwitcher: () => void;
  onOpenYouTubeScraper: () => void;
  onOpenDriveAudit: () => void;
  activeStageName: string;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenStageSwitcher,
  onOpenYouTubeScraper,
  onOpenDriveAudit,
  activeStageName,
}) => {
  const [timeStr, setTimeStr] = useState('');
  const [degree, setDegree] = useState('09°');
  const [heartbeatCount, setHeartbeatCount] = useState(8.0);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');
      setTimeStr(`${hrs} : ${mins} : ${secs}`);
      
      // Calculate dynamic degree cycle
      const currentDeg = Math.floor((now.getMinutes() / 60) * 36) ;
      setDegree(`${String(currentDeg).padStart(2, '0')}°`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const pulseTimer = setInterval(() => {
      setHeartbeatCount((prev) => parseFloat((7.8 + Math.random() * 0.4).toFixed(1)));
    }, 4000);
    return () => clearInterval(pulseTimer);
  }, []);

  return (
    <header className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-zinc-800 pb-4 gap-4 shrink-0">
      <div className="flex items-center gap-3 sm:gap-5 flex-wrap">
        <div className="bg-emerald-500 text-black px-3 py-1 text-xs font-black tracking-tighter flex items-center gap-1.5 shadow-sm shadow-emerald-500/20">
          <Tv className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>FLUID MOTION TV</span>
        </div>

        <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 p-1 rounded-lg">
          <button
            onClick={onOpenYouTubeScraper}
            className="px-2.5 py-1 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 text-[10px] font-mono font-bold uppercase rounded flex items-center gap-1.5 transition-colors"
            title="YouTube Video & Channel Scraper Engine"
          >
            <Youtube className="w-3.5 h-3.5 text-red-500" />
            <span>YT Scraper</span>
          </button>

          <button
            onClick={onOpenDriveAudit}
            className="px-2.5 py-1 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30 text-[10px] font-mono font-bold uppercase rounded flex items-center gap-1.5 transition-colors"
            title="Google Drive Archive Security & Media Audit"
          >
            <HardDrive className="w-3.5 h-3.5 text-blue-400" />
            <span>Drive Audit</span>
          </button>
        </div>

        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <h1 className="text-base sm:text-lg font-bold tracking-tight leading-none uppercase text-zinc-100">
              Port Waikato — The Rivermouth Channel
            </h1>
            <span className="hidden xl:inline-block px-1.5 py-0.5 text-[9px] font-mono bg-zinc-800 text-emerald-400 border border-zinc-700 rounded">
              {activeStageName}
            </span>
          </div>
          <p className="text-[10px] text-zinc-500 font-mono tracking-widest mt-1 flex items-center gap-2">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3 h-3" /> SATELLITE SYNC: ACTIVE
            </span>
            <span className="text-zinc-700">//</span>
            <span>PORT: 3000</span>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between w-full md:w-auto gap-4 sm:gap-6">
        <button
          onClick={onOpenStageSwitcher}
          className="md:hidden px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 text-xs font-mono uppercase tracking-wider rounded"
        >
          Feed: {activeStageName}
        </button>

        <div className="flex items-center gap-6 ml-auto md:ml-0">
          <div className="flex flex-col items-end">
            <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-widest flex items-center gap-1">
              <Clock className="w-2.5 h-2.5" /> D9 Temporal Clock
            </span>
            <span className="text-xl sm:text-2xl font-mono font-bold text-emerald-400 tabular-nums flex items-center gap-1.5">
              <span>{degree}</span>
              <span className="text-zinc-600">:</span>
              <span className="text-zinc-200">{timeStr || '09 : 14 : 22'}</span>
              <span className="text-[10px] text-orange-500 bg-orange-950/50 border border-orange-800/60 px-1 rounded ml-1">
                [APEX]
              </span>
            </span>
          </div>

          <div className="h-9 w-[1px] bg-zinc-800 hidden sm:block"></div>

          <div className="flex flex-col items-end hidden sm:flex">
            <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-widest flex items-center gap-1">
              <Activity className="w-2.5 h-2.5" /> Heartbeat
            </span>
            <span className="flex items-center gap-2 mt-0.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono text-zinc-300">{heartbeatCount}s POLL</span>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
