
import React, { useEffect, useRef, useState, useCallback } from 'react';
import Header from './components/Header';
import IntroSection from './components/IntroSection';
import ArtworkSection from './components/ArtworkSection';
import SideNav from './components/SideNav';
import LoadingScreen from './components/LoadingScreen';
import AboutSection from './components/AboutSection';
import CarouselSection from './components/CarouselSection';
import ArtistSection from './components/ArtistSection';
import Footer from './components/Footer';
import './App.css';

// Import the content from the generated JSON file
import contentData from './content.json';

// Extract artworks and pages data
const { artworks: artworksData, pages: pagesData } = contentData;

function App() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(true); // Start muted
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isAmbientAudioPausedByModal, setIsAmbientAudioPausedByModal] = useState(false); // State to track if paused by modal interaction
  const [isLoading, setIsLoading] = useState(true); // New state for loading screen

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setHasInteracted(true); // Assume interaction for audio after loading
    setIsMuted(false); // Unmute audio after loading
  };

  // Effect to disable context menu
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };
    document.addEventListener('contextmenu', handleContextMenu);
    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
    };
  }, []);

  // Centralized effect for ambient audio playback logic
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Determine if audio should play based on current state
    const shouldPlay = hasInteracted && !isMuted && !isAmbientAudioPausedByModal;

    if (shouldPlay) {
      const play = async () => {
        try {
          audio.loop = true;
          if (audio.paused) {
             await audio.play();
          }
        } catch (error) {
          console.error('Error attempting to play ambient audio:', error);
        }
      };
      play();
    } else {
      if (!audio.paused) {
          audio.pause();
      }
    }

    const handleFirstInteraction = () => {
      if (!hasInteracted) {
        setHasInteracted(true);
        setIsMuted(false); // Unmute on first interaction
      }
    };

    if (!hasInteracted && !isLoading) { // Only add listeners if not interacted and loading is complete
      window.addEventListener("click", handleFirstInteraction, { once: true });
      window.addEventListener("keydown", handleFirstInteraction, { once: true });
    }
  }, [hasInteracted, isMuted, isAmbientAudioPausedByModal]);

  useEffect(() => {
     if (audioRef.current) {
       audioRef.current.muted = isMuted;
     }
   }, [isMuted]);

  const pauseAmbientAudio = useCallback(() => {
    setIsAmbientAudioPausedByModal(true);
  }, []);

  const resumeAmbientAudio = useCallback(() => {
    setIsAmbientAudioPausedByModal(false);
  }, []);

  const toggleMute = () => {
    if (!hasInteracted) {
      setHasInteracted(true); // Trigger interaction state
      setIsMuted(false); // First click should unmute
    } else {
      setIsMuted(prevMuted => !prevMuted);
    }
  };

  return (
    <div className="app">
      {isLoading && <LoadingScreen onLoaded={handleLoadingComplete} />}
      {!isLoading && (
        <React.Fragment>
          <Header />
          <SideNav />

          <main className="main-content">
            <IntroSection title={pagesData.intro.title} content={pagesData.intro.content} />

            <div id="obras">
              {artworksData.map((artwork) => (
                <ArtworkSection
                  key={artwork.id}
                  id={`obra${artwork.id}`}
                  title={artwork.title}
                  description={artwork.description}
                  imageUrl={artwork.imageUrl}
                  audioDescriptionUrl={artwork.audioDescriptionUrl}
                  fonogramaSensorialUrl={artwork.fonogramaSensorialUrl}
                  pauseAmbientAudio={pauseAmbientAudio}
                  resumeAmbientAudio={resumeAmbientAudio}
                />
              ))}
            </div>

            <AboutSection title={pagesData.sobre.title} content={pagesData.sobre.content} />
            <CarouselSection />
            <ArtistSection title={pagesData.artista.title} content={pagesData.artista.content} />
          </main>

          <Footer content={pagesData.contato.content} />

          <audio ref={audioRef} src="/audio/ambient.mp3" preload="auto"></audio>

          <button
            onClick={toggleMute}
            className={`mute-button ${isMuted ? 'muted' : ''}`}
            aria-label={isMuted ? 'Ativar som ambiente' : 'Desativar som ambiente'}
          >
            <span className="mute-icon"></span>
          </button>
        </React.Fragment>
      )}
    </div>
  );
}

export default App;


