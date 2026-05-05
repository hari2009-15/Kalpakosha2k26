@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --bg: #111a1e;
  --accent: #f6c411;
  --highlight: #f33538;
  --glass: #d3d8dc;
  --glass-bg: rgba(211, 216, 220, 0.04);
  --glass-border: rgba(211, 216, 220, 0.12);
}

* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  background-color: var(--bg);
  color: #e2e8f0;
  font-family: 'Space Grotesk', sans-serif;
  overflow-x: hidden;
  cursor: none;
}

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: #0a1014; }
::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 3px; }

.cursor-dot {
  position: fixed; top: 0; left: 0; width: 10px; height: 10px;
  border-radius: 50%; background: var(--accent); pointer-events: none;
  z-index: 9999; transform: translate(-50%, -50%);
  transition: width 0.2s, height 0.2s;
  box-shadow: 0 0 12px var(--accent), 0 0 24px var(--accent);
}
.cursor-ring {
  position: fixed; top: 0; left: 0; width: 36px; height: 36px;
  border-radius: 50%; border: 1.5px solid rgba(246, 196, 17, 0.5);
  pointer-events: none; z-index: 9998; transform: translate(-50%, -50%);
  transition: width 0.3s, height 0.3s, opacity 0.3s;
}

.glass-card {
  background: var(--glass-bg);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
}

@keyframes glitch {
  0%   { clip-path: inset(0 0 98% 0); transform: translate(-4px, 0); }
  5%   { clip-path: inset(30% 0 40% 0); transform: translate(4px, 0); }
  10%  { clip-path: inset(70% 0 10% 0); transform: translate(-2px, 0); }
  15%  { clip-path: inset(5% 0 85% 0); transform: translate(2px, 0); }
  20%  { clip-path: inset(50% 0 45% 0); transform: translate(-4px, 0); }
  25%  { clip-path: inset(20% 0 60% 0); transform: translate(4px, 0); }
  30%  { clip-path: inset(0 0 0 0);     transform: translate(0, 0); }
  100% { clip-path: inset(0 0 0 0);     transform: translate(0, 0); }
}

.glitch-text { position: relative; display: inline-block; }
.glitch-text::before,
.glitch-text::after {
  content: attr(data-text); position: absolute; left: 0; top: 0;
  width: 100%; height: 100%;
}
.glitch-text::before { color: var(--highlight); animation: glitch 4s infinite; animation-delay: 0.1s; }
.glitch-text::after  { color: #22d3ee; animation: glitch 4s infinite reverse; animation-delay: 0.3s; }

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-10px); }
}
.float-anim { animation: float 4s ease-in-out infinite; }

.reveal {
  opacity: 0; transform: translateY(40px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.reveal.visible { opacity: 1; transform: translateY(0); }

@keyframes wave {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33%       { transform: translateY(-5px) rotate(0.3deg); }
  66%       { transform: translateY(3px) rotate(-0.3deg); }
}
.wave-card { animation: wave 5s ease-in-out infinite; }
.wave-card:nth-child(2n) { animation-delay: -1s; }
.wave-card:nth-child(3n) { animation-delay: -2s; }
.wave-card:nth-child(4n) { animation-delay: -0.5s; }

@keyframes spin-slow { to { transform: rotate(360deg); } }
@keyframes spin-rev  { to { transform: rotate(-360deg); } }
.spin-slow { animation: spin-slow 6s linear infinite; }
.spin-rev  { animation: spin-rev 4s linear infinite; }

@keyframes glow-pulse {
  0%, 100% { box-shadow: 0 0 20px var(--accent), 0 0 40px rgba(246,196,17,0.3); }
  50%       { box-shadow: 0 0 40px var(--accent), 0 0 80px rgba(246,196,17,0.5); }
}
.glow-btn { animation: glow-pulse 2.5s ease-in-out infinite; }

@keyframes shimmer {
  0%   { background-position: -400% center; }
  100% { background-position: 400% center; }
}
.shimmer-line {
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--accent), var(--highlight), var(--accent), transparent);
  background-size: 400% auto;
  animation: shimmer 4s linear infinite;
}

@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
.cursor-blink::after { content: '|'; animation: blink 1s step-end infinite; color: var(--accent); }

.nav-blur { backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
.font-orbitron { font-family: 'Orbitron', monospace; }

.lightbox-overlay {
  position: fixed; inset: 0; background: rgba(0, 0, 0, 0.92);
  z-index: 1000; display: flex; align-items: center; justify-content: center;
  backdrop-filter: blur(8px);
}

@keyframes tick {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.06); }
  100% { transform: scale(1); }
}
.tick-anim { animation: tick 1s ease-in-out infinite; }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}
.fade-in-up { animation: fadeInUp 0.8s ease forwards; }

@keyframes scanline {
  0%   { top: -10%; }
  100% { top: 110%; }
}
.scanline {
  position: absolute; left: 0; width: 100%; height: 2px;
  background: rgba(246,196,17,0.08); pointer-events: none;
  animation: scanline 6s linear infinite;
}

