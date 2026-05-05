import { useEffect, useRef } from 'react';
import { Globe, Zap, Users } from 'lucide-react';

const pillars = [
  {
    icon: <Globe size={24} />,
    title: 'Chronoverse Theme',
    desc: 'Chronoverse imagines all universes colliding — every event is a portal to a different dimension of talent.',
    color: '#f6c411',
  },
  {
    icon: <Zap size={24} />,
    title: '24 Exciting Events',
    desc: 'From hackathons to fashion parades, from escape rooms to group dances — there\'s a universe for every talent.',
    color: '#f33538',
  },
  {
    icon: <Users size={24} />,
    title: 'Grand Cultural Fest',
    desc: 'Kalpakosha is the annual cultural extravaganza — a celebration of creativity, skill, and school spirit.',
    color: '#22d3ee',
  },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.15 }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-28 px-4">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 20% 50%, rgba(243,53,56,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <div className="reveal flex items-center gap-3 mb-6 justify-center">
          <div className="shimmer-line w-16" />
          <span
            className="font-orbitron text-xs tracking-[0.4em]"
            style={{ color: '#f33538' }}
          >
            ABOUT
          </span>
          <div className="shimmer-line w-16" />
        </div>

        {/* Heading */}
        <h2
          className="reveal font-orbitron font-black text-center mb-6"
          style={{
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            color: '#f6c411',
            textShadow: '0 0 40px rgba(246,196,17,0.3)',
          }}
        >
          THE CORONOVERSE AWAITS
        </h2>

        {/* Subtitle */}
        <p
          className="reveal text-center text-base sm:text-lg mb-16 max-w-2xl mx-auto leading-relaxed"
          style={{ color: 'rgba(211,216,220,0.7)', lineHeight: 1.8 }}
        >
          <strong style={{ color: '#f6c411' }}>Kalpakosha '26</strong> is the annual cultural festival hosted by our school — a spectacular two-day celebration of art, performance, sport, and innovation. This year's theme,{' '}
          <strong style={{ color: '#f33538' }}>Glitch of the Chronoverse</strong>, envisions a collision of parallel universes where every student becomes a traveller between dimensions of creativity.
        </p>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <div
              key={i}
              className="reveal glass-card p-8 flex flex-col gap-4 group transition-all duration-400 hover:-translate-y-2"
              style={{
                border: `1px solid ${p.color}30`,
                transitionDelay: `${i * 0.1}s`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 30px ${p.color}25`;
                (e.currentTarget as HTMLElement).style.borderColor = `${p.color}60`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                (e.currentTarget as HTMLElement).style.borderColor = `${p.color}30`;
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: `${p.color}15`,
                  border: `1px solid ${p.color}40`,
                  color: p.color,
                }}
              >
                {p.icon}
              </div>
              <h3
                className="font-orbitron font-bold text-base"
                style={{ color: p.color }}
              >
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(211,216,220,0.7)' }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Date strip */}
        <div className="reveal mt-14 glass-card p-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-12">
          {[
            { label: 'Time Line 1', value: 'June 12, 2026', sub: 'Friday' },
            { label: 'Time Line 2', value: 'June 13, 2026', sub: 'Saturday' },
          ].map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <span
                className="font-orbitron text-xs tracking-widest"
                style={{ color: '#f33538' }}
              >
                {d.label}
              </span>
              <span
                className="font-orbitron font-bold text-xl"
                style={{ color: '#f6c411' }}
              >
                {d.value}
              </span>
              <span className="text-sm" style={{ color: 'rgba(211,216,220,0.5)' }}>
                {d.sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
