import React, { useState, useEffect } from 'react';
import { Trophy, Medal } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface LeaderboardEntry {
  id: string;
  name: string;
  cps: number;
  style: string;
  isUser?: boolean;
}

const FIRST_NAMES = ['Kitsune', 'Neon', 'Shadow', 'Cyber', 'Zero', 'Akira', 'Yuki', 'Shin', 'Void', 'Nova'];
const LAST_NAMES = ['Strike', 'Blade', 'Dash', 'Ghost', 'X', 'Prime', 'Soul', 'Pulse', 'Edge'];
const STYLES = ['คลิกปกติ', 'คลิกสั่น', 'คลิกผีเสื้อ', 'ลากคลิก'];

export default function Leaderboard({ userBest }: { userBest: number }) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const { colorway } = useTheme();

  const generateEntries = () => {
    const newEntries: LeaderboardEntry[] = [];
    for (let i = 0; i < 8; i++) {
      const name = `${FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)]} ${LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)]}`;
      const cps = Number((Math.random() * 14 + 8).toFixed(2)); // 8 to 22
      const style = STYLES[Math.floor(Math.random() * STYLES.length)];
      newEntries.push({ id: `bot-${i}`, name, cps, style });
    }
    return newEntries;
  };

  useEffect(() => {
    setEntries(generateEntries());

    const interval = setInterval(() => {
      setEntries(generateEntries());
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(interval);
  }, []);

  const allEntries = [...entries];
  if (userBest > 0) {
    // Check if user is already in there
    if (!allEntries.find(e => e.isUser)) {
      allEntries.push({
        id: 'user',
        name: 'คุณ (You)',
        cps: userBest,
        style: 'อิงตามผู้ใช้',
        isUser: true
      });
    } else {
      const userEntry = allEntries.find(e => e.isUser)!;
      userEntry.cps = userBest;
    }
  }

  // Sort descending
  allEntries.sort((a, b) => b.cps - a.cps);

  const getRankIcon = (index: number) => {
    if (index === 0) return <Medal className="w-5 h-5 text-yellow-400" />;
    if (index === 1) return <Medal className="w-5 h-5 text-gray-300" />;
    if (index === 2) return <Medal className="w-5 h-5 text-orange-400" />;
    return <span className="w-5 h-5 flex items-center justify-center font-bold text-muted-foreground">{index + 1}</span>;
  };

  return (
    <div className="bg-card border border-card-border rounded-xl overflow-hidden flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-card-border bg-black/20">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <h2 className="font-bold text-lg text-foreground">ตารางอันดับโลกจำลอง</h2>
        </div>
        <div className="text-xs bg-muted px-2 py-1 rounded border border-muted-border text-muted-foreground">
          รีเฟรชทุก 5 นาที
        </div>
      </div>
      
      <div className="flex-1 overflow-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-black/30 text-muted-foreground text-xs uppercase border-b border-card-border">
            <tr>
              <th className="px-4 py-3 font-medium">อันดับ</th>
              <th className="px-4 py-3 font-medium">ผู้เล่น</th>
              <th className="px-4 py-3 font-medium text-right">CPS สูงสุด</th>
              <th className="px-4 py-3 font-medium text-right">รูปแบบการกด</th>
            </tr>
          </thead>
          <tbody>
            {allEntries.slice(0, 10).map((entry, index) => (
              <tr 
                key={entry.id} 
                className={`border-b border-card-border/50 last:border-0 ${
                  entry.isUser ? 'bg-primary/10 border-l-2 border-l-primary' : 'hover:bg-white/5'
                }`}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center">
                    {getRankIcon(index)}
                  </div>
                </td>
                <td className={`px-4 py-3 font-medium ${entry.isUser ? 'text-primary' : 'text-foreground'}`}>
                  {entry.name}
                </td>
                <td className="px-4 py-3 text-right">
                  <span className={`code-font font-bold ${
                    index === 0 ? 'text-yellow-400 glow-neon' : 
                    entry.isUser ? 'text-primary' : ''
                  }`}>
                    {entry.cps.toFixed(2)}
                  </span>
                </td>
                <td className="px-4 py-3 text-right text-muted-foreground text-xs">
                  {entry.style}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
