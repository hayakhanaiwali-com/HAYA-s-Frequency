import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, Signal, Globe, Zap, Mic2, Activity, Volume2, ShieldCheck, Database } from 'lucide-react';
import { RadioStation, SignalAnalysis } from '../types';

interface UIProps {
  selectedStation: RadioStation | null;
  analysis: SignalAnalysis | null;
  loading: boolean;
  onConnect: () => void;
  unityMessage: string;
}

const HolographicCard = ({ children, className = "" }: { children?: React.ReactNode, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    className={`bg-black/40 backdrop-blur-md border border-cyan-500/30 p-4 rounded-lg shadow-[0_0_15px_rgba(0,255,255,0.1)] relative overflow-hidden ${className}`}
  >
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-cyan-500/50"></div>
    {children}
  </motion.div>
);

const AudioVisualizer = () => {
    return (
        <div className="flex items-end justify-center h-12 gap-1 mb-2">
            {[...Array(10)].map((_, i) => (
                <motion.div
                    key={i}
                    className="w-1 bg-cyan-400/80"
                    animate={{ height: [10, Math.random() * 40 + 10, 10] }}
                    transition={{ repeat: Infinity, duration: 0.5 + Math.random() * 0.5, ease: "easeInOut" }}
                />
            ))}
        </div>
    )
}

export const HolographicUI: React.FC<UIProps> = ({ selectedStation, analysis, loading, onConnect, unityMessage }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6">
      
      {/* Top Bar */}
      <header className="flex justify-between items-start pointer-events-auto">
        <div className="flex flex-col">
           <h1 className="text-4xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 uppercase" style={{ textShadow: '0 0 20px rgba(0,255,255,0.5)' }}>
             Orbital Frequency
           </h1>
           <div className="flex items-center gap-2 text-cyan-500/70 text-sm mt-1">
             <Globe size={14} />
             <span>GEO-SYNC ACTIVE</span>
             <span className="mx-2">|</span>
             <span>{currentTime.toLocaleTimeString()} UTC</span>
           </div>
        </div>
        
        <HolographicCard className="w-64">
           <div className="flex items-center gap-2 text-cyan-400 mb-2 border-b border-cyan-500/20 pb-2">
              <Activity size={16} />
              <span className="text-xs font-bold tracking-widest uppercase">System Status</span>
           </div>
           <div className="space-y-2 text-xs text-gray-300">
              <div className="flex justify-between">
                 <span>Uplink</span>
                 <span className="text-green-400">Stable</span>
              </div>
              <div className="flex justify-between">
                 <span>Bandwidth</span>
                 <span className="text-cyan-300">450 TB/s</span>
              </div>
              <div className="flex justify-between">
                 <span>Unity Field</span>
                 <span className="text-purple-400 animate-pulse">Generating...</span>
              </div>
           </div>
        </HolographicCard>
      </header>

      {/* Center - Unity Message */}
      {unityMessage && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 w-full max-w-xl text-center pointer-events-none">
              <AnimatePresence mode="wait">
                  <motion.div 
                    key={unityMessage}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="bg-gradient-to-b from-blue-900/10 to-transparent p-4 rounded-xl"
                  >
                      <p className="text-cyan-200/80 text-sm tracking-[0.2em] uppercase mb-2">Incoming Global Broadcast</p>
                      <p className="text-lg md:text-xl font-light italic text-white text-shadow-glow">
                        "{unityMessage}"
                      </p>
                  </motion.div>
              </AnimatePresence>
          </div>
      )}

      {/* Main Content Area (Bottom) */}
      <main className="flex justify-between items-end gap-6 pointer-events-auto">
        
        {/* Left: Station Details */}
        <AnimatePresence>
          {selectedStation && (
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              className="w-80"
            >
               <HolographicCard>
                  <div className="flex justify-between items-center mb-4">
                     <div className="flex items-center gap-2 text-cyan-400">
                        <Radio size={20} />
                        <h2 className="text-xl font-bold">{selectedStation.frequency}</h2>
                     </div>
                     <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded border border-red-500/40 animate-pulse">LIVE</span>
                  </div>
                  
                  <div className="space-y-4">
                     <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">Origin Point</p>
                        <p className="text-2xl text-white font-medium">{selectedStation.country}</p>
                        <p className="text-sm text-cyan-300/80">{selectedStation.name}</p>
                     </div>
                     
                     <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider">Detected Genre</p>
                        <p className="text-sm text-white border-l-2 border-cyan-500 pl-2 mt-1">{selectedStation.genre}</p>
                     </div>

                     <button 
                        onClick={onConnect}
                        disabled={loading}
                        className="w-full group relative overflow-hidden bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/50 text-cyan-400 py-3 px-4 rounded transition-all flex items-center justify-center gap-2"
                     >
                        {loading ? <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : <Mic2 size={16} />}
                        <span className="uppercase text-sm tracking-widest font-bold">
                            {loading ? "Decrypting Signal..." : "Analyze Broadcast"}
                        </span>
                        <div className="absolute inset-0 bg-cyan-400/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                     </button>
                  </div>
               </HolographicCard>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Right: Signal Analysis */}
        <AnimatePresence>
          {analysis && selectedStation && (
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 50, opacity: 0 }}
              className="w-96"
            >
               <HolographicCard>
                  <div className="flex items-center justify-between mb-4 border-b border-cyan-500/20 pb-2">
                     <div className="flex items-center gap-2 text-cyan-400">
                        <Database size={18} />
                        <span className="text-sm font-bold uppercase tracking-wider">AI Decrypted Log</span>
                     </div>
                     <span className="text-xs font-mono text-cyan-600">{analysis.timestamp.split('T')[1].split('.')[0]}</span>
                  </div>

                  <div className="mb-4">
                      <AudioVisualizer />
                  </div>

                  <div className="space-y-3">
                     <div className="bg-black/40 p-3 rounded border border-cyan-900/50">
                        <p className="text-gray-300 text-sm italic leading-relaxed">
                           "{analysis.content}"
                        </p>
                     </div>
                     
                     <div className="grid grid-cols-2 gap-2">
                        <div className="bg-cyan-900/10 p-2 rounded border border-cyan-500/20">
                           <p className="text-[10px] text-gray-500 uppercase">Atmosphere</p>
                           <p className="text-cyan-300 font-medium">{analysis.mood}</p>
                        </div>
                        <div className="bg-cyan-900/10 p-2 rounded border border-cyan-500/20">
                           <p className="text-[10px] text-gray-500 uppercase">Unity Score</p>
                           <div className="flex items-center gap-2">
                              <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                 <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${analysis.unityScore}%` }}
                                    className={`h-full ${analysis.unityScore > 70 ? 'bg-green-500' : 'bg-yellow-500'}`}
                                 />
                              </div>
                              <span className="text-xs text-white">{analysis.unityScore}</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </HolographicCard>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      {/* Decorative corners */}
      <div className="absolute top-0 right-0 p-8 pointer-events-none opacity-50">
          <svg width="100" height="100" viewBox="0 0 100 100">
              <path d="M100 0 V20 M100 0 H80" stroke="#0ff" strokeWidth="2" fill="none" />
          </svg>
      </div>
      <div className="absolute bottom-0 left-0 p-8 pointer-events-none opacity-50">
          <svg width="100" height="100" viewBox="0 0 100 100">
              <path d="M0 100 V80 M0 100 H20" stroke="#0ff" strokeWidth="2" fill="none" />
          </svg>
      </div>
    </div>
  );
};