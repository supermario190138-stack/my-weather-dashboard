import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
  color: string;
}

export function useParticles(enabled: boolean, colorway: string, clickType: string) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  const getColor = () => {
    switch (colorway) {
      case 'cyan': return '0, 240, 255';
      case 'matrix': return '0, 255, 102';
      case 'orange': return '255, 102, 0';
      case 'pink': return '255, 105, 180';
      case 'ocean': return '0, 119, 255';
      case 'red': return '255, 51, 51';
      case 'light': return '99, 102, 241';
      case 'purple':
      default: return '255, 0, 127';
    }
  };

  const emit = (x: number, y: number) => {
    if (!enabled || !canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const canvasX = x - rect.left;
    const canvasY = y - rect.top;
    
    const count = 12 + Math.random() * 4;
    const color = getColor();
    
    const isJitter = clickType === 'jitter';
    const isDrag = clickType === 'drag';
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = isJitter ? Math.random() * 8 + 4 : (isDrag ? Math.random() * 2 + 1 : Math.random() * 5 + 2);
      const size = isDrag ? Math.random() * 4 + 2 : Math.random() * 3 + 1;
      
      particlesRef.current.push({
        x: canvasX,
        y: canvasY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        size,
        color
      });
    }
  };

  useEffect(() => {
    if (!enabled) {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize handler
    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.025; // fade over ~400ms (at 60fps)
        
        if (p.alpha <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        
        if (clickType === 'jitter') {
          ctx.shadowBlur = 10;
          ctx.shadowColor = `rgba(${p.color}, ${p.alpha})`;
        } else {
          ctx.shadowBlur = 0;
        }
        
        ctx.fill();
      }
      
      animationFrameRef.current = requestAnimationFrame(render);
    };
    
    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [enabled, colorway, clickType]);

  return { canvasRef, emit };
}
