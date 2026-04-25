/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="h-screen flex flex-col relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-theme-fuchsia/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-theme-cyan/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <header className="h-16 flex items-center justify-between px-8 border-b border-white/10 backdrop-blur-lg bg-black/20 z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-theme-fuchsia to-theme-cyan rounded-lg shadow-neon-fuchsia flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-sm"></div>
          </div>
          <h1 className="text-xl font-display font-black tracking-tighter italic text-gradient">
            SYNTH_SNAKE v2.0
          </h1>
        </div>
        <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
          <span className="text-theme-fuchsia">Arcade Mode</span>
          <span className="hover:text-theme-cyan transition-colors cursor-pointer">Visualizer</span>
          <span className="hover:text-theme-cyan transition-colors cursor-pointer">Settings</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex gap-6 p-6 overflow-hidden z-10">
        {/* Left Sidebar */}
        <aside className="w-72 hidden xl:flex flex-col gap-4">
          <div className="glass-panel p-4 flex flex-1 flex-col overflow-hidden">
            <h2 className="text-[10px] font-black text-theme-cyan uppercase tracking-[0.2em] mb-4">Neural Station</h2>
            <div className="space-y-2 overflow-y-auto pr-2 custom-scrollbar">
              {[
                { id: '01', title: 'Neon Pulse', artist: 'AI Synth', active: true },
                { id: '02', title: 'Midnight Circuit', artist: 'Lo-Fi Glitch', active: false },
                { id: '03', title: 'Bit-Crush', artist: 'Chiptune', active: false },
              ].map(track => (
                <div 
                  key={track.id}
                  className={`p-3 rounded-xl transition-all cursor-pointer border ${track.active ? 'bg-theme-fuchsia/10 border-theme-fuchsia/40' : 'bg-white/5 border-transparent hover:bg-white/10'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded flex items-center justify-center font-mono text-[10px] ${track.active ? 'bg-theme-fuchsia text-black' : 'bg-white/5 text-gray-500'}`}>
                      {track.id}
                    </div>
                    <div>
                      <p className={`text-xs font-bold ${track.active ? 'text-white' : 'text-gray-400'}`}>{track.title}</p>
                      <p className="text-[9px] text-gray-500 uppercase font-mono">{track.artist}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel p-6 flex flex-col items-center justify-center gap-1 shadow-[inset_0_0_20px_rgba(255,255,255,0.02)]">
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Global Record</p>
            <p className="text-4xl font-mono font-black text-white drop-shadow-neon-cyan">182,490</p>
          </div>
        </aside>

        {/* Center Canvas */}
        <section className="flex-1 flex flex-col min-w-0">
          <SnakeGame />
        </section>

        {/* Right Sidebar */}
        <aside className="w-64 hidden lg:flex flex-col gap-4">
          <div className="glass-panel p-5 flex flex-col h-full">
            <h2 className="text-[10px] font-black text-theme-fuchsia uppercase tracking-[0.2em] mb-6">Frequency</h2>
            <div className="flex items-end justify-between flex-1 px-1 gap-1 min-h-[160px]">
              {[0.3, 0.6, 0.8, 0.45, 0.2, 0.55, 0.4, 0.9, 0.3, 0.5].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{ height: `${h * 100}%` }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse', delay: i * 0.1 }}
                  className={`w-full rounded-t-sm ${i % 2 === 0 ? 'bg-theme-cyan' : 'bg-theme-fuchsia'}`}
                />
              ))}
            </div>
            <div className="mt-8 space-y-4">
               <div>
                 <div className="flex justify-between text-[10px] uppercase font-bold mb-1.5">
                   <span className="text-gray-500">Neural Sync</span>
                   <span className="text-theme-cyan">88%</span>
                 </div>
                 <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                   <motion.div initial={{ width: 0 }} animate={{ width: '88%' }} className="h-full bg-theme-cyan shadow-neon-cyan" />
                 </div>
               </div>
               <div>
                 <div className="flex justify-between text-[10px] uppercase font-bold mb-1.5">
                   <span className="text-gray-500">Glitch Buffer</span>
                   <span className="text-theme-fuchsia">12%</span>
                 </div>
                 <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                   <motion.div initial={{ width: 0 }} animate={{ width: '12%' }} className="h-full bg-theme-fuchsia shadow-neon-fuchsia" />
                 </div>
               </div>
            </div>
          </div>
        </aside>
      </main>

      {/* Footer Player */}
      <MusicPlayer />
    </div>
  );
}
