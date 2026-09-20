import React, { useState } from 'react';
import { Play, Pause, Flame, ThumbsUp, Volume2, VolumeX, Maximize2, Radio, Sparkles, MessageSquare, Info } from 'lucide-react';
import { BroadcastFeed } from '../types';

interface MainBroadcastProps {
  currentFeed: BroadcastFeed;
  onSelectNext: () => void;
}

export const MainBroadcast: React.FC<MainBroadcastProps> = ({ currentFeed, onSelectNext }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [candles, setCandles] = useState(148);
  const [flameAnimating, setFlameAnimating] = useState(false);
  const [skipVote, setSkipVote] = useState(42);
  const [hasVotedSkip, setHasVotedSkip] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [comments, setComments] = useState<string[]>([
    'Arohanui from Sunset Beach!',
    'Current is looking steady at Maunsell point today.',
    'Blessings for the river & ocean junction.'
  ]);
  const [newComment, setNewComment] = useState('');

  const handleLightCandle = () => {
    setCandles((prev) => prev + 1);
    setFlameAnimating(true);
    setTimeout(() => setFlameAnimating(false), 800);
  };

  const handleVoteSkip = () => {
    if (!hasVotedSkip) {
      setSkipVote((prev) => Math.min(prev + 1, 100));
      setHasVotedSkip(true);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments((prev) => [...prev, newComment.trim()]);
    setNewComment('');
  };

  return (
    <div className="col-span-12 lg:col-span-8 row-span-4 bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden relative group flex flex-col justify-between min-h-[360px] lg:min-h-[440px]">
      {/* Background Image / Video Canvas Layer */}
      <div className="absolute inset-0 bg-zinc-950 flex items-center justify-center overflow-hidden">
        {currentFeed.videoId && isPlaying ? (
          <iframe
            src={`https://www.youtube.com/embed/${currentFeed.videoId}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=1`}
            title={currentFeed.title}
            className="w-full h-full object-cover opacity-90 border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            <img
              src={currentFeed.thumbnail}
              alt={currentFeed.title}
              className={`w-full h-full object-cover opacity-50 transition-transform duration-700 ${
                isPlaying ? 'scale-105 filter brightness-90' : 'scale-100 blur-[2px]'
              }`}
            />
            {/* Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-zinc-950/60 pointer-events-none" />

            {/* Central Play/Pause Overlay */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute inset-0 flex items-center justify-center group/btn"
              aria-label={isPlaying ? 'Pause broadcast' : 'Play broadcast'}
            >
              <div className="h-16 w-16 border-2 border-white/80 rounded-full flex items-center justify-center bg-black/40 backdrop-blur-md group-hover/btn:scale-110 group-hover/btn:border-emerald-400 group-hover/btn:bg-black/60 transition-all shadow-xl">
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-white fill-white group-hover/btn:text-emerald-400 group-hover/btn:fill-emerald-400" />
                ) : (
                  <Play className="w-6 h-6 text-white fill-white ml-1 group-hover/btn:text-emerald-400 group-hover/btn:fill-emerald-400" />
                )}
              </div>
            </button>
          </>
        )}
      </div>

      {/* TOP OVERLAY LABELS */}
      <div className="relative z-10 p-4 sm:p-6 flex items-center justify-between gap-2 flex-wrap pointer-events-auto">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-1 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 shadow-md">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            LIVE BROADCAST
          </span>
          <span className="px-2.5 py-1 bg-orange-600/20 text-orange-400 border border-orange-600/50 text-[10px] font-bold uppercase tracking-widest">
            {currentFeed.tag}
          </span>
          <span className="px-2 py-0.5 bg-zinc-900/80 backdrop-blur text-zinc-300 border border-zinc-700 font-mono text-[10px] rounded">
            DEGREE: {currentFeed.temporalDegree}
          </span>
        </div>

        {/* Video controls toolbar */}
        <div className="flex items-center gap-2 bg-black/60 backdrop-blur border border-zinc-800 rounded-full px-3 py-1 text-zinc-300">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-1 hover:text-white transition-colors"
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>
          <div className="h-3 w-[1px] bg-zinc-700" />
          <button
            onClick={() => setShowDetails(!showDetails)}
            className={`p-1 transition-colors ${showDetails ? 'text-emerald-400' : 'hover:text-white'}`}
            title="Toggle Program Info"
          >
            <Info className="w-4 h-4" />
          </button>
          <div className="h-3 w-[1px] bg-zinc-700" />
          <button onClick={onSelectNext} className="p-1 hover:text-white transition-colors text-xs font-mono" title="Next Broadcast">
            NEXT &rarr;
          </button>
        </div>
      </div>

      {/* Program Details Modal Overlay */}
      {showDetails && (
        <div className="relative z-20 mx-4 sm:mx-6 p-4 bg-zinc-950/90 backdrop-blur border border-zinc-800 rounded-xl text-xs space-y-2 animate-in fade-in duration-200">
          <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
            <span className="font-mono text-emerald-400 font-bold uppercase">{currentFeed.category} Archive Spec</span>
            <button onClick={() => setShowDetails(false)} className="text-zinc-500 hover:text-zinc-200">✕</button>
          </div>
          <p className="text-zinc-300 leading-relaxed">{currentFeed.description}</p>
          <div className="flex gap-4 text-[10px] text-zinc-500 font-mono pt-1">
            <span>DURATION: {currentFeed.duration}</span>
            <span>VIEWERS: {currentFeed.viewers} LIVE</span>
            <span>LOCATION: MAUNSELL RIVER MOUTH</span>
          </div>
        </div>
      )}

      {/* BOTTOM OVERLAY & ACTIONS */}
      <div className="relative z-10 p-4 sm:p-6 space-y-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter text-white drop-shadow-md">
            {currentFeed.title}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-300 mt-1 max-w-xl leading-relaxed drop-shadow">
            {currentFeed.subtitle}. {currentFeed.description}
          </p>
        </div>

        {/* Action Row: Light Candle & Skip Vote Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
          <button
            onClick={handleLightCandle}
            className={`relative overflow-hidden bg-orange-500 hover:bg-orange-600 text-black font-extrabold py-2.5 px-6 rounded-full text-xs uppercase tracking-widest transition-all transform active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 ${
              flameAnimating ? 'ring-2 ring-orange-300 scale-105' : ''
            }`}
          >
            <Flame className={`w-4 h-4 text-black ${flameAnimating ? 'animate-bounce text-yellow-200' : ''}`} />
            <span>Light Candle ({candles})</span>
            {flameAnimating && (
              <span className="absolute -top-6 text-yellow-300 font-mono text-xs animate-fade-out">+1 Flame</span>
            )}
          </button>

          <div className="flex-1 flex items-center gap-3 bg-black/40 backdrop-blur p-2 rounded-xl border border-zinc-800/80">
            <button
              onClick={handleVoteSkip}
              disabled={hasVotedSkip}
              className={`text-[10px] font-mono uppercase font-bold px-3 py-1.5 rounded transition-colors shrink-0 ${
                hasVotedSkip ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200'
              }`}
            >
              {hasVotedSkip ? 'Voted' : 'Vote Skip'}
            </button>
            <div className="flex-1 h-2.5 bg-zinc-800 rounded-full overflow-hidden p-0.5 border border-zinc-700">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${skipVote}%` }}
              />
            </div>
            <span className="text-[10px] font-mono text-zinc-400 uppercase shrink-0">
              Skip Vote: {skipVote}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
