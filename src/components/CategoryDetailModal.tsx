import React from 'react';
import { X, BookOpen, Fish, MapPin, Compass } from 'lucide-react';

interface CategoryDetailModalProps {
  categoryTitle: string | null;
  onClose: () => void;
}

export const CategoryDetailModal: React.FC<CategoryDetailModalProps> = ({
  categoryTitle,
  onClose,
}) => {
  if (!categoryTitle) return null;

  const isWhitebaiting = categoryTitle.includes('Whitebaiting');

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-zinc-950 border border-zinc-800 rounded-xl w-full max-w-xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-200 flex items-center gap-2">
            {isWhitebaiting ? (
              <Fish className="w-4 h-4 text-emerald-400" />
            ) : (
              <BookOpen className="w-4 h-4 text-orange-400" />
            )}
            {categoryTitle} — Archive Manifest
          </h3>
          <button onClick={onClose} className="text-zinc-500 hover:text-zinc-200 text-sm">✕</button>
        </div>

        <div className="p-6 space-y-4 text-xs">
          <div className="h-40 rounded-lg overflow-hidden relative border border-zinc-800">
            <img
              src={
                isWhitebaiting
                  ? 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800'
                  : 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=800'
              }
              alt={categoryTitle}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-90" />
            <div className="absolute bottom-3 left-3 text-white">
              <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-2 py-0.5 rounded font-bold uppercase">
                {isWhitebaiting ? 'AUG-NOV REGISTRATION ACTIVE' : 'ORAL HISTORY VAULT'}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-bold uppercase text-white">
              {isWhitebaiting ? 'Waikato Rivermouth Scoop-Netting Tactics' : 'Port Waikato Community & Pioneers'}
            </h4>
            <p className="text-zinc-400 leading-relaxed">
              {isWhitebaiting
                ? 'During spring high tides, whitebait run in dense shoals along the Maunsell river mouth banks. The optimal window occurs 2 hours prior to high slack tide near the southern sandspit.'
                : 'The rich oral histories of the Sanders family, local shearing champions, and early 1928 summer camp dormitories preserved by the Port Waikato Community Trust.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 text-[10px] font-mono text-zinc-400 border-t border-zinc-800">
            <div className="bg-zinc-900 p-2.5 rounded border border-zinc-800">
              <span className="text-zinc-500 block">REGION:</span>
              <span className="text-zinc-200 font-bold">PORT WAIKATO SPIT</span>
            </div>
            <div className="bg-zinc-900 p-2.5 rounded border border-zinc-800">
              <span className="text-zinc-500 block">RECORDED BY:</span>
              <span className="text-zinc-200 font-bold">FLUID MOTION TV DISPATCH</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-bold py-2 rounded uppercase tracking-widest text-[10px] transition-colors"
          >
            Close Spec
          </button>
        </div>
      </div>
    </div>
  );
};
