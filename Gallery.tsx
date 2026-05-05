import { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { events, categoryColors, type EventCategory } from '../data/events';

const categoryLabels: Record<EventCategory, string> = {
  music: 'Music',
  sports: 'Sports',
  tech: 'Tech',
  drama: 'Drama',
  arts: 'Arts',
  dance: 'Dance',
  general: 'General',
  games: 'E-Games',
};

const allCategories: EventCategory[] = ['music', 'sports', 'tech', 'drama', 'arts', 'dance', 'general', 'games'];

export default function Events() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<EventCategory | 'all'>('all');

  const filtered = active === 'all' ? events : events.filter((e) => e.category === active);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="events" ref={sectionRef} className="relative py-28 px-4">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 80% 50%, rgba(246,196,17,0.04) 0%, transparent 70%)',
        }}
      />
      <div className="max-w-7xl mx-auto">
        {/* Label */}
        <div className="reveal flex items-center gap-3 mb-6 justify-center">
          <div className="shimmer-line w-16" />
          <span className="font-orbitron text-xs tracking-[0.4em]" style={{ color: '#f6c411' }}>EVENTS</span>
          <div className="shimmer-line w-16" />
        </div>

        <h2
          className="reveal font-orbitron font-black text-center mb-4"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#f6c411', textShadow: '0 0 40px rgba(246,196,17,0.3)' }}
        >
          24 UNIVERSES TO CONQUER
        </h2>
        <p className="reveal text-center mb-3 text-sm" style={{ color: 'rgba(211,216,220,0.55)' }}>
          Make it feel like a vibe, not just like a “school thing”.<br/>
          Registration will end soon.
        </p>

        {/* Filter tabs */}
        <div className="reveal flex flex-wrap justify-center gap-2 mb-12">
          <button
            className="px-4 py-1.5 rounded-full text-xs font-semibold font-orbitron tracking-wider transition-all duration-200"
            style={{
              background: active === 'all' ? 'rgba(246,196,17,0.2)' : 'rgba(211,216,220,0.05)',
              border: `1px solid ${active === 'all' ? 'rgba(246,196,17,0.6)' : 'rgba(211,216,220,0.15)'}`,
              color: active === 'all' ? '#f6c411' : 'rgba(211,216,220,0.6)',
            }}
            onClick={() => setActive('all')}
          >
            ALL
          </button>
          {allCategories.map((cat) => {
            const c = categoryColors[cat];
            const isActive = active === cat;
            return (
              <button
                key={cat}
                className="px-4 py-1.5 rounded-full text-xs font-semibold font-orbitron tracking-wider transition-all duration-200"
                style={{
                  background: isActive ? `${c.text}20` : 'rgba(211,216,220,0.05)',
                  border: `1px solid ${isActive ? c.text : 'rgba(211,216,220,0.15)'}`,
                  color: isActive ? c.text : 'rgba(211,216,220,0.6)',
                }}
                onClick={() => setActive(cat)}
              >
                {categoryLabels[cat].toUpperCase()}
              </button>
            );
          })}
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((ev, i) => {
            const c = categoryColors[ev.category];
            return (
              <EventCard key={ev.id} ev={ev} c={c} delay={i * 40} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface EventCardProps {
  ev: (typeof events)[0];
  c: { border: string; glow: string; badge: string; text: string };
  delay: number;
}

function EventCard({ ev, c, delay }: EventCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="wave-card glass-card flex flex-col gap-4 p-6 transition-all duration-300"
      style={{
        border: `1px solid ${hovered ? c.border : c.border + '40'}`,
        boxShadow: hovered ? `0 0 30px ${c.glow}, 0 0 60px ${c.glow.replace('0.55', '0.15')}` : 'none',
        transform: hovered ? 'translateY(-6px) scale(1.01)' : undefined,
        animationDelay: `${delay}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top bar */}
      <div
        className="h-1 rounded-full -mt-1 -mx-1 transition-all duration-300"
        style={{
          background: `linear-gradient(90deg, ${c.border}, transparent)`,
          opacity: hovered ? 1 : 0.4,
        }}
      />

      {/* Category badge */}
      <span
        className={`self-start px-2 py-0.5 rounded-full text-xs font-semibold tracking-wider ${c.badge}`}
        style={{ fontSize: '0.65rem' }}
      >
        {ev.category.toUpperCase()}
      </span>

      {/* Name */}
      <h3
        className="font-orbitron font-bold text-sm leading-tight"
        style={{ color: hovered ? c.text : '#d3d8dc' }}
      >
        {ev.name.toUpperCase()}
      </h3>

      {/* Description */}
      <p className="text-xs leading-relaxed flex-1" style={{ color: 'rgba(211,216,220,0.6)', lineHeight: 1.6 }}>
        {ev.description}
      </p>

      {/* Register button */}
      <a
        href={ev.formLink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold font-orbitron tracking-wider transition-all duration-300 hover:scale-105"
        style={{
          background: hovered ? `${c.border}25` : 'rgba(211,216,220,0.06)',
          border: `1px solid ${hovered ? c.border : 'rgba(211,216,220,0.15)'}`,
          color: hovered ? c.text : 'rgba(211,216,220,0.7)',
          boxShadow: hovered ? `0 0 15px ${c.glow}` : 'none',
        }}
      >
        REGISTER <ExternalLink size={12} />
      </a>
    </div>
  );
}
