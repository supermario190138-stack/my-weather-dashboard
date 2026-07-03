import React from 'react';
import { Palette } from 'lucide-react';
import { useTheme, Colorway } from '@/context/ThemeContext';

const COLORWAYS: { id: Colorway; label: string; bg: string; border: string; text: string; hex: string }[] = [
  { id: 'purple', label: 'ม่วงเข้ม', bg: 'bg-purple-950', border: 'border-purple-500', text: 'text-[#b983ff]', hex: '#ff007f' },
  { id: 'cyan', label: 'น้ำเงินนีออน', bg: 'bg-cyan-950', border: 'border-cyan-500', text: 'text-[#00f0ff]', hex: '#00f0ff' },
  { id: 'matrix', label: 'สีเขียวแมทริกซ์', bg: 'bg-green-950', border: 'border-green-500', text: 'text-[#00ff66]', hex: '#00ff66' },
  { id: 'orange', label: 'สีส้มไซเบอร์', bg: 'bg-orange-950', border: 'border-orange-500', text: 'text-[#ff6600]', hex: '#ff6600' },
  { id: 'pink', label: 'ชมพูเนออน', bg: 'bg-pink-950', border: 'border-pink-500', text: 'text-[#ff69b4]', hex: '#ff69b4' },
  { id: 'gold', label: 'ทอง', bg: 'bg-yellow-950', border: 'border-yellow-500', text: 'text-[#ffd700]', hex: '#ffd700' },
  { id: 'red', label: 'แดงมาร์ส', bg: 'bg-red-950', border: 'border-red-500', text: 'text-[#ff3333]', hex: '#ff3333' },
  { id: 'white', label: 'ไวท์คริสตัล', bg: 'bg-slate-800', border: 'border-slate-300', text: 'text-[#f0f0ff]', hex: '#f0f0ff' },
];

export default function ColorwayPicker() {
  const { colorway, setColorway } = useTheme();

  // Handle theme CSS variable overrides
  const applyThemeColors = (id: Colorway) => {
    setColorway(id);
    const root = document.documentElement;
    
    // Default fallback values
    let primary = '330 100% 50%'; // pink
    let accent = '185 100% 50%'; // cyan
    let glow = 'rgba(255,0,127,0.25)';

    switch(id) {
      case 'cyan':
        primary = '185 100% 50%';
        accent = '270 100% 60%';
        glow = 'rgba(0,240,255,0.4)';
        break;
      case 'matrix':
        primary = '144 100% 50%';
        accent = '144 100% 50%';
        glow = 'rgba(0,255,102,0.3)';
        break;
      case 'orange':
        primary = '24 100% 50%';
        accent = '40 100% 50%';
        glow = 'rgba(255,102,0,0.3)';
        break;
      case 'pink':
        primary = '330 100% 70%';
        accent = '330 100% 50%';
        glow = 'rgba(255,105,180,0.4)';
        break;
      case 'gold':
        primary = '51 100% 50%';
        accent = '40 100% 50%';
        glow = 'rgba(255,215,0,0.3)';
        break;
      case 'red':
        primary = '0 100% 60%';
        accent = '15 100% 50%';
        glow = 'rgba(255,51,51,0.3)';
        break;
      case 'white':
        primary = '240 100% 95%';
        accent = '240 20% 80%';
        glow = 'rgba(240,240,255,0.4)';
        break;
      case 'purple':
      default:
        primary = '330 100% 50%';
        accent = '185 100% 50%';
        glow = 'rgba(185,131,255,0.25)';
        break;
    }

    root.style.setProperty('--primary', primary);
    root.style.setProperty('--accent', accent);
    
    // Update the custom utility class dynamically if needed, 
    // or just let CSS vars handle it if we use standard vars.
    // We already use --primary for most things, but hardcoded hex in some places.
    // The instructions specified ThemeContext or state to propagate.
  };

  return (
    <div className="bg-card border border-card-border rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 p-4 border-b border-card-border bg-black/20">
        <Palette className="w-5 h-5 text-muted-foreground" />
        <h2 className="font-bold text-lg text-foreground">เลือกโทนสีการตกแต่ง (Premium UI Colorways)</h2>
      </div>
      
      <div className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {COLORWAYS.map(c => (
          <button
            key={c.id}
            onClick={() => applyThemeColors(c.id)}
            className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${
              colorway === c.id 
                ? `${c.border} bg-white/10 scale-[1.02] shadow-[0_0_15px_rgba(255,255,255,0.1)]` 
                : 'border-transparent bg-muted/50 hover:bg-muted hover:border-card-border'
            }`}
          >
            <div className={`w-8 h-8 rounded-full mb-2 ${c.bg} border border-white/20`} style={{ backgroundColor: c.hex, boxShadow: colorway === c.id ? `0 0 10px ${c.hex}` : 'none' }} />
            <span className={`text-xs font-bold ${c.text}`}>{c.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
