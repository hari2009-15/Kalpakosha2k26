import { useEffect, useRef, useState } from 'react';
import { X, ZoomIn, ExternalLink } from 'lucide-react';

const photos = [
  { url: 'https://drive.google.com/thumbnail?id=1wS3Fn-TnFS-91SDpI-CaBFo_1VEepfyF&sz=w1200', alt: 'K Logo Reveal' },
  { url: 'https://drive.google.com/thumbnail?id=1SCnO03zWrnWV2JM4RajisiV94pkf4CjB&sz=w1200', alt: 'Futsal' },
  { url: 'https://drive.google.com/thumbnail?id=127ofa6nMnDMR5T2AlxU9X_HUin3mBPsd&sz=w1200', alt: 'Submission Event' },
  { url: 'https://drive.google.com/thumbnail?id=1LQ36UPThr702QmF8Ero6QF7GXFighApm&sz=w1200', alt: 'Light Music' },
  { url: 'https://drive.google.com/thumbnail?id=1KsEjZgdCn9edATqo3kfZVhakwFZ0hPLE&sz=w1200', alt: 'Host Dance Crew' },
  { url: 'https://drive.google.com/thumbnail?id=1eIo9NhLg2GaaRGbZQFNv6zdyZwZFgPIF&sz=w1200', alt: 'Host Dance' },
  { url: 'https://drive.google.com/thumbnail?id=1k17NV3Jy-r-oh93QAP_hKsvjzeOPDJp1&sz=w1200', alt: 'Fashion Parade' },
  { url: 'https://drive.google.com/thumbnail?id=112AayngonTnRctGSVsQuC5Op3_4_k2Hk&sz=w1200', alt: 'The Last Dance' },
];

const videos = [
  { id: 'VwLpqtrqcA4', title: 'REPORT BY MYLAPORE TIMES' },
  { id: 'hczHzoHryIk', title: 'REPORT BY MYLAPORE TIMES' },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        }),
      { threshold: 0.1 }
    );

    sectionRef.current
      ?.querySelectorAll('.reveal')
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const openYouTube = (id: string) => {
    window.open(`https://www.youtube.com/watch?v=${id}`, '_blank');
  };

  return (
    <section id="gallery" ref={sectionRef} className="relative py-28 px-4">

      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <h2 className="text-center font-black mb-10"
          style={{ fontSize: 'clamp(2rem,5vw,3.5rem)', color: '#f6c411' }}>
          SOME ECHOED MOMENTS
        </h2>

        {/* PHOTO GRID */}
        <div className="reveal grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-10">

          {photos.map((p, i) => (
            <div
              key={i}
              className="relative overflow-hidden rounded-xl group cursor-pointer"
              style={{ aspectRatio: '4/3' }}
              onClick={() => setLightbox(p.url)}
            >

              {/* IMAGE */}
              <img
                src={p.url}
                alt={p.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* GRADIENT FOR TEXT READABILITY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              {/* CAPTION ON IMAGE */}
              <div className="absolute bottom-0 left-0 w-full p-3">
                <p className="text-xs sm:text-sm text-white font-medium tracking-wide">
                  {p.alt}
                </p>
              </div>

              {/* HOVER ICON */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                style={{ background: 'rgba(0,0,0,0.3)' }}>
                <ZoomIn size={26} color="#f6c411" />
              </div>

            </div>
          ))}

        </div>

        {/* VIDEO SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {videos.map((v) => (
            <div
              key={v.id}
              className="relative rounded-xl overflow-hidden border cursor-pointer"
              style={{ borderColor: 'rgba(246,196,17,0.2)' }}
              onClick={() => openYouTube(v.id)}
            >

              {/* THUMBNAIL */}
              <div className="relative" style={{ paddingBottom: '56.25%' }}>

                <img
                  src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 opacity-0 hover:opacity-100 transition">
                  <ExternalLink color="#f6c411" size={32} />
                  <p className="text-xs mt-2" style={{ color: '#f6c411' }}>
                    Click to watch on YouTube
                  </p>
                </div>

              </div>

              {/* TITLE */}
              <div className="p-4">
                <p className="text-xs tracking-wide" style={{ color: '#f6c411' }}>
                  {v.title}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>

      {/* LIGHTBOX */}
      {lightbox && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/80"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6"
            onClick={() => setLightbox(null)}
          >
            <X />
          </button>

          <img
            src={lightbox}
            className="max-w-[90vw] max-h-[85vh] rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

    </section>
  );
}