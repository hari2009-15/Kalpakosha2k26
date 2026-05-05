import { ChevronDown } from 'lucide-react';
import Countdown from './Countdown';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-24 pb-16"
    >
      {/* Radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(246,196,17,0.04) 0%, transparent 70%)',
        }}
      />

      {/* Tag line */}
      <div
        className="mb-6 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.3em] font-orbitron fade-in-up"
        style={{
          border: '1px solid rgba(243,53,56,0.4)',
          color: '#f33538',
          background: 'rgba(243,53,56,0.08)',
          animationDelay: '0.1s',
        }}
      >
        12 — 13 JUNE 2026
      </div>

      {/* Main title */}
      <h1
        className="font-orbitron font-black tracking-tight mb-3 fade-in-up"
        style={{
          fontSize: 'clamp(3rem, 10vw, 8rem)',
          lineHeight: 1.05,
          color: '#f6c411',
          textShadow: '0 0 60px rgba(246,196,17,0.45), 0 0 120px rgba(246,196,17,0.2)',
          animationDelay: '0.25s',
        }}
      >
        KALPAKOSHA
      </h1>

      {/* Year badge */}
      <div
        className="font-orbitron font-bold text-lg tracking-[0.5em] mb-6 fade-in-up"
        style={{ color: '#f33538', animationDelay: '0.35s' }}
      >
        '26
      </div>

      {/* Subtitle with glitch */}
      <h2
        className="glitch-text font-orbitron font-bold mb-4 fade-in-up"
        data-text="GLITCH OF THE CHRONOVERSE"
        style={{
          fontSize: 'clamp(1rem, 3.5vw, 2.2rem)',
          color: '#d3d8dc',
          letterSpacing: '0.15em',
          animationDelay: '0.45s',
        }}
      >
        GLITCH OF THE CHRONOVERSE
      </h2>

      {/* Tagline */}
      <p
        className="text-base sm:text-lg mb-10 fade-in-up font-medium"
        style={{ color: 'rgba(211,216,220,0.65)', animationDelay: '0.55s', letterSpacing: '0.05em' }}
      >
        Where Multiverses Collide
      </p>

      {/* Shimmer divider */}
      <div className="w-64 shimmer-line mb-10" />

      {/* Countdown */}
      <div className="mb-10 fade-in-up" style={{ animationDelay: '0.7s' }}>
        <Countdown />
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 fade-in-up" style={{ animationDelay: '0.85s' }}>
        <a
          href="#events"
          className="glow-btn px-8 py-3.5 rounded-full font-orbitron font-bold text-sm tracking-widest transition-all duration-300 hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #f6c411, #f33538)',
            color: '#111a1e',
          }}
        >
          REGISTER NOW
        </a>
        <a
          href="#events"
          className="px-8 py-3.5 rounded-full font-orbitron font-bold text-sm tracking-widest transition-all duration-300 hover:scale-105"
          style={{
            border: '1.5px solid rgba(246,196,17,0.5)',
            color: '#f6c411',
            background: 'rgba(246,196,17,0.06)',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'rgba(246,196,17,0.12)';
            (e.currentTarget as HTMLElement).style.boxShadow = '0 0 25px rgba(246,196,17,0.25)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'rgba(246,196,17,0.06)';
            (e.currentTarget as HTMLElement).style.boxShadow = 'none';
          }}
        >
          EXPLORE EVENTS
        </a>
      </div>

      {/* Stats plate */}
      <div
        className="flex flex-col sm:flex-row items-center justify-center gap-0 fade-in-up mt-10 rounded-2xl overflow-hidden"
        style={{
          animationDelay: '1s',
          border: '1px solid rgba(246,196,17,0.18)',
          background: 'rgba(17,26,30,0.55)',
          backdropFilter: 'blur(16px)',
        }}
      >
        {[
          { value: '24', label: 'Events' },
          { value: '30+', label: 'Schools' },
          { value: '∞', label: 'Memories' },
        ].map((s, i, arr) => (
          <div
            key={i}
            className="flex flex-col items-center px-10 py-5"
            style={{
              borderRight: i < arr.length - 1 ? '1px solid rgba(246,196,17,0.12)' : 'none',
            }}
          >
            <span
              className="font-orbitron font-black leading-none"
              style={{
                fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                color: '#f6c411',
                textShadow: '0 0 24px rgba(246,196,17,0.5)',
              }}
            >
              {s.value}
            </span>
            <span
              className="font-orbitron text-xs tracking-[0.25em] mt-1"
              style={{ color: 'rgba(211,216,220,0.55)' }}
            >
              {s.label.toUpperCase()}
            </span>
          </div>
        ))}
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute bottom-8 flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity"
        style={{ color: '#f6c411' }}
      >
        <span className="text-xs tracking-widest font-orbitron">   </span>
        <ChevronDown size={18} className="float-anim" />
      </a>
    </section>
  );
}
