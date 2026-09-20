import React, { useState, useEffect } from 'react';
import { BroadcastFeed } from '../types';
import { Youtube, Search, Sparkles, Download, Check, AlertCircle, RefreshCw, Radio, Play } from 'lucide-react';

interface YouTubeScraperModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportFeed: (feed: BroadcastFeed) => void;
}

export const YouTubeScraperModal: React.FC<YouTubeScraperModalProps> = ({
  isOpen,
  onClose,
  onImportFeed,
}) => {
  const [urlOrQuery, setUrlOrQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scrapedResult, setScrapedResult] = useState<BroadcastFeed | null>(null);
  const [discoveredFeeds, setDiscoveredFeeds] = useState<BroadcastFeed[]>([]);
  const [importedIds, setImportedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isOpen) {
      fetchDiscoveredFeeds();
    }
  }, [isOpen]);

  const fetchDiscoveredFeeds = async () => {
    try {
      const res = await fetch('/api/youtube/search-feeds');
      const data = await res.json();
      if (data.success && data.feeds) {
        setDiscoveredFeeds(data.feeds);
      }
    } catch (e) {
      console.warn('Failed to load pre-scraped feeds', e);
    }
  };

  if (!isOpen) return null;

  const handleScrape = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlOrQuery.trim()) return;

    setLoading(true);
    setError(null);
    setScrapedResult(null);

    try {
      const isUrl = urlOrQuery.includes('youtube.com') || urlOrQuery.includes('youtu.be');
      const res = await fetch('/api/youtube/scrape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isUrl ? { url: urlOrQuery } : { query: urlOrQuery }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to scrape YouTube feed');
      }

      setScrapedResult(data.feed);
    } catch (err: any) {
      setError(err.message || 'Error executing YouTube scraper');
    } finally {
      setLoading(false);
    }
  };

  const handleImport = (feed: BroadcastFeed) => {
    onImportFeed(feed);
    setImportedIds((prev) => ({ ...prev, [feed.id]: true }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/60">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-red-600/20 text-red-500 rounded border border-red-500/30">
              <Youtube className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-100 flex items-center gap-2">
                YouTube Stream Scraper & Discovery Engine
              </h3>
              <p className="text-[10px] text-zinc-400 font-mono">
                Extract video feeds, auto-categorize with Gemini AI & sync to Bento Grid
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-zinc-200 text-sm">✕</button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-6 flex-1">
          {/* Scraper Input Form */}
          <form onSubmit={handleScrape} className="space-y-3 bg-zinc-900/50 p-4 rounded-lg border border-zinc-800">
            <label className="block text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
              Enter YouTube Video URL, Channel Link, or Keyword Query
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={urlOrQuery}
                  onChange={(e) => setUrlOrQuery(e.target.value)}
                  placeholder="e.g. https://www.youtube.com/watch?v=... or 'Port Waikato Fishing'"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-9 pr-3 py-2.5 text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-red-500 font-sans"
                />
                <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-3" />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-red-600 hover:bg-red-500 text-white font-extrabold px-5 py-2.5 rounded-lg text-xs uppercase tracking-widest transition-colors flex items-center gap-2 shrink-0 disabled:opacity-50 shadow-md shadow-red-600/20"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Scraping...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-yellow-300" />
                    <span>Scrape Stream</span>
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="p-3 bg-red-950/40 border border-red-800/60 rounded text-xs text-red-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </form>

          {/* Newly Scraped Result Preview */}
          {scrapedResult && (
            <div className="bg-zinc-900 border border-red-500/40 rounded-xl p-4 space-y-3 animate-in fade-in">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                <span className="text-[10px] font-mono text-red-400 font-bold uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-400" /> Freshly Scraped Broadcast Output
                </span>
                <span className="text-[10px] font-mono text-zinc-500">{scrapedResult.scrapedAt}</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <div className="w-full sm:w-48 h-28 bg-zinc-950 rounded-lg overflow-hidden shrink-0 relative border border-zinc-800">
                  <img src={scrapedResult.thumbnail} alt={scrapedResult.title} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-black/80 px-2 py-0.5 rounded text-[9px] font-mono text-emerald-400 font-bold">
                    {scrapedResult.temporalDegree}
                  </div>
                </div>

                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-red-600/20 text-red-400 border border-red-500/30 text-[9px] font-mono font-bold uppercase rounded">
                      {scrapedResult.tag}
                    </span>
                    <span className="text-[9px] font-mono text-zinc-400 uppercase">
                      Category: {scrapedResult.category}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white uppercase">{scrapedResult.title}</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed">{scrapedResult.description}</p>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-zinc-800">
                <button
                  onClick={() => handleImport(scrapedResult)}
                  disabled={importedIds[scrapedResult.id]}
                  className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-colors ${
                    importedIds[scrapedResult.id]
                      ? 'bg-zinc-800 text-emerald-400 border border-emerald-500/40 cursor-default'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-md shadow-emerald-500/20'
                  }`}
                >
                  {importedIds[scrapedResult.id] ? (
                    <>
                      <Check className="w-4 h-4" /> Imported to Live Schedule
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" /> Import to Live Schedule
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Pre-Scraped / Channel Discovery Feed List */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-emerald-400" /> Discovered Port Waikato YouTube Broadcast Feeds
            </h4>

            <div className="space-y-2.5">
              {discoveredFeeds.map((feed) => {
                const isImported = importedIds[feed.id];
                return (
                  <div
                    key={feed.id}
                    className="p-3 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-12 bg-zinc-950 rounded overflow-hidden shrink-0 border border-zinc-800 relative">
                        <img src={feed.thumbnail} alt={feed.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-zinc-100 uppercase truncate">
                            {feed.title}
                          </span>
                          <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-1.5 py-0.2 rounded shrink-0">
                            {feed.temporalDegree}
                          </span>
                        </div>
                        <p className="text-[10px] text-zinc-400 truncate mt-0.5">{feed.description}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleImport(feed)}
                      disabled={isImported}
                      className={`px-3 py-1.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider shrink-0 transition-colors ${
                        isImported
                          ? 'bg-zinc-800 text-emerald-400 border border-emerald-500/30'
                          : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700'
                      }`}
                    >
                      {isImported ? 'Imported' : '+ Add to Feed'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
