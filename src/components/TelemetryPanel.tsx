import React, { useState, useEffect } from 'react';
import { TelemetryData } from '../types';
import { Activity, Waves, Users, Signal, Coins, ArrowUpRight, Zap } from 'lucide-react';

export const TelemetryPanel: React.FC = () => {
  const [telemetry, setTelemetry] = useState<TelemetryData>({
    meshGateway: 'D9-X92-ALFA',
    tideLevel: '+1.2M',
    tideDirection: 'Rising',
    waterTemp: '16.4°C',
    windSpeed: '12 knots WNW',
    viewerCount: 1204,
    shavings: 48201,
    signalStrength: 98,
  });

  const [tideHistory, setTideHistory] = useState<number[]>([10, 14, 18, 22, 28, 35, 42, 48, 55, 62, 70, 75, 82]);

  // Simulate periodic live telemetry updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry((prev) => {
        const viewerDelta = Math.floor(Math.random() * 9) - 4;
        const shavingDelta = Math.random() > 0.4 ? 1 : 0;
        return {
          ...prev,
          viewerCount: Math.max(1000, prev.viewerCount + viewerDelta),
          shavings: prev.shavings + shavingDelta,
          signalStrength: Math.min(100, Math.max(94, prev.signalStrength + (Math.random() > 0.5 ? 1 : -1))),
        };
      });

      setTideHistory((prev) => {
        const nextVal = Math.min(100, Math.max(10, prev[prev.length - 1] + (Math.random() * 4 - 1.5)));
        return [...prev.slice(1), parseFloat(nextVal.toFixed(1))];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="col-span-12 lg:col-span-4 row-span-2 bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2.5">
        <h3 className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
          <Activity className="w-3 h-3 text-emerald-400" /> Telemetry Stream
        </h3>
        <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded flex items-center gap-1 font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> SYNCED
        </span>
      </div>

      {/* Telemetry Metrics List */}
      <div className="space-y-2.5 text-xs">
        <div className="flex justify-between items-center border-b border-zinc-800/50 pb-2">
          <span className="text-zinc-400 font-sans">Mesh Gateway</span>
          <span className="font-mono text-zinc-200 font-semibold">{telemetry.meshGateway}</span>
        </div>

        <div className="flex justify-between items-center border-b border-zinc-800/50 pb-2">
          <span className="text-zinc-400 font-sans flex items-center gap-1">
            <Waves className="w-3 h-3 text-blue-400" /> Tide Level
          </span>
          <span className="font-mono text-blue-400 font-bold flex items-center gap-1">
            {telemetry.tideLevel} ({telemetry.tideDirection}) <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>

        <div className="flex justify-between items-center border-b border-zinc-800/50 pb-2">
          <span className="text-zinc-400 font-sans flex items-center gap-1">
            <Users className="w-3 h-3 text-zinc-400" /> Viewer Count
          </span>
          <span className="font-mono text-zinc-100 font-bold tabular-nums">
            {telemetry.viewerCount.toLocaleString()}
          </span>
        </div>

        {/* Tide sparkline mini visualization */}
        <div className="pt-1">
          <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500 uppercase mb-1">
            <span>Rivermouth Bar Height</span>
            <span>Live Oscillation</span>
          </div>
          <div className="h-8 w-full bg-zinc-950 rounded border border-zinc-800/80 p-1 flex items-end justify-between gap-1 overflow-hidden">
            {tideHistory.map((val, idx) => (
              <div
                key={idx}
                className="flex-1 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-sm transition-all duration-500"
                style={{ height: `${val}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Shavings & Signal Cards */}
      <div className="flex gap-2.5 pt-1">
        <div className="flex-1 bg-zinc-950 p-2.5 border border-zinc-800 rounded-lg flex flex-col justify-between">
          <div className="text-[8px] text-zinc-500 uppercase font-mono tracking-wider flex items-center gap-1">
            <Coins className="w-2.5 h-2.5 text-yellow-500" /> Shavings
          </div>
          <div className="text-base sm:text-lg font-bold font-mono text-yellow-500 tabular-nums mt-0.5">
            {telemetry.shavings.toLocaleString()}
          </div>
        </div>

        <div className="flex-1 bg-zinc-950 p-2.5 border border-zinc-800 rounded-lg flex flex-col justify-between">
          <div className="text-[8px] text-zinc-500 uppercase font-mono tracking-wider flex items-center gap-1">
            <Signal className="w-2.5 h-2.5 text-emerald-500" /> Signal Quality
          </div>
          <div className="text-base sm:text-lg font-bold font-mono text-emerald-400 tabular-nums mt-0.5 flex items-center gap-1">
            {telemetry.signalStrength}%
          </div>
        </div>
      </div>
    </div>
  );
};
