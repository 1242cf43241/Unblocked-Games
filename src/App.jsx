/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, X, Maximize2, Search, Play } from 'lucide-react';
import gamesData from './games.json';

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGames = gamesData.filter(game =>
    game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    game.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-[#00ff00] selection:text-black">
      {/* Header */}
      <header className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#00ff00] rounded-lg flex items-center justify-center text-black">
              <Gamepad2 size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tighter uppercase italic">
              Unblocked<span className="text-[#00ff00]">Hub</span>
            </h1>
          </div>

          <div className="relative hidden md:block w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-[#00ff00] transition-colors text-sm"
            />
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-white/40 uppercase tracking-widest">
            <span className="hidden sm:inline">Status: Online</span>
            <span className="w-2 h-2 bg-[#00ff00] rounded-full animate-pulse"></span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a1a1a] to-black border border-white/10 p-8 md:p-12">
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-black uppercase italic leading-none mb-4">
                Play Anywhere. <br />
                <span className="text-[#00ff00]">No Limits.</span>
              </h2>
              <p className="text-white/60 text-lg mb-8 max-w-md">
                Access the best unblocked web games directly in your browser. Fast, free, and always accessible.
              </p>
              <button 
                onClick={() => document.getElementById('games-grid')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-[#00ff00] text-black font-bold py-3 px-8 rounded-full hover:scale-105 transition-transform flex items-center gap-2"
              >
                <Play size={20} fill="currentColor" />
                START PLAYING
              </button>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#00ff00_0%,_transparent_70%)] blur-3xl"></div>
            </div>
          </div>
        </section>

        {/* Search for mobile */}
        <div className="md:hidden mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-[#00ff00] transition-colors"
            />
          </div>
        </div>

        {/* Games Grid */}
        <section id="games-grid">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-mono uppercase tracking-[0.3em] text-white/40">Trending Games</h3>
            <span className="text-xs text-white/20">{filteredGames.length} Results</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGames.map((game) => (
              <motion.div
                key={game.id}
                layoutId={game.id}
                onClick={() => setSelectedGame(game)}
                className="group cursor-pointer bg-[#111] border border-white/5 rounded-2xl overflow-hidden hover:border-[#00ff00]/50 transition-colors"
                whileHover={{ y: -5 }}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={game.thumbnail}
                    alt={game.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="bg-[#00ff00] text-black text-[10px] font-bold px-2 py-1 rounded uppercase">Play Now</span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-lg mb-1 group-hover:text-[#00ff00] transition-colors">{game.title}</h4>
                  <p className="text-white/40 text-sm line-clamp-2">{game.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredGames.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-white/40 italic">No games found matching your search.</p>
            </div>
          )}
        </section>
      </main>

      {/* Game Modal */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl"
          >
            <motion.div
              layoutId={selectedGame.id}
              className="bg-[#0a0a0a] w-full max-w-6xl h-full max-h-[90vh] rounded-3xl border border-white/10 overflow-hidden flex flex-col relative"
            >
              {/* Modal Header */}
              <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/40">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#00ff00] flex items-center justify-center text-black">
                    <Gamepad2 size={18} />
                  </div>
                  <h2 className="font-bold text-lg">{selectedGame.title}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => window.open(selectedGame.url, '_blank')}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white"
                    title="Open in new tab"
                  >
                    <Maximize2 size={20} />
                  </button>
                  <button 
                    onClick={() => setSelectedGame(null)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Game Iframe */}
              <div className="flex-1 bg-black relative">
                <iframe
                  src={selectedGame.url}
                  className="w-full h-full border-none"
                  title={selectedGame.title}
                  allow="autoplay; fullscreen; keyboard"
                />
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-black/40 border-t border-white/10 flex items-center justify-between">
                <p className="text-white/40 text-sm italic">{selectedGame.description}</p>
                <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-white/20">
                  <span>Secure Connection</span>
                  <span>1080p</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center text-white/60">
              <Gamepad2 size={16} />
            </div>
            <span className="font-bold tracking-tighter uppercase italic text-white/60">
              Unblocked<span className="text-white/40">Hub</span>
            </span>
          </div>
          
          <div className="flex gap-8 text-xs font-mono uppercase tracking-widest text-white/40">
            <a href="#" className="hover:text-[#00ff00] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#00ff00] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#00ff00] transition-colors">Contact</a>
          </div>

          <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest">
            &copy; 2026 UNBLOCKED HUB. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
}
