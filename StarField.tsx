import { useEffect, useState } from 'react';

interface Props {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: Props) {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('Initializing Chronoverse…');
  const texts = [
    'Initializing Chronoverse…',
    'Calibrating Temporal Rifts…',
    'Syncing Parallel Universes…',
    'Portal Stable. Entering…',
  ];

  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 3 + 1;
      if (p > 100) p = 100;
      setProgress(Math.floor(p));
      const idx = Math.floor((p / 100) * (texts.length - 1));
      setText(texts[idx]);
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(onComplete, 600);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed inset-0 z-[9990] flex flex-col items-center justify-center"
      style={{ background: '#0a1014' }}
    >
      {/* Scanline */}
      <div className="scanline" />

      {/* Portal rings */}
      <div className="relative flex items-center justify-center mb-10" style={{ width: 220, height: 220 }}>
        {/* Outer ring */}
        <div
          className="absolute rounded-full spin-slow"
          style={{
            width: 210, height: 210,
            border: '2px solid rgba(246,196,17,0.5)',
            boxShadow: '0 0 30px rgba(246,196,17,0.3)',
          }}
        />
        {/* Mid ring */}
        <div
          className="absolute rounded-full spin-rev"
          style={{
            width: 160, height: 160,
            border: '2px dashed rgba(243,53,56,0.6)',
            boxShadow: '0 0 20px rgba(243,53,56,0.3)',
          }}
        />
        {/* Inner ring */}
        <div
          className="absolute rounded-full spin-slow"
          style={{
            width: 110, height: 110,
            border: '1.5px solid rgba(34,211,238,0.5)',
            boxShadow: '0 0 15px rgba(34,211,238,0.3)',
            animationDuration: '3s',
          }}
        />
        {/* Core glow */}
        <div
          className="rounded-full"
          style={{
            width: 60, height: 60,
            background: 'radial-gradient(circle, rgba(246,196,17,0.4) 0%, rgba(243,53,56,0.2) 60%, transparent 100%)',
            boxShadow: '0 0 40px rgba(246,196,17,0.6)',
          }}
        />
      </div>

      {/* Title */}
      <h1
        className="font-orbitron text-4xl font-black tracking-widest mb-2"
        style={{ color: '#f6c411', textShadow: '0 0 20px rgba(246,196,17,0.7)' }}
      >
        KALPAKOSHA
      </h1>
      <p className="font-orbitron text-sm tracking-[0.4em] mb-8" style={{ color: '#f33538' }}>
        '26 — CHRONOVERSE
      </p>

      {/* Status text */}
      <p
        className="font-orbitron text-xs tracking-widest mb-4"
        style={{ color: 'rgba(211,216,220,0.7)', minHeight: 20 }}
      >
        {text}
      </p>

      {/* Progress bar */}
      <div
        className="rounded-full overflow-hidden"
        style={{ width: 280, height: 3, background: 'rgba(211,216,220,0.1)' }}
      >
        <div
          className="h-full rounded-full transition-all duration-100"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #f6c411, #f33538)',
            boxShadow: '0 0 10px rgba(246,196,17,0.7)',
          }}
        />
      </div>
      <p className="font-orbitron text-xs mt-2" style={{ color: 'rgba(246,196,17,0.5)' }}>
        {progress}%
      </p>
    </div>
  );
}
