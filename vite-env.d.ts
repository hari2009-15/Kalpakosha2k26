import { useEffect, useState } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const target = new Date('2026-06-12T09:00:00').getTime();
  const now = Date.now();
  const diff = Math.max(target - now, 0);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Pad({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className="glass-card flex items-center justify-center font-orbitron font-black text-2xl sm:text-3xl md:text-4xl tick-anim"
        style={{
          width: '72px', height: '72px',
          color: '#f6c411',
          border: '1px solid rgba(246,196,17,0.3)',
          boxShadow: '0 0 20px rgba(246,196,17,0.15)',
        }}
      >
        {String(value).padStart(2, '0')}
      </div>
      <span className="text-xs tracking-widest font-medium" style={{ color: 'rgba(211,216,220,0.5)' }}>
        {label}
      </span>
    </div>
  );
}

export default function Countdown() {
  const [time, setTime] = useState<TimeLeft>(getTimeLeft());

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="font-orbitron text-xs tracking-[0.3em] mb-1" style={{ color: 'rgba(243,53,56,0.8)' }}>
        PORTAL OPENS IN
      </p>
      <div className="flex items-end gap-3 sm:gap-4">
        <Pad value={time.days} label="DAYS" />
        <span className="font-orbitron text-3xl font-black pb-7" style={{ color: 'rgba(246,196,17,0.5)' }}>:</span>
        <Pad value={time.hours} label="HRS" />
        <span className="font-orbitron text-3xl font-black pb-7" style={{ color: 'rgba(246,196,17,0.5)' }}>:</span>
        <Pad value={time.minutes} label="MIN" />
        <span className="font-orbitron text-3xl font-black pb-7" style={{ color: 'rgba(246,196,17,0.5)' }}>:</span>
        <Pad value={time.seconds} label="SEC" />
      </div>
    </div>
  );
}
