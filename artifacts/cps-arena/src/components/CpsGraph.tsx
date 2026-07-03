import React, { useMemo } from 'react';
import { BarChart2 } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface CpsGraphProps {
  data: { time: number; cps: number }[];
  duration: number;
}

export default function CpsGraph({ data, duration }: CpsGraphProps) {
  const { colorway, cpsTarget } = useTheme();

  const getLineColor = () => {
    switch (colorway) {
      case 'cyan': return '#00f0ff';
      case 'matrix': return '#00ff66';
      case 'orange': return '#ff6600';
      case 'pink': return '#ff69b4';
      case 'ocean': return '#0077ff';
      case 'red': return '#ff3333';
      case 'light': return '#6366f1';
      case 'purple':
      default: return '#00f0ff'; // Neon cyan accent fits well with purple by default
    }
  };

  const lineColor = getLineColor();
  
  // Chart dimensions
  const width = 1000;
  const height = 300;
  const padding = { top: 40, right: 20, bottom: 30, left: 50 };
  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  // Auto-scale Y axis
  const maxCps = useMemo(() => {
    const dataMax = data.length > 0 ? Math.max(...data.map(d => d.cps)) : 0;
    return Math.max(15, Math.ceil(dataMax / 5) * 5, Math.ceil(cpsTarget / 5) * 5);
  }, [data, cpsTarget]);

  // Create SVG path
  const finalPath = useMemo(() => {
    if (data.length === 0) return '';
    const MAX_POINTS = 60;
    const pts = data.slice(-MAX_POINTS);
    return pts.map((pt, idx) => {
      const x = padding.left + (idx / Math.max(1, pts.length - 1)) * innerWidth;
      const y = padding.top + innerHeight - (pt.cps / maxCps) * innerHeight;
      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  }, [data, maxCps, innerWidth, innerHeight, padding]);


  const targetY = padding.top + innerHeight - (cpsTarget / maxCps) * innerHeight;

  return (
    <div className="bg-card border border-card-border rounded-xl overflow-hidden flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-card-border bg-black/20">
        <div className="flex items-center gap-2">
          <BarChart2 className="w-5 h-5 text-accent" />
          <h2 className="font-bold text-lg text-foreground">กราฟแสดงความเสถียรความเร็วคลิกแบบเรียลไทม์</h2>
        </div>
        {data.length > 0 && (
          <div className="bg-muted px-3 py-1 rounded text-sm font-medium border border-muted-border">
            Peak: <span className="text-accent code-font">{Math.max(...data.map(d => d.cps)).toFixed(1)}</span>
          </div>
        )}
      </div>
      
      <div className="flex-1 p-4 bg-[#0a0614] relative">
        <svg 
          viewBox={`0 0 ${width} ${height}`} 
          className="w-full h-full preserve-3d" 
          preserveAspectRatio="none"
        >
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map(ratio => {
            const y = padding.top + innerHeight * ratio;
            const val = maxCps * (1 - ratio);
            return (
              <g key={ratio}>
                <line 
                  x1={padding.left} 
                  y1={y} 
                  x2={width - padding.right} 
                  y2={y} 
                  stroke="rgba(255,255,255,0.05)" 
                  strokeWidth="1" 
                />
                <text 
                  x={padding.left - 10} 
                  y={y + 4} 
                  textAnchor="end" 
                  fill="rgba(255,255,255,0.3)" 
                  fontSize="12"
                  className="code-font"
                >
                  {val.toFixed(0)}
                </text>
              </g>
            );
          })}

          {/* Target CPS Line */}
          <line
            x1={padding.left}
            y1={targetY}
            x2={width - padding.right}
            y2={targetY}
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <text 
            x={width - padding.right} 
            y={targetY - 6} 
            textAnchor="end" 
            fill="rgba(255,255,255,0.5)" 
            fontSize="10"
            className="code-font"
          >
            TARGET: {cpsTarget}
          </text>

          {/* Data Path */}
          {finalPath && (
            <path 
              d={finalPath} 
              fill="none" 
              stroke={lineColor} 
              strokeWidth="2"
              className="glow-neon"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          )}

          {/* Fill under path */}
          {finalPath && (
            <path 
              d={`${finalPath} L ${width - padding.right} ${padding.top + innerHeight} L ${padding.left} ${padding.top + innerHeight} Z`} 
              fill={`url(#gradient-${colorway})`} 
              opacity="0.2"
            />
          )}

          {/* Gradient definitions */}
          <defs>
            <linearGradient id={`gradient-${colorway}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={lineColor} stopOpacity="1" />
              <stop offset="100%" stopColor={lineColor} stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute bottom-2 right-4 text-[10px] text-muted-foreground/50">
          กราฟพล็อตอัตราเฉลี่ยวินาทีละครั้ง
        </div>
      </div>
    </div>
  );
}
