import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const TRACK_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3';

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.18;
    audio.loop = true;

    // 🔥 Autoplay workaround
    audio.muted = true;

    audio
      .play()
      .then(() => {
        setPlaying(true);
        setVisible(true);
      })
      .catch(() => {
        setVisible(true);
      });

    // 🔊 Unmute on first interaction
    const unmuteOnInteract = () => {
      audio.muted = false;

      window.removeEventListener('click', unmuteOnInteract);
      window.removeEventListener('keydown', unmuteOnInteract);
      window.removeEventListener('touchstart', unmuteOnInteract);
    };

    window.addEventListener('click', unmuteOnInteract);
    window.addEventListener('keydown', unmuteOnInteract);
    window.addEventListener('touchstart', unmuteOnInteract);

    return () => {
      window.removeEventListener('click', unmuteOnInteract);
      window.removeEventListener('keydown', unmuteOnInteract);
      window.removeEventListener('touchstart', unmuteOnInteract);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  return (
    <>
      {/* ✨ Animations */}
      <style>
        {`
          @keyframes floaty {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
            100% { transform: translateY(0px); }
          }

          @keyframes slideInLeft {
            0% {
              transform: translateX(-30px);
              opacity: 0;
            }
            100% {
              transform: translateX(0);
              opacity: 1;
            }
          }
        `}
      </style>

      <audio ref={audioRef} src={TRACK_URL} preload="auto" />

      <button
        onClick={toggle}
        title={playing ? 'Mute music' : 'Play music'}
        className="fixed bottom-6 left-6 z-50 w-11 h-11 rounded-full flex items-center justify-center hover:scale-110"
        style={{
          background: 'rgba(17,26,30,0.85)',
          border: `1.5px solid ${
            playing ? 'rgba(246,196,17,0.6)' : 'rgba(211,216,220,0.2)'
          }`,
          color: playing ? '#f6c411' : 'rgba(211,216,220,0.5)',
          boxShadow: playing ? '0 0 18px rgba(246,196,17,0.3)' : 'none',
          backdropFilter: 'blur(12px)',

          opacity: visible ? 1 : 0,
          pointerEvents: visible ? 'auto' : 'none',

          animation: visible
            ? 'slideInLeft 0.6s ease, floaty 3s ease-in-out infinite'
            : 'none',

          transition:
            'box-shadow 0.3s, border-color 0.3s, color 0.3s, transform 0.2s',
        }}
      >
        {playing ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
    </>
  );
}