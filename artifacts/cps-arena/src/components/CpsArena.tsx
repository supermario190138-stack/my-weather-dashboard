import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, RotateCcw, MousePointer2 } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useParticles } from '@/hooks/useParticles';
import { useSoundEngine } from '@/hooks/useSoundEngine';
import { PerformanceStats } from '@/hooks/useCpsTest';

interface CpsArenaProps {
  testState: 'idle' | 'running' | 'finished';
  timeRemaining: number;
  clicks: number;
  currentCps: number;
  personalBest: number;
  duration: number;
  setDuration: (d: number) => void;
  registerClick: (type: string) => void;
  resetTest: () => void;
}

export default function CpsArena({
  testState,
  timeRemaining,
  clicks,
  currentCps,
  personalBest,
  duration,
  setDuration,
  registerClick,
  resetTest
}: CpsArenaProps) {
  const { colorway, clickTargetSize, clickType, particlesEnabled, soundEnabled } = useTheme();
  
  const { canvasRef, emit } = useParticles(particlesEnabled, colorway, clickType);
  const { playClickSound } = useSoundEngine(soundEnabled);
  
  const handleArenaClick = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault(); // Prevent double firing on touch
    
    // Determine click position
    let clientX = 0;
    let clientY = 0;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    registerClick(clickType);
    playClickSound();
    emit(clientX, clientY);
  };

  const getRankBadge = (cps: number) => {
    if (cps === 0) return { label: 'เตรียมพร้อม', color: 'text-gray-400' };
    if (cps <= 3) return { label: 'มือใหม่', color: 'text-green-400' };
    if (cps <= 6) return { label: 'ปานกลาง', color: 'text-blue-400' };
    if (cps <= 9) return { label: 'ดีมาก', color: 'text-purple-400' };
    if (cps <= 12) return { label: 'เก่งมาก', color: 'text-pink-400' };
    if (cps <= 15) return { label: 'ระดับโปร', color: 'text-orange-400' };
    if (cps <= 20) return { label: 'สุดยอด', color: 'text-red-400' };
    return { label: 'ตำนาน', color: 'text-yellow-400' };
  };

  const currentRank = getRankBadge(currentCps);

  const getTargetSizeClass = () => {
    switch (clickTargetSize) {
      case 'small': return 'w-40 h-40';
      case 'large': return 'w-64 h-64';
      case 'medium':
      default: return 'w-56 h-56';
    }
  };

  return (
    <div className="flex flex-col h-full bg-card border border-card-border rounded-xl overflow-hidden relative">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-card-border bg-black/20">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-primary" />
          <h2 className="font-bold text-lg text-foreground">CPS CLICK PLAYGROUND</h2>
        </div>
        <div className="flex bg-black/40 rounded-lg p-1 border border-card-border">
          {[1, 5, 10, 30].map(d => (
            <button
              key={d}
              data-testid={`duration-${d}s`}
              onClick={() => { if (testState !== 'running') setDuration(d); }}
              disabled={testState === 'running'}
              className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                duration === d 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              } ${testState === 'running' ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {d}s
            </button>
          ))}
        </div>
      </div>

      {/* Scoreboard */}
      <div className="grid grid-cols-4 gap-3 p-4 bg-black/10">
        <div className="bg-muted border border-muted-border rounded-lg p-3 flex flex-col items-center justify-center">
          <span className="text-xs text-muted-foreground mb-1">เวลาที่เหลือ</span>
          <span className="code-font text-xl text-accent font-bold">
            {timeRemaining.toFixed(1)}s
          </span>
        </div>
        <div className="bg-muted border border-muted-border rounded-lg p-3 flex flex-col items-center justify-center">
          <span className="text-xs text-muted-foreground mb-1">คลิกรวม</span>
          <motion.span 
            key={clicks}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="code-font text-xl text-foreground font-bold"
          >
            {clicks}
          </motion.span>
        </div>
        <div className="bg-muted border border-muted-border rounded-lg p-3 flex flex-col items-center justify-center relative overflow-hidden">
          <span className="text-xs text-muted-foreground mb-1">CPS ปัจจุบัน</span>
          <motion.span 
            key={currentCps}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="code-font text-xl text-primary font-bold z-10"
          >
            {currentCps.toFixed(1)}
          </motion.span>
          <div className="absolute bottom-0 left-0 h-1 bg-primary/20 w-full">
            <motion.div 
              className="h-full bg-primary" 
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, (currentCps / 15) * 100)}%` }}
            />
          </div>
        </div>
        <div className="bg-muted border border-muted-border rounded-lg p-3 flex flex-col items-center justify-center">
          <span className="text-xs text-muted-foreground mb-1">สถิติสูงสุด</span>
          <span className="code-font text-xl text-green-400 font-bold">
            {personalBest > 0 ? personalBest.toFixed(2) : '-'}
          </span>
        </div>
      </div>

      {/* CLICK ARENA */}
      <div className="flex-1 relative flex flex-col items-center justify-center min-h-[300px] bg-[#050308] overflow-hidden">
        {/* Particle Canvas */}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />

        {/* End Test Flash */}
        <AnimatePresence>
          {testState === 'finished' && (
            <motion.div
              initial={{ opacity: 0.8 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-primary pointer-events-none z-20"
            />
          )}
        </AnimatePresence>

        {/* Rank Badge */}
        <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${currentCps > 0 ? 'animate-pulse bg-current' : 'bg-gray-500'} ${currentRank.color}`} />
          <span className={`text-sm font-bold tracking-wider ${currentRank.color}`}>
            {currentRank.label}
          </span>
        </div>

        {/* Main Button */}
        <motion.button
          data-testid="arena-click-button"
          whileHover={{ scale: testState !== 'finished' ? 1.02 : 1 }}
          whileTap={{ scale: testState !== 'finished' ? 0.95 : 1 }}
          onMouseDown={testState !== 'finished' ? handleArenaClick : undefined}
          onTouchStart={testState !== 'finished' ? handleArenaClick : undefined}
          className={`relative flex flex-col items-center justify-center rounded-full bg-gradient-to-br from-muted to-black border-4 transition-all z-20 select-none ${getTargetSizeClass()} ${
            testState === 'finished' 
              ? 'border-card-border opacity-50 cursor-not-allowed' 
              : 'border-primary/50 hover:border-primary glow-purple hover:glow-neon cursor-pointer'
          }`}
        >
          {testState === 'idle' ? (
            <>
              <MousePointer2 className="w-10 h-10 text-primary mb-2" />
              <span className="font-bold text-lg text-foreground">กดเพื่อเริ่มทดสอบ!</span>
              <span className="text-xs text-muted-foreground mt-1 px-4 text-center">รับทั้งคลิกเมาส์และทัชสกรีน</span>
            </>
          ) : testState === 'finished' ? (
            <>
              <span className="font-bold text-2xl text-foreground code-font">{currentCps.toFixed(2)}</span>
              <span className="text-sm text-primary font-bold">CPS Final</span>
            </>
          ) : (
            <span className="font-bold text-4xl text-primary code-font select-none">{clicks}</span>
          )}
        </motion.button>
      </div>

      {/* Bottom Controls */}
      <div className="p-4 border-t border-card-border bg-black/20 flex items-center justify-between z-20 relative">
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">รูปแบบการกด:</span>
          <span className="text-xs font-bold text-accent bg-accent/10 px-2 py-1 rounded border border-accent/20">
            {clickType === 'normal' ? 'คลิกปกติ' : 
             clickType === 'jitter' ? 'คลิกสั่น' : 
             clickType === 'butterfly' ? 'คลิกผีเสื้อ' : 'ลากคลิก'}
          </span>
        </div>
        
        <button
          data-testid="reset-button"
          onClick={resetTest}
          className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-white/10 border border-muted-border rounded-lg text-sm font-medium transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          {testState === 'finished' ? 'เล่นอีกครั้ง!' : 'รีเซ็ต'}
        </button>
      </div>
    </div>
  );
}
