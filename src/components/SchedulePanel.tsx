import React from 'react';
import { BroadcastFeed } from '../types';
import { Clock, Play, Calendar } from 'lucide-react';

interface SchedulePanelProps {
  broadcasts: BroadcastFeed[];
  currentFeedId: string;
  onSelectFeed: (feed: BroadcastFeed) => void;
  onOpenFullManifest: () => void;
}

export const SchedulePanel: React.FC<SchedulePanelProps> = ({
  broadcasts,
  currentFeedId,
  onSelectFeed,
  onOpenFullManifest,
}) => {
  return (
    <div className="col-span-12 lg:col-span-4 row-span-4 bg-zinc-950 border border-zinc-800 rounded-xl p-4 sm:p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4 border-b border-zinc-800 pb-3">
          <h3 className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-orange-400" /> Next Runs // Loop 26.6h
          </h3>
          <span className="text-[9px] font-mono text-zinc-500 uppercase">5 Items Loaded</span>
        </div>

        <div className="space-y-3">
          {broadcasts.map((item) => {
            const isSelected = item.id === currentFeedId;
            const isApex = item.temporalDegree === '22°';
            return (
              <div
                key={item.id}
                onClick={() => onSelectFeed(item)}
                className={`flex gap-3.5 p-2.5 rounded-lg border transition-all cursor-pointer group ${
                  isSelected
                    ? 'bg-emerald-950/20 border-emerald-500/50 text-white'
                    : isApex
                    ? 'border-orange-500/40 bg-orange-500/5 hover:bg-orange-500/10'
                    : 'border-zinc-800/80 hover:border-zinc-700 bg-zinc-900/40 hover:bg-zinc-900'
                }`}
              >
                <div
                  className={`w-10 text-xs font-mono font-bold shrink-0 flex items-center justify-center rounded ${
                    isSelected
                      ? 'text-emerald-400 bg-emerald-950/60 border border-emerald-800/60'
                      : isApex
                      ? 'text-orange-400 bg-orange-950/50 border border-orange-800/60'
                      : 'text-zinc-500 bg-zinc-900 border border-zinc-800'
                  }`}
                >
                  {item.temporalDegree}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-xs font-bold uppercase truncate ${
                        isSelected
                          ? 'text-emerald-300'
                          : isApex
                          ? 'text-orange-300'
                          : 'text-zinc-200 group-hover:text-white'
                      }`}
                    >
                      {item.title}
                    </span>
                    {isSelected && (
                      <span className="text-[9px] font-mono font-extrabold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-500/30 shrink-0">
                        ON AIR
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-[10px] truncate mt-0.5 ${
                      isApex ? 'text-orange-400/80' : 'text-zinc-400'
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </div>

                <div className="flex items-center shrink-0 text-zinc-600 group-hover:text-zinc-300 transition-colors">
                  <Play className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <button
        onClick={onOpenFullManifest}
        className="mt-4 w-full border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-200 py-2.5 rounded-lg text-[10px] uppercase tracking-widest font-bold transition-colors flex items-center justify-center gap-2"
      >
        <Calendar className="w-3.5 h-3.5 text-zinc-400" />
        Full Schedule Manifest
      </button>
    </div>
  );
};
