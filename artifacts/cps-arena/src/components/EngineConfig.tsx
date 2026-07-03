import React from 'react';
import { Settings, SlidersHorizontal, MousePointerClick, Volume2, Sparkles } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Slider } from '@/components/ui/slider';

export default function EngineConfig() {
  const { 
    clickTargetSize, setClickTargetSize,
    clickType, setClickType,
    cpsTarget, setCpsTarget,
    soundEnabled, setSoundEnabled,
    particlesEnabled, setParticlesEnabled
  } = useTheme();

  return (
    <div className="bg-card border border-card-border rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 p-4 border-b border-card-border bg-black/20">
        <Settings className="w-5 h-5 text-muted-foreground" />
        <h2 className="font-bold text-lg text-foreground">การตั้งค่าแบบละเอียด (Engine Configuration)</h2>
      </div>
      
      <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Column 1 */}
        <div className="space-y-6">
          {/* Click Size */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <SlidersHorizontal className="w-4 h-4" />
              <label>ขนาดปุ่มคลิก</label>
            </div>
            <RadioGroup 
              value={clickTargetSize} 
              onValueChange={(v: any) => setClickTargetSize(v)}
              className="flex gap-4"
            >
              <div className="flex items-center space-x-2 bg-muted/50 px-3 py-2 rounded-md border border-muted-border flex-1 justify-center cursor-pointer hover:bg-muted transition-colors">
                <RadioGroupItem value="small" id="r-small" />
                <Label htmlFor="r-small" className="cursor-pointer">เล็ก</Label>
              </div>
              <div className="flex items-center space-x-2 bg-muted/50 px-3 py-2 rounded-md border border-muted-border flex-1 justify-center cursor-pointer hover:bg-muted transition-colors">
                <RadioGroupItem value="medium" id="r-medium" />
                <Label htmlFor="r-medium" className="cursor-pointer">ปานกลาง</Label>
              </div>
              <div className="flex items-center space-x-2 bg-muted/50 px-3 py-2 rounded-md border border-muted-border flex-1 justify-center cursor-pointer hover:bg-muted transition-colors">
                <RadioGroupItem value="large" id="r-large" />
                <Label htmlFor="r-large" className="cursor-pointer">ใหญ่</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Click Type */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <MousePointerClick className="w-4 h-4" />
              <label>ประเภทคลิกหลัก</label>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'normal', label: 'คลิกปกติ' },
                { id: 'jitter', label: 'คลิกสั่น' },
                { id: 'butterfly', label: 'คลิกผีเสื้อ' },
                { id: 'drag', label: 'ลากคลิก' }
              ].map(type => (
                <button
                  key={type.id}
                  onClick={() => setClickType(type.id as any)}
                  className={`px-3 py-2 rounded-md border text-sm font-medium transition-all ${
                    clickType === type.id 
                      ? 'bg-primary/20 border-primary text-primary shadow-[0_0_10px_rgba(255,0,127,0.2)]' 
                      : 'bg-muted/50 border-muted-border text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2 */}
        <div className="space-y-6">
          {/* CPS Target */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm font-medium text-muted-foreground">
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                <label>ตั้งเป้าหมาย CPS</label>
              </div>
              <span className="code-font text-primary font-bold">{cpsTarget.toFixed(1)}</span>
            </div>
            <Slider
              value={[cpsTarget]}
              min={0}
              max={25}
              step={0.5}
              onValueChange={(val) => setCpsTarget(val[0])}
              className="py-2"
            />
          </div>

          {/* Switches */}
          <div className="space-y-4 bg-muted/30 p-4 rounded-lg border border-card-border mt-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-1.5 rounded-md ${soundEnabled ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'}`}>
                  <Volume2 className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <Label htmlFor="sound-toggle" className="text-sm font-medium">สังเคราะห์เอฟเฟกต์เสียง</Label>
                  <span className="text-[10px] text-muted-foreground">Web Audio API</span>
                </div>
              </div>
              <Switch 
                id="sound-toggle" 
                checked={soundEnabled} 
                onCheckedChange={setSoundEnabled} 
              />
            </div>
            
            <div className="h-px bg-card-border/50 w-full" />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-1.5 rounded-md ${particlesEnabled ? 'bg-accent/20 text-accent' : 'bg-muted text-muted-foreground'}`}>
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <Label htmlFor="particles-toggle" className="text-sm font-medium">ระเบิดอนุภาคนีออน</Label>
                  <span className="text-[10px] text-muted-foreground">Canvas Rendering</span>
                </div>
              </div>
              <Switch 
                id="particles-toggle" 
                checked={particlesEnabled} 
                onCheckedChange={setParticlesEnabled} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Temporary Trophy icon mock for local use
function Trophy({ className }: { className?: string }) {
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>;
}
