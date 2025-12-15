
import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import './ArtworkSection.css';

gsap.registerPlugin(ScrollTrigger);

interface ArtworkSectionProps {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  audioDescriptionUrl?: string;
  fonogramaSensorialUrl?: string;
  // index: number; // Removed unused prop
  pauseAmbientAudio: () => void;
  resumeAmbientAudio: () => void;
}

// Animation variants (unchanged)
const modalOverlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.3, delay: 0.3 } }
};

const modalVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
      delay: 0.1,
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  },
  exit: {
    scale: 0.8,
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: 'easeIn'
    }
  }
};

const modalImageVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

const modalInfoVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

const ArtworkSection: React.FC<ArtworkSectionProps> = ({
  id,
  title,
  description,
  imageUrl,
  audioDescriptionUrl,
  fonogramaSensorialUrl,
  // index, // Removed unused prop from destructuring
  pauseAmbientAudio,
  resumeAmbientAudio,
}) => {
  // Log received props on initial render and re-renders
  console.log(`[ArtworkSection ${id}] Received props:`, {
    title,
    audioDescriptionUrl,
    fonogramaSensorialUrl,
    hasPauseAmbientAudio: typeof pauseAmbientAudio === 'function',
    hasResumeAmbientAudio: typeof resumeAmbientAudio === 'function',
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [activeSoundCloudUrl, setActiveSoundCloudUrl] = useState<string | null>(null);
  const [hoverOverlayVisible, setHoverOverlayVisible] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Prevenir download de imagem
  const preventDownload = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  // Função para lidar com clique na obra
  const handleArtworkClick = () => {
    console.log(`[ArtworkSection ${id}] handleArtworkClick called. hoverOverlayVisible: ${hoverOverlayVisible}`);
    
    if (!hoverOverlayVisible) {
      // Primeiro clique: mostrar overlay de hover
      setHoverOverlayVisible(true);
    } else {
      // Segundo clique: abrir modal
      openModal();
    }
  };

  // Abrir modal
  const openModal = () => {
    console.log(`[ArtworkSection ${id}] openModal called.`);
    setModalOpen(true);
    setHoverOverlayVisible(false); // Esconder overlay ao abrir modal
    document.body.style.overflow = 'hidden';
  };

  // Fechar modal
  const closeModal = () => {
    console.log(`[ArtworkSection ${id}] closeModal called.`);
    setModalOpen(false);
    setFullscreenOpen(false);
    setActiveSoundCloudUrl(null);
    setHoverOverlayVisible(false); // Resetar overlay ao fechar modal
    document.body.style.overflow = '';
    console.log(`[ArtworkSection ${id}] Calling resumeAmbientAudio from closeModal.`);
    resumeAmbientAudio();
  };

  // Abrir imagem em tela cheia
  const openFullscreen = () => {
    console.log(`[ArtworkSection ${id}] openFullscreen called.`);
    setFullscreenOpen(true);
  };

  // Fechar imagem em tela cheia
  const closeFullscreen = () => {
    console.log(`[ArtworkSection ${id}] closeFullscreen called.`);
    
    // Adicionar classe de fechamento para animação
    const fullscreenElement = document.querySelector('.fullscreen-view');
    if (fullscreenElement) {
      fullscreenElement.classList.add('closing');
      
      // Aguardar animação terminar antes de fechar
      setTimeout(() => {
        setFullscreenOpen(false);
      }, 300); // Duração da animação zoomOut
    } else {
      setFullscreenOpen(false);
    }
  };

  // Handle button click to show SoundCloud embed
  const handleShowEmbed = (url: string | undefined) => {
    console.log(`[ArtworkSection ${id}] handleShowEmbed called with URL: ${url}`);
    if (url) {
      const willShow = !activeSoundCloudUrl || activeSoundCloudUrl !== url;
      console.log(`[ArtworkSection ${id}] Current activeSoundCloudUrl: ${activeSoundCloudUrl}, willShow: ${willShow}`);
      setActiveSoundCloudUrl(prevUrl => (prevUrl === url ? null : url));
      if (willShow) {
        console.log(`[ArtworkSection ${id}] Showing embed, calling pauseAmbientAudio.`);
        pauseAmbientAudio();
      } else {
        console.log(`[ArtworkSection ${id}] Hiding embed, calling resumeAmbientAudio.`);
        resumeAmbientAudio();
      }
    }
  };

  // Construct SoundCloud embed URL
  const getSoundCloudEmbedUrl = (trackUrl: string): string => {
    const embedUrl = `https://w.soundcloud.com/player/?url=${encodeURIComponent(trackUrl)}&color=%238c6a4a&auto_play=true&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false`;
    console.log(`[ArtworkSection ${id}] Generated SoundCloud embed URL: ${embedUrl}`);
    return embedUrl;
  };

  // Animação de parallax ao scroll (unchanged)
  useEffect(() => {
    if (sectionRef.current) {
      const section = sectionRef.current;
      gsap.fromTo(
        section.querySelector('.artwork-background'),
        { y: '-20%' },
        {
          y: '20%',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
      gsap.fromTo(
        section.querySelector('.view-icon'),
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'center bottom',
            end: 'center center',
            scrub: true
          }
        }
      );
    }
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Fechar modal ao pressionar ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        console.log(`[ArtworkSection ${id}] ESC key pressed.`);
        if (fullscreenOpen) {
          closeFullscreen();
        } else if (modalOpen) {
          closeModal();
        }
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalOpen, fullscreenOpen, closeModal]);

  // Criar resumo de uma linha baseado na descrição
  const getOneLineSummary = (description: string, title: string): string => {
    const summaries: { [key: string]: string } = {
      'MINÚCIAS#1': 'O amarelo vibra e se rende ao pêssego que sussurra na parede.',
      'MINÚCIAS#2': 'O amarelo-limão brilha enquanto a sombra do poste murmura.',
      'MINÚCIAS#3': 'O azul profundo cai feroz sobre a calma água-marinha que respira.',
      'MINÚCIAS#4': 'Do off-white brota um rubro visceral, ferida antiga que ainda pulsa.',
      'MINÚCIAS#5': 'No vermelho vasto, um triângulo amarelo rasga o silêncio da tela.',
      'MINÚCIAS#6': 'No azul antigo, a superfície se abre em vermelho que revela feridas.',
      'MINÚCIAS#7': 'No céu petróleo, sol e pipa dançam memória leve de infância.',
      'MINÚCIAS#8': 'Laranja árido e sombra negra colidem enquanto um azul resiste.',
      'MINÚCIAS#9': 'Chamas vermelhas e rios azuis dançam em caos de fogo e água.',
      'MINÚCIAS#10': 'Do branco e azul em tumulto emerge um dourado firme como um marco.'
    };

    return summaries[title] || description.split('\n')[0] || 'Obra de arte contemporânea';
  };


  const finalAudioDescriptionUrl = audioDescriptionUrl;
  console.log(`[ArtworkSection ${id}] Using finalAudioDescriptionUrl: ${finalAudioDescriptionUrl}`);

  return (
    <>
      <section className={`artwork-section ${hoverOverlayVisible ? 'has-visible-overlay' : ''}`} ref={sectionRef} id={id} onClick={handleArtworkClick}>
        <div
          className="artwork-background"
          style={{ backgroundImage: `url(${imageUrl})` }}
        ></div>
        <div className="artwork-overlay"></div>
        
        {/* Overlay de hover com informações resumidas */}
        <div className={`artwork-hover-overlay ${hoverOverlayVisible ? 'visible' : ''}`}>
          <div className="artwork-hover-content">
            <h3 className="artwork-hover-title">{title}</h3>
            <p className="artwork-hover-description">
              {getOneLineSummary(description, title)}
            </p>
            <button
              className="artwork-hover-button"
              onClick={(e) => {
                e.stopPropagation();
                openModal();
              }}
              aria-label={`Ver detalhes da obra ${title}`}
            >
              Ver Detalhes
            </button>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="artwork-modal-overlay"
            variants={modalOverlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeModal}
          >
            <motion.div
              className="artwork-modal"
              ref={modalRef}
              variants={modalVariants}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={closeModal}
                aria-label="Fechar detalhes da obra"
              >
                &times;
              </button>

              <div className="modal-content">
                <motion.div
                  className="modal-image-container"
                  variants={modalImageVariants}
                >
                  {!fullscreenOpen ? (
                    <>
                      <img
                        src={imageUrl}
                        alt={title}
                        className="modal-image"
                        onContextMenu={preventDownload}
                        onClick={openFullscreen}
                      />
                      <div className="image-overlay">
                        <button
                          className="fullscreen-button"
                          onClick={openFullscreen}
                          aria-label="Ver em tela cheia"
                        >
                          <span className="fullscreen-icon"></span>
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="fullscreen-view">
                      <img
                        src={imageUrl}
                        alt={title}
                        className="fullscreen-image"
                        onContextMenu={preventDownload}
                      />
                      <button
                        className="close-fullscreen"
                        onClick={closeFullscreen}
                        aria-label="Fechar tela cheia"
                      >
                        <span className="close-icon">&times;</span>
                      </button>
                    </div>
                  )}
                </motion.div>

                <motion.div
                  className="modal-info"
                  variants={modalInfoVariants}
                >
                  <motion.h2 className="artwork-title" variants={modalInfoVariants}>{title}</motion.h2>
                  <motion.p className="artwork-description" variants={modalInfoVariants}>{description}</motion.p>

                  <motion.div className="audio-buttons" variants={modalInfoVariants}>
                    {finalAudioDescriptionUrl && (
                      <button
                        className={`audio-button audio-description-button ${activeSoundCloudUrl === finalAudioDescriptionUrl ? 'active' : ''}`}
                        onClick={() => handleShowEmbed(finalAudioDescriptionUrl)}
                        aria-label="Mostrar/Ocultar audiodescrição do SoundCloud"
                      >
                        <span className="audio-label">Audiodescrição</span>
                      </button>
                    )}

                    {fonogramaSensorialUrl && (
                      <button
                        className={`audio-button fonograma-button ${activeSoundCloudUrl === fonogramaSensorialUrl ? 'active' : ''}`}
                        onClick={() => handleShowEmbed(fonogramaSensorialUrl)}
                        aria-label="Mostrar/Ocultar fonograma sensorial do SoundCloud"
                      >
                        <span className="audio-label">Fonograma Sensorial</span>
                      </button>
                    )}
                  </motion.div>

                  {activeSoundCloudUrl && (
                    <motion.div
                      className="soundcloud-embed-container"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <iframe
                        width="100%"
                        height="166"
                        scrolling="no"
                        frameBorder="no"
                        allow="autoplay"
                        src={getSoundCloudEmbedUrl(activeSoundCloudUrl)}
                        title={`SoundCloud Player - ${activeSoundCloudUrl}`}
                      ></iframe>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ArtworkSection;

