import React, { useState, useEffect } from 'react';
import { NEWS_TICKER_ITEMS } from '../data';
import { Send, SlidersHorizontal, ChevronRight, Radio } from 'lucide-react';

interface FooterTickerProps {
  onOpenSubmitStory: () => void;
  onOpenStageSwitcher: () => void;
}

export const FooterTicker: React.FC<FooterTickerProps> = ({
  onOpenSubmitStory,
  onOpenStageSwitcher,
}) => {
  const [activeTickerIndex, setActiveTickerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTickerIndex((prev) => (prev + 1) % NEWS_TICKER_ITEMS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3 shrink-0 border-t border-zinc-800/90">
      {/* News / Ticker Box */}
      <div className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg p-1.5 flex items-center gap-2 overflow-hidden">
        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[9px] font-mono font-black uppercase px-2 py-1 rounded shrink-0 flex items-center gap-1">
          <Radio className="w-3 h-3 text-emerald-400 animate-pulse" /> LIVE TICKER
        </span>

        <div className="flex-1 overflow-hidden relative h-6 flex items-center">
          <p className="text-[11px] font-mono text-zinc-300 font-medium truncate animate-in fade-in slide-in-from-bottom-1 duration-300">
            {NEWS_TICKER_ITEMS[activeTickerIndex]}
          </p>
        </div>

        <button
          onClick={() => setActiveTickerIndex((prev) => (prev + 1) % NEWS_TICKER_ITEMS.length)}
          className="text-zinc-500 hover:text-zinc-300 p-1 shrink-0"
          title="Next News Item"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button
          onClick={onOpenSubmitStory}
          className="px-4 py-2 border border-zinc-800 hover:border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-[10px] font-bold uppercase tracking-widest rounded transition-colors flex items-center gap-1.5"
        >
          <Send className="w-3 h-3 text-orange-400" />
          Submit Story
        </button>
        <button
          onClick={onOpenStageSwitcher}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black text-[10px] font-extrabold uppercase tracking-widest rounded transition-colors flex items-center gap-1.5 shadow-md shadow-emerald-500/20"
        >
          <SlidersHorizontal className="w-3 h-3" />
          Main Stage Switcher
        </button>
      </div>
    </footer>
  );
};
