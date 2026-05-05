export default function Footer() {
  return (
    <footer
      className="relative py-12 px-4"
      style={{ borderTop: '1px solid rgba(211,216,220,0.08)' }}
    >
      <div className="shimmer-line mb-10" />

      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6 text-center">
        <div>
          <h3
            className="font-orbitron font-black text-2xl tracking-widest"
            style={{
              color: '#f6c411',
              textShadow: '0 0 20px rgba(246,196,17,0.3)',
            }}
          >
            KALPAKOSHA <span style={{ color: '#f33538' }}>'26</span>
          </h3>

          <p
            className="font-orbitron text-xs tracking-[0.4em] mt-1"
            style={{ color: 'rgba(211,216,220,0.45)' }}
          >
            GLITCH OF THE CHRONOVERSE
          </p>
        </div>

        <p
          className="text-xs"
          style={{ color: 'rgba(211,216,220,0.3)' }}
        >
          12 — 13 June 2026 &nbsp;•&nbsp; Where Multiverses Collide
        </p>

        <div
          className="flex flex-wrap justify-center gap-6 text-xs"
          style={{ color: 'rgba(211,216,220,0.4)' }}
        >
          {['Home', 'About', 'Events', 'Gallery', 'Rulebook', 'Help'].map(
            (l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="transition-colors hover:text-yellow-400 font-orbitron tracking-wider"
                style={{ fontSize: '0.65rem' }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = '#f6c411')
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color =
                    'rgba(211,216,220,0.4)')
                }
              >
                {l.toUpperCase()}
              </a>
            )
          )}
        </div>

        {/* Instagram Section */}
        <a
          href="https://www.instagram.com/kalpakosha.2k26?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 mt-2 text-xs font-orbitron tracking-wider transition-all hover:scale-105"
          style={{ color: 'rgba(211,216,220,0.4)' }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.color = '#f6c411')
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.color =
              'rgba(211,216,220,0.4)')
          }
        >
          {/* Instagram Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M7.75 2C4.57 2 2 4.57 2 7.75v8.5C2 19.43 4.57 22 7.75 22h8.5C19.43 22 22 19.43 22 16.25v-8.5C22 4.57 19.43 2 16.25 2h-8.5zm0 2h8.5C18.22 4 20 5.78 20 7.75v8.5c0 1.97-1.78 3.75-3.75 3.75h-8.5C5.78 20 4 18.22 4 16.25v-8.5C4 5.78 5.78 4 7.75 4zm8.75 1.5a1 1 0 110 2 1 1 0 010-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
          </svg>

          FOLLOW US ON INSTAGRAM
        </a>

        <p
          className="text-xs mt-2"
          style={{ color: 'rgba(211,216,220,0.2)' }}
        >
          © 2026 Kalpakosha. All rights reserved.
        </p>
      </div>
    </footer>
  );
}