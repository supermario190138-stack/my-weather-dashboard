import { useEffect, useRef, useState, useCallback } from 'react';

type TestState = 'idle' | 'running' | 'finished';

export interface PerformanceStats {
  avgCps: number;
  peakCps: number;
  totalClicks: number;
  duration: number;
  consistency: number;
  clickHistory: number[]; // Clicks per each second
}

export function useCpsTest() {
  const [testState, setTestState] = useState<TestState>('idle');
  const [duration, setDuration] = useState<number>(10);
  const [timeRemaining, setTimeRemaining] = useState<number>(10);
  const [clicks, setClicks] = useState<number>(0);
  const [currentCps, setCurrentCps] = useState<number>(0);
  const [personalBest, setPersonalBest] = useState<number>(0);
  
  const [graphData, setGraphData] = useState<{ time: number; cps: number }[]>([]);
  const [stats, setStats] = useState<PerformanceStats | null>(null);

  const testStartTimeRef = useRef<number>(0);
  const clicksSinceLastSecondRef = useRef<number>(0);
  const lastCpsUpdateRef = useRef<number>(0);
  const peakCpsRef = useRef<number>(0);
  const clicksHistoryRef = useRef<number[]>([]);
  const clicksRef = useRef<number>(0); // authoritative click counter for finalization

  const animationFrameRef = useRef<number | null>(null);

  const getMultiplier = (type: string) => {
    if (type === 'butterfly') return 2;
    return 1;
  };

  const registerClick = useCallback((type: string = 'normal') => {
    if (testState === 'idle') {
      startTest();
    }
    
    if (testState === 'running' || testState === 'idle') {
      const addedClicks = getMultiplier(type);
      clicksRef.current += addedClicks;
      setClicks(clicksRef.current);
      clicksSinceLastSecondRef.current += addedClicks;
    }
  }, [testState]);

  const startTest = useCallback(() => {
    setTestState('running');
    setTimeRemaining(duration);
    setClicks(0);
    setCurrentCps(0);
    setGraphData([]);
    setStats(null);
    
    testStartTimeRef.current = performance.now();
    lastCpsUpdateRef.current = performance.now();
    clicksSinceLastSecondRef.current = 0;
    clicksRef.current = 0;
    peakCpsRef.current = 0;
    clicksHistoryRef.current = Array(duration).fill(0);
    
    loop();
  }, [duration]);

  const endTest = useCallback(() => {
    setTestState('finished');
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    
    const timeElapsed = duration - timeRemaining;
    const finalDuration = timeElapsed > 0 ? timeElapsed : duration;
    
    const finalClicks = clicksRef.current;
    const finalAvgCps = Number((finalClicks / finalDuration).toFixed(2));
    
    if (finalAvgCps > personalBest) {
      setPersonalBest(finalAvgCps);
    }
    
    // Calculate consistency based on standard deviation of cps per second
    const actualSeconds = clicksHistoryRef.current.filter((_, i) => i < finalDuration);
    let consistency = 100;
    if (actualSeconds.length > 1) {
      const mean = finalClicks / finalDuration;
      const variance = actualSeconds.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / actualSeconds.length;
      const stdDev = Math.sqrt(variance);
      // Rough approximation: 0 std dev = 100% consistent, 5 std dev = 50%
      consistency = Math.max(0, Math.min(100, 100 - (stdDev * 10)));
    }

    setStats({
      avgCps: finalAvgCps,
      peakCps: peakCpsRef.current,
      totalClicks: finalClicks,
      duration: finalDuration,
      consistency: Number(consistency.toFixed(1)),
      clickHistory: actualSeconds
    });

  }, [duration, timeRemaining, personalBest]);

  const loop = useCallback(() => {
    if (testState !== 'running') return;
    
    const now = performance.now();
    const elapsedSinceStart = (now - testStartTimeRef.current) / 1000;
    const timeLeft = Math.max(0, duration - elapsedSinceStart);
    
    setTimeRemaining(Number(timeLeft.toFixed(2)));
    
    // Update CPS every 100ms for responsiveness
    if (now - lastCpsUpdateRef.current >= 100) {
      const timeSinceUpdate = (now - lastCpsUpdateRef.current) / 1000;
      const recentCps = Number((clicksSinceLastSecondRef.current / timeSinceUpdate).toFixed(2));
      
      setCurrentCps(recentCps);
      
      if (recentCps > peakCpsRef.current) {
        peakCpsRef.current = recentCps;
      }
      
      setGraphData(prev => [...prev.slice(-60), { time: elapsedSinceStart, cps: recentCps }]);
      
      // Update history for the current second bucket
      const currentSecondIndex = Math.floor(elapsedSinceStart);
      if (currentSecondIndex < duration && currentSecondIndex >= 0) {
        clicksHistoryRef.current[currentSecondIndex] = (clicksHistoryRef.current[currentSecondIndex] || 0) + clicksSinceLastSecondRef.current;
      }
      
      clicksSinceLastSecondRef.current = 0;
      lastCpsUpdateRef.current = now;
    }
    
    if (timeLeft <= 0) {
      endTest();
    } else {
      animationFrameRef.current = requestAnimationFrame(loop);
    }
  }, [testState, duration, endTest]);

  useEffect(() => {
    if (testState === 'running') {
      animationFrameRef.current = requestAnimationFrame(loop);
    }
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [testState, loop]);

  const resetTest = () => {
    setTestState('idle');
    setTimeRemaining(duration);
    setClicks(0);
    setCurrentCps(0);
    setGraphData([]);
    setStats(null);
  };

  return {
    testState,
    duration,
    setDuration,
    timeRemaining,
    clicks,
    currentCps,
    personalBest,
    graphData,
    stats,
    registerClick,
    resetTest
  };
}
