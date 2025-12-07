import React, { useState, useEffect, useCallback } from 'react';
import { SpaceScene } from './components/SpaceScene';
import { HolographicUI } from './components/HolographicUI';
import { RadioStation, SignalAnalysis } from './types';
import { analyzeFrequency, generateUnityMessage } from './services/geminiService';
import { STATION_LOCATIONS } from './constants';

const App = () => {
  const [selectedStation, setSelectedStation] = useState<RadioStation | null>(null);
  const [analysis, setAnalysis] = useState<SignalAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [unityMessage, setUnityMessage] = useState<string>("");
  const [audioContext, setAudioContext] = useState<AudioContext | null>(null);
  const [oscillator, setOscillator] = useState<OscillatorNode | null>(null);
  const [gainNode, setGainNode] = useState<GainNode | null>(null);

  // Initialize Audio Context on user interaction
  const initAudio = useCallback(() => {
      if (!audioContext) {
          const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
          const gain = ctx.createGain();
          gain.connect(ctx.destination);
          gain.gain.value = 0; // Start muted
          setAudioContext(ctx);
          setGainNode(gain);
      }
  }, [audioContext]);

  // Play static sound effect
  const playStatic = useCallback((intensity: number) => {
     if (audioContext && gainNode) {
        // Simple noise simulation
        const bufferSize = audioContext.sampleRate * 2; // 2 seconds
        const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = audioContext.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;
        const noiseGain = audioContext.createGain();
        noiseGain.gain.value = intensity * 0.1;
        
        noise.connect(noiseGain);
        noiseGain.connect(gainNode); // Connect to main gain
        noise.start();
        
        return { stop: () => {
            noise.stop();
            noise.disconnect();
        }};
     }
     return null;
  }, [audioContext, gainNode]);

  // Handle station selection
  const handleStationSelect = (station: RadioStation) => {
    initAudio();
    setSelectedStation(station);
    setAnalysis(null);
    
    // Play a brief static burst
    if (audioContext && gainNode) {
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        const staticSound = playStatic(1);
        setTimeout(() => {
            if (gainNode) gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);
            staticSound?.stop();
        }, 300);
    }
  };

  // Analyze frequency with Gemini
  const handleConnect = async () => {
    if (!selectedStation) return;
    
    setLoading(true);
    
    // Sound effect for connecting
    if (audioContext && gainNode) {
         gainNode.gain.cancelScheduledValues(audioContext.currentTime);
         gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
         const staticSound = playStatic(0.5);
         
         // Simulate decoding time with sound
         setTimeout(() => {
             staticSound?.stop();
             gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 1);
         }, 2000);
    }

    const result = await analyzeFrequency(selectedStation.country, selectedStation.genre);
    setAnalysis(result);
    setLoading(false);
  };

  // Periodic Unity Message
  useEffect(() => {
      const interval = setInterval(async () => {
          // Pick 3 random countries
          const randomStations = STATION_LOCATIONS
              .sort(() => 0.5 - Math.random())
              .slice(0, 3)
              .map(s => s.country);
          
          const msg = await generateUnityMessage(randomStations);
          setUnityMessage(msg);
      }, 30000); // Every 30 seconds

      // Initial call
      generateUnityMessage(STATION_LOCATIONS.slice(0,3).map(s=>s.country)).then(setUnityMessage);

      return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-screen bg-black overflow-hidden relative" onClick={initAudio}>
      <SpaceScene 
        selectedStation={selectedStation} 
        onSelectStation={handleStationSelect} 
      />
      <HolographicUI 
        selectedStation={selectedStation} 
        analysis={analysis} 
        loading={loading}
        onConnect={handleConnect}
        unityMessage={unityMessage}
      />
    </div>
  );
};

export default App;
