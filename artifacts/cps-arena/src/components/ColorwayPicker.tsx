import { Palette } from 'lucide-react';
import { useTheme, Colorway } from '@/context/ThemeContext';

const COLORWAYS: { id: Colorway; label: string; hex: string; border: string; text: string }[] = [
  { id: 'purple', label: 'สีม่วงเข้ม',       hex: '#b983ff', border: 'border-purple-500', text: 'text-[#b983ff]' },
  { id: 'cyan',   label: 'สีน้ำเงินนีออน',   hex: '#00f0ff', border: 'border-cyan-400',   text: 'text-[#00f0ff]' },
  { id: 'matrix', label: 'เมทริกซ์สีเขียว',  hex: '#00ff66', border: 'border-green-500',  text: 'text-[#00ff66]' },
  { id: 'red',    label: 'ไฟแดง',             hex: '#ff3333', border: 'border-red-500',    text: 'text-[#ff3333]' },
  { id: 'orange', label: 'ออเรนจ์ซันเซ็ต',   hex: '#ff7c1f', border: 'border-orange-500', text: 'text-[#ff7c1f]' },
  { id: 'pink',   label: 'ฝันสีชมพู',         hex: '#ff69b4', border: 'border-pink-400',   text: 'text-[#ff69b4]' },
  { id: 'ocean',  label: 'มหาสมุทรสีฟ้า',    hex: '#0077ff', border: 'border-blue-500',   text: 'text-[#0077ff]' },
  { id: 'light',  label: 'โหมดสว่าง',         hex: '#6366f1', border: 'border-indigo-400', text: 'text-[#6366f1]' },
];

const CSS_VARS: Record<Colorway, { primary: string; accent: string }> = {
  purple: { primary: '330 100% 50%',  accent: '185 100% 50%' },
  cyan:   { primary: '185 100% 50%',  accent: '270 100% 60%' },
  matrix: { primary: '144 100% 50%',  accent: '144 100% 40%' },
  red:    { primary: '0 100% 60%',    accent: '15 100% 50%'  },
  orange: { primary: '25 100% 55%',   accent: '40 100% 50%'  },
  pink:   { primary: '330 100% 70%',  accent: '330 100% 50%' },
  ocean:  { primary: '215 100% 55%',  accent: '195 100% 50%' },
  light:  { primary: '239 84% 67%',   accent: '239 84% 50%'  },
};

export default function ColorwayPicker() {
  const { colorway, setColorway } = useTheme();

  const applyTheme = (id: Colorway) => {
    setColorway(id);
    const root = document.documentElement;
    const vars = CSS_VARS[id];
    root.style.setProperty('--primary', vars.primary);
    root.style.setProperty('--accent', vars.accent);

    // Light / dark toggle
    if (id === 'light') {
      root.classList.remove('dark');
      root.style.setProperty('--background', '240 20% 97%');
      root.style.setProperty('--foreground', '240 10% 10%');
      root.style.setProperty('--card', '0 0% 100%');
      root.style.setProperty('--card-foreground', '240 10% 10%');
      root.style.setProperty('--card-border', '240 10% 88%');
      root.style.setProperty('--muted', '240 10% 93%');
      root.style.setProperty('--muted-foreground', '240 5% 45%');
      root.style.setProperty('--muted-border', '240 10% 86%');
    } else {
      root.classList.add('dark');
      root.style.removeProperty('--background');
      root.style.removeProperty('--foreground');
      root.style.removeProperty('--card');
      root.style.removeProperty('--card-foreground');
      root.style.removeProperty('--card-border');
      root.style.removeProperty('--muted');
      root.style.removeProperty('--muted-foreground');
      root.style.removeProperty('--muted-border');
    }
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
            data-testid={`theme-${c.id}`}
            onClick={() => applyTheme(c.id)}
            className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${
              colorway === c.id
                ? `${c.border} bg-white/10 scale-[1.02] shadow-[0_0_14px_rgba(255,255,255,0.1)]`
                : 'border-transparent bg-muted/50 hover:bg-muted hover:border-card-border'
            }`}
          >
            <div
              className="w-8 h-8 rounded-full mb-2 border border-white/20"
              style={{
                backgroundColor: c.hex,
                boxShadow: colorway === c.id ? `0 0 10px ${c.hex}` : 'none',
              }}
            />
            <span className={`text-xs font-bold ${c.text}`}>{c.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
