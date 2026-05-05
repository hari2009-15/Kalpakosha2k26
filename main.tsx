import { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Cursor from './components/Cursor';
import MusicPlayer from './components/MusicPlayer';
import StarField from './components/StarField';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Rulebook from './components/Rulebook';
import HelpDesk from './components/HelpDesk';
import Footer from './components/Footer';

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <Cursor />
      <MusicPlayer />
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      {loaded && (
        <div
          className="relative min-h-screen"
          style={{ background: '#111a1e' }}
        >
          <StarField />
          {/* Scanline overlay */}
          <div className="fixed inset-0 pointer-events-none z-10" style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)' }} />
          <div className="relative z-20">
            <Navbar />
            <main>
              <Hero />
              <div className="shimmer-line mx-8" />
              <About />
              <div className="shimmer-line mx-8" />
              <Events />
              <div className="shimmer-line mx-8" />
              <Gallery />
              <div className="shimmer-line mx-8" />
              <Rulebook />
              <div className="shimmer-line mx-8" />
              <HelpDesk />
            </main>
            <Footer />
          </div>
        </div>
      )}
    </>
  );
}

export default App;
