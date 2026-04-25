import { useState, useMemo } from 'react';
import { Search, Gamepad2, X, Play, Info, Layers, TrendingUp, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import gamesData from './data/games.json';

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredGames = useMemo(() => {
    return gamesData.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || game.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const categories = ['All', 'Action', 'Puzzle', 'Platformer', 'Classic', 'Driving'];

  return (
    <div className="h-screen bg-[#050508] text-slate-200 font-sans flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b border-white/10 bg-black/40 backdrop-blur-md flex items-center justify-between px-8 shrink-0 z-40">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => {
            setSelectedGame(null);
            setActiveCategory('All');
            setSearchQuery('');
          }}
        >
          <div className="w-8 h-8 bg-cyan-500 rounded flex items-center justify-center cyan-glow group-hover:scale-110 transition-transform">
            <div className="w-4 h-4 border-2 border-white"></div>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white uppercase italic">
            Nexus<span className="text-cyan-400">Games</span>
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-cyan-400 transition-colors" />
            <input
              type="text"
              placeholder="Search database..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-full px-10 py-1.5 w-64 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all font-mono"
            />
          </div>
          <nav className="hidden lg:flex gap-4 text-[10px] font-semibold uppercase tracking-widest">
            {categories.slice(0, 4).map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`hover:text-white transition-colors ${activeCategory === cat ? 'text-cyan-400' : 'text-slate-500'}`}
              >
                {cat}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Technical Sidebar */}
        <aside className="hidden xl:flex w-72 border-r border-white/10 bg-black/20 p-6 flex-col gap-6 shrink-0">
          <section>
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-4 font-bold italic">Local Database Status</h3>
            <div className="bg-zinc-900/80 rounded-lg p-4 border border-white/5 font-mono text-[11px] leading-relaxed">
              <p className="text-emerald-400 mb-1">// games_db.json</p>
              <p className="text-purple-400">{"{"}</p>
              <p className="pl-3">"count": <span className="text-amber-300">{gamesData.length}</span>,</p>
              <p className="pl-3 text-blue-400">"active": <span className="text-amber-300">true</span>,</p>
              <p className="pl-3 text-blue-400">"games": [</p>
              <p className="pl-6 text-zinc-500">{"{ id: \"g_01\", ... },"}</p>
              <p className="pl-6 text-zinc-500">{"{ id: \"g_02\", ... },"}</p>
              <p className="pl-3 text-blue-400">]</p>
              <p className="text-purple-400">{"}"}</p>
            </div>
          </section>

          <section className="mt-auto">
            <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                <p className="text-xs text-cyan-300 font-medium uppercase tracking-wider">Proxy Status</p>
              </div>
              <p className="text-[10px] text-slate-400 leading-tight">Tunnel active via internal node. All iframes sanitized for network restrictions.</p>
            </div>
          </section>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-8 scrollbar-hide relative">
          <AnimatePresence mode="wait">
            {!selectedGame ? (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max"
              >
                {filteredGames.map((game) => (
                  <motion.div
                    key={game.id}
                    onClick={() => setSelectedGame(game)}
                    className="immersive-card rounded-2xl p-1 group cursor-pointer"
                  >
                    <div className="aspect-video bg-zinc-800 rounded-xl mb-3 overflow-hidden relative">
                      <img 
                        src={game.thumbnail} 
                        alt={game.title}
                        className="w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                      <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white">
                        <span className="text-[10px] bg-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded border border-cyan-500/30 uppercase tracking-widest font-bold">
                          {game.category}
                        </span>
                        <Play className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity fill-current" />
                      </div>
                    </div>
                    <div className="px-3 pb-3">
                      <h4 className="text-sm font-bold text-white uppercase italic tracking-tight">{game.title}</h4>
                      <p className="text-[11px] text-slate-500 line-clamp-1 italic">{game.description}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="player"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col gap-6"
              >
                <div className="flex-1 bg-black rounded-3xl border-2 border-cyan-500/40 overflow-hidden active-glow relative group">
                  <div className="absolute top-4 right-4 flex gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => setSelectedGame(null)}
                      className="p-2 bg-black/60 rounded-full border border-white/10 hover:bg-white/20 text-white"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <iframe
                    src={selectedGame.iframeUrl}
                    className="w-full h-full border-none"
                    title={selectedGame.title}
                    allowFullScreen
                  ></iframe>
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/40 to-transparent p-8 pointer-events-none group-hover:opacity-100 opacity-0 transition-opacity">
                    <h2 className="text-3xl font-black text-white italic uppercase">{selectedGame.title}</h2>
                    <p className="text-slate-400 text-sm italic">Active game instance running via sanitized secure frame</p>
                  </div>
                </div>

                <div className="flex items-center justify-between px-2">
                   <div className="flex items-center gap-4">
                      <div className="text-[10px] text-slate-500 font-mono flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                        SOURCE ID: {selectedGame.id.toUpperCase()}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">
                         CLASS: {selectedGame.category.toUpperCase()}
                      </div>
                   </div>
                   <button 
                    onClick={() => setSelectedGame(null)}
                    className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest border-b border-cyan-400/30 hover:border-cyan-400 transition-all"
                   >
                     Disconnect Session
                   </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Footer Bar */}
      <footer className="h-10 bg-black/60 border-t border-white/5 px-8 flex items-center justify-between text-[10px] text-slate-500 shrink-0 z-40">
        <div className="flex gap-6 uppercase tracking-widest font-bold">
          <div className="flex items-center gap-2">
            <span>Active Nodes:</span>
            <span className="text-white">04</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-emerald-500">Secure connection established</span>
          </div>
        </div>
        <div className="font-mono opacity-50 uppercase tracking-widest">
          v4.0.2 // build_{Date.now().toString().slice(-4)}
        </div>
      </footer>
    </div>
  );
}
