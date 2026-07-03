import React from 'react';
import { Activity, TrendingUp, Crosshair, Clock } from 'lucide-react';
import { PerformanceStats } from '@/hooks/useCpsTest';

interface PerformanceBreakdownProps {
  stats: PerformanceStats | null;
}

export default function PerformanceBreakdown({ stats }: PerformanceBreakdownProps) {
  if (!stats) {
    return (
      <div className="bg-card border border-card-border rounded-xl overflow-hidden h-full flex flex-col">
        <div className="flex items-center gap-2 p-4 border-b border-card-border bg-black/20">
          <Activity className="w-5 h-5 text-muted-foreground" />
          <h2 className="font-bold text-lg text-foreground">ผลการประเมินประสิทธิภาพ</h2>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-muted-foreground">
          <Activity className="w-12 h-12 mb-3 opacity-20" />
          <p>ยังไม่มีข้อมูล (กรุณาทำการทดสอบให้จบ)</p>
        </div>
      </div>
    );
  }

  // Find max for the mini chart
  const maxHistoryCps = Math.max(...stats.clickHistory, 1);

  return (
    <div className="bg-card border border-card-border rounded-xl overflow-hidden h-full flex flex-col">
      <div className="flex items-center gap-2 p-4 border-b border-card-border bg-black/20">
        <Activity className="w-5 h-5 text-primary" />
        <h2 className="font-bold text-lg text-foreground">ผลการประเมินประสิทธิภาพ</h2>
      </div>
      
      <div className="p-5 flex-1 flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-muted border border-muted-border p-3 rounded-lg">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
              <TrendingUp className="w-3 h-3" />
              <span>CPS เฉลี่ย</span>
            </div>
            <div className="text-2xl font-bold code-font text-primary">{stats.avgCps.toFixed(2)}</div>
          </div>
          
          <div className="bg-muted border border-muted-border p-3 rounded-lg">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
              <Activity className="w-3 h-3" />
              <span>CPS สูงสุด</span>
            </div>
            <div className="text-2xl font-bold code-font text-accent">{stats.peakCps.toFixed(2)}</div>
          </div>
          
          <div className="bg-muted border border-muted-border p-3 rounded-lg">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
              <Crosshair className="w-3 h-3" />
              <span>คลิกรวมทั้งหมด</span>
            </div>
            <div className="text-xl font-bold code-font text-foreground">{stats.totalClicks}</div>
          </div>
          
          <div className="bg-muted border border-muted-border p-3 rounded-lg">
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
              <Clock className="w-3 h-3" />
              <span>เวลาที่ใช้</span>
            </div>
            <div className="text-xl font-bold code-font text-foreground">{stats.duration}s</div>
          </div>
        </div>

        <div className="bg-black/30 border border-card-border rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-muted-foreground">ความสม่ำเสมอ (Consistency)</span>
            <span className={`font-bold code-font ${stats.consistency >= 80 ? 'text-green-400' : stats.consistency >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>
              {stats.consistency}%
            </span>
          </div>
          
          <div className="h-2 w-full bg-muted rounded-full overflow-hidden mb-4">
            <div 
              className={`h-full ${stats.consistency >= 80 ? 'bg-green-400' : stats.consistency >= 50 ? 'bg-yellow-400' : 'bg-red-400'}`} 
              style={{ width: `${stats.consistency}%` }} 
            />
          </div>

          <div className="mt-4">
            <span className="text-xs text-muted-foreground mb-2 block">รูปแบบการคลิกรายวินาที</span>
            <div className="flex items-end gap-1 h-16 w-full">
              {stats.clickHistory.map((count, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-primary/50 hover:bg-primary transition-colors rounded-t-sm relative group"
                  style={{ height: `${Math.max(4, (count / maxHistoryCps) * 100)}%` }}
                >
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-6 left-1/2 -translate-x-1/2 bg-black text-xs px-1.5 py-0.5 rounded code-font pointer-events-none z-10 whitespace-nowrap">
                    {count}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
