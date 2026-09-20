import React from 'react';
import { BookOpen, Fish, Compass, ArrowUpRight } from 'lucide-react';

interface CategoryCardsProps {
  onSelectCategory: (categoryTitle: string) => void;
}

export const CategoryCards: React.FC<CategoryCardsProps> = ({ onSelectCategory }) => {
  return (
    <>
      {/* Category Card 1 */}
      <div
        onClick={() => onSelectCategory('Whitebaiting Rivermouth')}
        className="col-span-12 md:col-span-6 lg:col-span-4 row-span-2 bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-3 group hover:border-emerald-500/50 cursor-pointer transition-all duration-300"
      >
        <div className="h-24 sm:h-28 w-full bg-zinc-800 rounded-lg overflow-hidden relative">
          <div
            className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
          <div className="absolute top-2.5 left-2.5 bg-black/70 backdrop-blur px-2 py-0.5 rounded border border-zinc-700 text-[9px] font-mono text-emerald-400 font-bold flex items-center gap-1">
            <Fish className="w-3 h-3 text-emerald-400" /> TACTICAL GUIDE
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-bold uppercase tracking-tight text-zinc-100 group-hover:text-emerald-300 transition-colors flex items-center gap-1">
              Whitebaiting Rivermouth <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-400 border border-zinc-700">
              AUG-NOV
            </span>
          </div>
          <p className="text-[10px] text-zinc-400 leading-relaxed line-clamp-2">
            Seasonal coverage, scoop-netting tactics, sandbar currents, and the perfect river pattie cook-off.
          </p>
        </div>
      </div>

      {/* Category Card 2 */}
      <div
        onClick={() => onSelectCategory('Local Farmers & Stories')}
        className="col-span-12 md:col-span-6 lg:col-span-4 row-span-2 bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-3 group hover:border-emerald-500/50 cursor-pointer transition-all duration-300"
      >
        <div className="h-24 sm:h-28 w-full bg-zinc-800 rounded-lg overflow-hidden relative">
          <div
            className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=400')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
          <div className="absolute top-2.5 left-2.5 bg-black/70 backdrop-blur px-2 py-0.5 rounded border border-zinc-700 text-[9px] font-mono text-orange-400 font-bold flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-orange-400" /> ARCHIVAL VAULT
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-bold uppercase tracking-tight text-zinc-100 group-hover:text-emerald-300 transition-colors flex items-center gap-1">
              Local Farmers & Stories <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 bg-zinc-800 rounded text-zinc-400 border border-zinc-700">
              ORAL HISTORY
            </span>
          </div>
          <p className="text-[10px] text-zinc-400 leading-relaxed line-clamp-2">
            The Sanders family history, Golden Shears wool shearing archives, and Mr Spargo's 1928 native tree gift.
          </p>
        </div>
      </div>
    </>
  );
};
