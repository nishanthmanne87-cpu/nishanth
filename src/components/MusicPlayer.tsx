import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, ListMusic } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  { id: 1, title: 'Neon Pulse', artist: 'AI Synthesis Lab', color: 'from-theme-fuchsia to-theme-cyan' },
  { id: 2, title: 'Midnight Circuit', artist: 'Neural Core', color: 'from-theme-cyan to-blue-600' },
  { id: 3, title: 'Bit-Crush', artist: 'Data Stream', color: 'from-theme-fuchsia to-purple-600' },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const currentTrack = TRACKS[currentTrackIndex];

  return (
    <footer className="h-24 bg-black/40 border-t border-white/10 backdrop-blur-2xl px-8 lg:px-12 flex items-center justify-between z-30 relative">
      {/* Track Info (Left) */}
      <div className="flex items-center gap-4 w-1/3 min-w-0">
        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${currentTrack.color} shadow-lg shrink-0`}></div>
        <div className="min-w-0">
          <p className="font-bold text-sm truncate text-white">{currentTrack.title}</p>
          <p className="text-[10px] text-gray-500 truncate uppercase tracking-widest">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Controls (Center) */}
      <div className="flex flex-col items-center gap-2 flex-1 max-w-lg">
        <div className="flex items-center gap-8">
          <button 
            onClick={() => setCurrentTrackIndex(prev => (prev - 1 + TRACKS.length) % TRACKS.length)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <SkipBack size={20} fill="currentColor" />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)] active:scale-95"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>

          <button 
            onClick={() => setCurrentTrackIndex(prev => (prev + 1) % TRACKS.length)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <SkipForward size={20} fill="currentColor" />
          </button>
        </div>

        <div className="w-full flex items-center gap-3">
          <span className="text-[9px] text-gray-500 font-mono w-10 text-right">01:42</span>
          <div className="flex-1 h-1 bg-white/10 rounded-full relative overflow-hidden group cursor-pointer">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-theme-fuchsia to-theme-cyan"
              animate={{ width: isPlaying ? '100%' : '35%' }}
              transition={{ duration: isPlaying ? 240 : 0.5, ease: 'linear' }}
            />
          </div>
          <span className="text-[9px] text-gray-500 font-mono w-10">04:05</span>
        </div>
      </div>

      {/* Extras (Right) */}
      <div className="flex items-center justify-end gap-6 w-1/3 text-gray-400">
        <div className="hidden sm:flex items-center gap-3">
           <Volume2 size={16} />
           <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
             <div className="w-2/3 h-full bg-white/40"></div>
           </div>
        </div>
        <button className="p-2 hover:bg-white/5 rounded-full text-gray-500 hover:text-white transition-colors">
          <ListMusic size={20} />
        </button>
      </div>
    </footer>
  );
};
