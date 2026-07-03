import React, { useState, useEffect } from 'react';
import { ShieldCheck, Activity } from 'lucide-react';
import CpsArena from '@/components/CpsArena';
import CpsGraph from '@/components/CpsGraph';
import Leaderboard from '@/components/Leaderboard';
import EngineConfig from '@/components/EngineConfig';
import ColorwayPicker from '@/components/ColorwayPicker';
import PerformanceBreakdown from '@/components/PerformanceBreakdown';
import { useCpsTest } from '@/hooks/useCpsTest';

export default function Home() {
  const [fps, setFps] = useState<number>(60);
  const [sessionTime, setSessionTime] = useState<number>(0);

  const cpsTest = useCpsTest();

  // FPS Counter
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animationFrameId: number;

    const calculateFps = (now: number) => {
      frameCount++;
      const elapsed = now - lastTime;
      
      if (elapsed >= 500) {
        setFps(Math.round((frameCount * 1000) / elapsed));
        frameCount = 0;
        lastTime = now;
      }
      
      animationFrameId = requestAnimationFrame(calculateFps);
    };
    
    animationFrameId = requestAnimationFrame(calculateFps);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // Session Timer
  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      setSessionTime(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const RELATED_TESTS = [
    { label: 'การทดสอบคลิกโคฮี', desc: 'วัดความแม่นยำ CPS แบบ Kohi PvP 10 วินาที', href: '#kohi' },
    { label: 'การทดสอบคลิกผีเสื้อ', desc: 'ตรวจสอบจังหวะนิ้วสลับกันเบาๆ', href: '#butterfly' },
    { label: 'การทดสอบการคลิกแบบสั่น', desc: 'วัดการเคลื่อนไหวแบบสั่นไหว (Jitter)', href: '#jitter' },
    { label: 'ลากคลิกทดสอบ', desc: 'ตรวจสอบการเคลื่อนไหวแบบลาก (Drag)', href: '#drag' },
  ];

  return (
    <div className="min-h-[100dvh] w-full bg-background flex flex-col font-sans overflow-x-hidden selection:bg-primary/30">
      {/* HEADER (sticky top) */}
      <header className="sticky top-0 z-50 w-full border-b border-card-border bg-background/80 backdrop-blur-md px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {/* Logo badge */}
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-900 border border-primary/30 shadow-[0_0_15px_rgba(255,0,127,0.4)]">
            <div className="absolute inset-0 bg-primary/20 animate-pulse rounded-xl" />
            <span className="font-bold text-white z-10 text-sm tracking-wider">AI</span>
          </div>
          
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
                NAKO × IKU OS
              </h1>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-accent/20 text-accent border border-accent/30 code-font">
                v11.1 EXPERT
              </span>
            </div>
            <p className="text-xs text-muted-foreground font-medium">
              Visual AI Studio & Advanced CPS Arena
            </p>
          </div>
        </div>

        {/* Realtime stats bar */}
        <div className="flex items-center gap-4 bg-card px-4 py-2 rounded-lg border border-card-border text-xs code-font">
          <div className="flex items-center gap-2">
            <div className="relative w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 animate-ping"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </div>
            <span className="text-green-400 font-sans">เสถียรสูงสุด (100%)</span>
          </div>
          
          <div className="w-px h-4 bg-muted-border" />
          
          <div className="flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-muted-foreground" />
            <span className="text-muted-foreground">FPS:</span>
            <span className="text-white font-bold">{fps.toFixed(2)}</span>
          </div>
          
          <div className="w-px h-4 bg-muted-border" />
          
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground">UPTIME:</span>
            <span className="text-white font-bold">{formatTime(sessionTime)}</span>
          </div>
        </div>
      </header>

      {/* MAIN LAYOUT: 12-column grid */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* CPS CLICK PLAYGROUND */}
          <div className="h-[520px]">
            <CpsArena 
              testState={cpsTest.testState}
              timeRemaining={cpsTest.timeRemaining}
              clicks={cpsTest.clicks}
              currentCps={cpsTest.currentCps}
              personalBest={cpsTest.personalBest}
              duration={cpsTest.duration}
              setDuration={cpsTest.setDuration}
              registerClick={cpsTest.registerClick}
              resetTest={cpsTest.resetTest}
            />
          </div>

          {/* REALTIME CPS GRAPH */}
          <div className="h-[350px]">
            <CpsGraph 
              data={cpsTest.graphData} 
              duration={cpsTest.duration} 
            />
          </div>

          {/* GLOBAL LEADERBOARD */}
          <div className="h-[400px]">
            <Leaderboard userBest={cpsTest.personalBest} />
          </div>
        </div>

        {/* RIGHT COLUMN (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* ENGINE CONFIGURATION */}
          <EngineConfig />

          {/* PREMIUM UI COLORWAYS */}
          <ColorwayPicker />

          {/* PERFORMANCE BREAKDOWN */}
          <div className="flex-1 min-h-[350px]">
            <PerformanceBreakdown stats={cpsTest.stats} />
          </div>

          {/* RELATED TESTS */}
          <div className="bg-card border border-card-border rounded-xl overflow-hidden">
            <div className="p-4 border-b border-card-border bg-black/20">
              <h2 className="font-bold text-base text-foreground">การทดสอบที่เกี่ยวข้อง</h2>
              <p className="text-xs text-muted-foreground mt-0.5">พัฒนาทักษะการคลิกของคุณด้วยโหมดเหล่านี้</p>
            </div>
            <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
              {RELATED_TESTS.map(t => (
                <a
                  key={t.href}
                  href={t.href}
                  data-testid={`related-test-${t.href.slice(1)}`}
                  className="flex flex-col p-3 rounded-lg bg-muted/40 hover:bg-muted border border-transparent hover:border-card-border transition-all group"
                >
                  <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{t.label}</span>
                  <span className="text-xs text-muted-foreground mt-0.5">{t.desc}</span>
                  <span className="text-xs text-primary mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity">ลองทำแบบทดสอบนี้ →</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-card-border bg-card/60 mt-6 py-8 px-6 text-xs text-muted-foreground">
        <div className="max-w-[1600px] mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <p className="font-bold text-foreground mb-2">การนำทาง</p>
            {['บ้าน', 'อัปเดตล่าสุด', 'เกี่ยวกับ'].map(l => (
              <a key={l} href="#" className="block py-0.5 hover:text-primary transition-colors">{l}</a>
            ))}
          </div>
          <div>
            <p className="font-bold text-foreground mb-2">การทดสอบยอดนิยม</p>
            {['การทดสอบคลิกโคฮี', 'การทดสอบการคลิกแบบสั่น', 'ลากคลิกทดสอบ', 'คลิกขวา CPS', 'การทดสอบดับเบิ้ลคลิก'].map(l => (
              <a key={l} href="#" className="block py-0.5 hover:text-primary transition-colors">{l}</a>
            ))}
          </div>
          <div>
            <p className="font-bold text-foreground mb-2">ทรัพยากร</p>
            {['นโยบายความเป็นส่วนตัว', 'เงื่อนไข', 'ติดต่อ'].map(l => (
              <a key={l} href="#" className="block py-0.5 hover:text-primary transition-colors">{l}</a>
            ))}
          </div>
          <div>
            <p className="font-bold text-foreground mb-2">เชื่อมต่อ</p>
            {['ทวิตเตอร์', 'ดิสคอร์ด', 'ยูทูบ'].map(l => (
              <a key={l} href="#" className="block py-0.5 hover:text-primary transition-colors">{l}</a>
            ))}
          </div>
        </div>
        <div className="max-w-[1600px] mx-auto mt-6 pt-4 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 CPS Test — NAKO × IKU OS v11.1 EXPERT</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
            ความเสถียรและความปลอดภัยสูงสุด
          </span>
        </div>
      </footer>
    </div>
  );
}
