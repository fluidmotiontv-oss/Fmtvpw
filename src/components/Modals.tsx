import React, { useState } from 'react';
import { BroadcastFeed, CommunityStory } from '../types';
import { X, Send, Tv, Calendar, CheckCircle, Radio, Sparkles, BookOpen } from 'lucide-react';

interface SubmitStoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (story: Omit<CommunityStory, 'id' | 'timestamp' | 'votes'>) => void;
}

export const SubmitStoryModal: React.FC<SubmitStoryModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('River Tactics');
  const [content, setContent] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !author) return;
    onSubmit({ title, author, category, content });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setTitle('');
      setAuthor('');
      setContent('');
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-200 flex items-center gap-2">
            <Send className="w-3.5 h-3.5 text-orange-400" /> Dispatch Community Story
          </h3>
          <button onClick={onClose} className="text-zinc-500 hover:text-zinc-200 text-sm">✕</button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-3">
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
            <div className="text-base font-bold text-white uppercase tracking-tight">Dispatch Transmitted</div>
            <p className="text-xs text-zinc-400">Your story has been added to the satellite broadcast queue.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            <div>
              <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1">
                Story Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Sandbar Surf Conditions"
                className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 font-sans"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1">
                  Contributor Name
                </label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Hemi T."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 font-sans"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-emerald-500 font-sans"
                >
                  <option value="River Tactics">River Tactics</option>
                  <option value="Oral History">Oral History</option>
                  <option value="Ecology & Duneland">Ecology & Duneland</option>
                  <option value="Surf & Tide Alert">Surf & Tide Alert</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest mb-1">
                Report Content
              </label>
              <textarea
                required
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share observations, historic recollections, or sea reports..."
                className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 font-sans"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-2.5 rounded text-xs uppercase tracking-widest transition-colors shadow-md shadow-emerald-500/20"
            >
              Broadcast Story to Feed
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

interface StageSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  broadcasts: BroadcastFeed[];
  currentFeedId: string;
  onSelectStage: (feed: BroadcastFeed) => void;
}

export const StageSwitcherModal: React.FC<StageSwitcherModalProps> = ({
  isOpen,
  onClose,
  broadcasts,
  currentFeedId,
  onSelectStage,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl w-full max-w-xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-200 flex items-center gap-2">
            <Tv className="w-3.5 h-3.5 text-emerald-400" /> Satellite Stage Feeds Switcher
          </h3>
          <button onClick={onClose} className="text-zinc-500 hover:text-zinc-200 text-sm">✕</button>
        </div>

        <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {broadcasts.map((feed) => {
            const isCurrent = feed.id === currentFeedId;
            return (
              <div
                key={feed.id}
                onClick={() => {
                  onSelectStage(feed);
                  onClose();
                }}
                className={`p-3 rounded-lg border cursor-pointer transition-all flex flex-col justify-between gap-3 ${
                  isCurrent
                    ? 'bg-emerald-950/40 border-emerald-500 text-white ring-1 ring-emerald-500'
                    : 'bg-zinc-900 border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:bg-zinc-850'
                }`}
              >
                <div className="h-24 rounded bg-zinc-950 overflow-hidden relative">
                  <img src={feed.thumbnail} alt={feed.title} className="w-full h-full object-cover opacity-60" />
                  <div className="absolute top-2 left-2 bg-black/80 px-2 py-0.5 rounded text-[9px] font-mono text-emerald-400 font-bold border border-zinc-800">
                    {feed.temporalDegree}
                  </div>
                  {isCurrent && (
                    <div className="absolute bottom-2 right-2 bg-emerald-500 text-black px-2 py-0.5 rounded text-[9px] font-mono font-extrabold uppercase">
                      ACTIVE STAGE
                    </div>
                  )}
                </div>

                <div>
                  <div className="text-xs font-bold uppercase truncate">{feed.title}</div>
                  <div className="text-[10px] text-zinc-500 truncate mt-0.5">{feed.subtitle}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface ScheduleManifestModalProps {
  isOpen: boolean;
  onClose: () => void;
  broadcasts: BroadcastFeed[];
  onSelectFeed: (feed: BroadcastFeed) => void;
}

export const ScheduleManifestModal: React.FC<ScheduleManifestModalProps> = ({
  isOpen,
  onClose,
  broadcasts,
  onSelectFeed,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  if (!isOpen) return null;

  const filtered = filterCategory === 'ALL'
    ? broadcasts
    : broadcasts.filter((b) => b.category === filterCategory);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
        <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-200 flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-orange-400" /> Master 26.6h Broadcast Manifest
          </h3>
          <button onClick={onClose} className="text-zinc-500 hover:text-zinc-200 text-sm">✕</button>
        </div>

        <div className="p-3 border-b border-zinc-800 flex gap-2 overflow-x-auto bg-zinc-900/30">
          {['ALL', 'Sacred Cycle', 'Coastal Life', 'History', 'Oral History'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1 text-[10px] font-mono uppercase font-bold rounded transition-colors whitespace-nowrap ${
                filterCategory === cat
                  ? 'bg-emerald-500 text-black'
                  : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                onSelectFeed(item);
                onClose();
              }}
              className="p-3 bg-zinc-900 border border-zinc-800 hover:border-emerald-500/50 rounded-lg flex gap-4 items-center cursor-pointer group transition-all"
            >
              <div className="w-12 h-12 rounded bg-zinc-950 overflow-hidden shrink-0 border border-zinc-800">
                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-emerald-400">{item.temporalDegree}</span>
                  <span className="text-xs font-bold uppercase text-zinc-100 group-hover:text-emerald-300 truncate">
                    {item.title}
                  </span>
                </div>
                <p className="text-[10px] text-zinc-400 truncate mt-0.5">{item.description}</p>
              </div>
              <div className="text-[10px] font-mono text-zinc-500 shrink-0">
                {item.duration}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
