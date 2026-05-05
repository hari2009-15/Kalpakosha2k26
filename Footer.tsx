import { useEffect, useRef } from 'react';
import { Download, BookOpen } from 'lucide-react';

export default function Rulebook() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.15 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="rulebook" ref={sectionRef} className="relative py-28 px-4">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 50% 60% at 30% 50%, rgba(246,196,17,0.04) 0%, transparent 70%)',
        }}
      />
      <div className="max-w-4xl mx-auto text-center">
        {/* Label */}
        <div className="reveal flex items-center gap-3 mb-6 justify-center">
          <div className="shimmer-line w-16" />
          <span className="font-orbitron text-xs tracking-[0.4em]" style={{ color: '#f6c411' }}>RULEBOOK</span>
          <div className="shimmer-line w-16" />
        </div>

        <h2
          className="reveal font-orbitron font-black mb-6"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#f6c411', textShadow: '0 0 40px rgba(246,196,17,0.3)' }}
        >
          THE CODE OF THE CHRONOVERSE
        </h2>

        <p
          className="reveal text-base leading-relaxed mb-10 max-w-xl mx-auto"
          style={{ color: 'rgba(211,216,220,0.65)', lineHeight: 1.8 }}
        >
          Every universe has its laws. Read through the official Kalpakosha '26 rulebook before registering for any event. All participants are expected to abide by the rules and the spirit of fair play.
        </p>

        <div className="reveal glass-card p-10 rounded-2xl flex flex-col items-center gap-8"
          style={{ border: '1px solid rgba(246,196,17,0.2)' }}>
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{
              background: 'rgba(246,196,17,0.1)',
              border: '1px solid rgba(246,196,17,0.3)',
              color: '#f6c411',
              boxShadow: '0 0 30px rgba(246,196,17,0.2)',
            }}
          >
            <BookOpen size={36} />
          </div>

          <div>
            <h3 className="font-orbitron font-bold text-lg mb-2" style={{ color: '#d3d8dc' }}>
              Kalpakosha '26 — Official Rulebook
            </h3>
            <p className="text-sm" style={{ color: 'rgba(211,216,220,0.5)' }}>
              Guidelines, event rules, code of conduct &amp; FAQs
            </p>
          </div>

          <a
            href="https://drive.google.com/file/d/1209O1ErVCdDKMSYpoM5n9rqxMVhon9pN/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="glow-btn flex items-center gap-3 px-8 py-3.5 rounded-full font-orbitron font-bold text-sm tracking-widest transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #f6c411, #f33538)',
              color: '#111a1e',
            }}
          >
            <Download size={18} />
            DOWNLOAD RULEBOOK
          </a>

          <p className="text-xs" style={{ color: 'rgba(211,216,220,0.35)' }}>
            PDF • Updated May 2026
          </p>
        </div>
      </div>
    </section>
  );
}
