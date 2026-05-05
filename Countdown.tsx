import { useEffect, useRef } from 'react';

const TRAIL_COUNT = 10;

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let mx = 0, my = 0;
    let rx = 0, ry = 0;
    let animId: number;

    // Trail positions ring buffer
    const trail: { x: number; y: number }[] = Array.from({ length: TRAIL_COUNT }, () => ({ x: 0, y: 0 }));

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = mx + 'px';
        dotRef.current.style.top = my + 'px';
      }
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      rx = lerp(rx, mx, 0.12);
      ry = lerp(ry, my, 0.12);
      if (ringRef.current) {
        ringRef.current.style.left = rx + 'px';
        ringRef.current.style.top = ry + 'px';
      }

      // Shift trail: each segment chases the one before it
      trail[0].x = lerp(trail[0].x, mx, 0.28);
      trail[0].y = lerp(trail[0].y, my, 0.28);
      for (let i = 1; i < TRAIL_COUNT; i++) {
        trail[i].x = lerp(trail[i].x, trail[i - 1].x, 0.28);
        trail[i].y = lerp(trail[i].y, trail[i - 1].y, 0.28);
      }

      // Update each trail dot
      trailRefs.current.forEach((el, i) => {
        if (!el) return;
        const t = trail[i];
        const next = i === 0 ? { x: mx, y: my } : trail[i - 1];

        // angle pointing toward the leading position
        const dx = next.x - t.x;
        const dy = next.y - t.y;
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);

        const progress = (i + 1) / TRAIL_COUNT;
        const size = lerp(10, 3, progress);
        const opacity = lerp(0.55, 0.04, progress);

        el.style.left = t.x + 'px';
        el.style.top = t.y + 'px';
        el.style.width = size + 'px';
        el.style.height = size + 'px';
        el.style.opacity = String(opacity);
        el.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
      });

      animId = requestAnimationFrame(animate);
    };

    const onEnter = () => {
      if (dotRef.current) { dotRef.current.style.width = '18px'; dotRef.current.style.height = '18px'; }
      if (ringRef.current) { ringRef.current.style.width = '56px'; ringRef.current.style.height = '56px'; }
    };

    const onLeave = () => {
      if (dotRef.current) { dotRef.current.style.width = '10px'; dotRef.current.style.height = '10px'; }
      if (ringRef.current) { ringRef.current.style.width = '36px'; ringRef.current.style.height = '36px'; }
    };

    window.addEventListener('mousemove', onMove);
    document.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    animate();
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      {/* Trail dots */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => { trailRefs.current[i] = el; }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            borderRadius: '50%',
            background: '#f6c411',
            pointerEvents: 'none',
            zIndex: 9997,
            boxShadow: '0 0 6px rgba(246,196,17,0.6)',
            transition: 'width 0.2s, height 0.2s',
          }}
        />
      ))}
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
