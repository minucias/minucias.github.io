import React, { useState, useRef, useEffect } from 'react';
import './CarouselSection.css';

const CarouselSection: React.FC = () => {
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Estados para controle de área do carrossel
  const [isOverCarousel, setIsOverCarousel] = useState(false);
  
  // Estados para drag-to-scroll no desktop
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const carouselItems = [
    { id: 11, title: "MINÚCIAS #11", image: "/images/carrossel/Snapinsta.app_21371911_224040041459889_2650947694486355968_n_1080.jpg" },
    { id: 12, title: "MINÚCIAS #12", image: "/images/carrossel/Snapinsta.app_21372069_2400123156878566_4033684639880052736_n_1080.jpg" },
    { id: 13, title: "MINÚCIAS #13", image: "/images/carrossel/Snapinsta.app_21372410_164567750764886_3834260894485839872_n_1080.jpg" },
    { id: 14, title: "MINÚCIAS #14", image: "/images/carrossel/Snapinsta.app_21373150_357608937994410_3546989520106815488_n_1080.jpg" },
    { id: 15, title: "MINÚCIAS #15", image: "/images/carrossel/Snapinsta.app_21373163_146474402613068_4685758660796743680_n_1080.jpg" },
    { id: 16, title: "MINÚCIAS #16", image: "/images/carrossel/Snapinsta.app_21373607_106286676778592_6439814598584434688_n_1080.jpg" },
    { id: 17, title: "MINÚCIAS #17", image: "/images/carrossel/Snapinsta.app_21433799_398567640546248_400684070343802880_n_1080.jpg" },
    { id: 18, title: "MINÚCIAS #18", image: "/images/carrossel/Snapinsta.app_21568547_1258345420936372_3274289848776654848_n_1080.jpg" },
    { id: 19, title: "MINÚCIAS #19", image: "/images/carrossel/Snapinsta.app_21568722_1469061256506933_613779306526539776_n_1080.jpg" },
    { id: 20, title: "MINÚCIAS #20", image: "/images/carrossel/Snapinsta.app_21568995_372424483176993_707143043613982720_n_1080.jpg" },
    { id: 21, title: "MINÚCIAS #21", image: "/images/carrossel/Snapinsta.app_21576852_116748629000095_5332039904702496768_n_1080.jpg" },
    { id: 22, title: "MINÚCIAS #22", image: "/images/carrossel/Snapinsta.app_21688538_1547859038612464_1507085676066111488_n_1080.jpg" },
    { id: 23, title: "MINÚCIAS #23", image: "/images/carrossel/Snapinsta.app_21689476_1565227203541835_2136413322549919744_n_1080.jpg" },
    { id: 24, title: "MINÚCIAS #24", image: "/images/carrossel/Snapinsta.app_21690621_118214362213799_5888291384179294208_n_1080.jpg" },
    { id: 25, title: "MINÚCIAS #25", image: "/images/carrossel/Snapinsta.app_21827137_302853116857132_4130114790343311360_n_1080.jpg" },
    { id: 26, title: "MINÚCIAS #26", image: "/images/carrossel/Snapinsta.app_21910731_708490269348618_7415427195943780352_n_1080.jpg" },
    { id: 27, title: "MINÚCIAS #27", image: "/images/carrossel/Snapinsta.app_22280602_1953056871583283_2067826014842519552_n_1080.jpg" },
    { id: 28, title: "MINÚCIAS #28", image: "/images/carrossel/Snapinsta.app_22351972_874051406081072_866392940526698496_n_1080.jpg" },
    { id: 29, title: "MINÚCIAS #29", image: "/images/carrossel/Snapinsta.app_22580059_122807278409073_1411045955309928448_n_1080.jpg" },
    { id: 30, title: "MINÚCIAS #30", image: "/images/carrossel/Snapinsta.app_22580303_1976816895905842_5908179642560282624_n_1080.jpg" },
    { id: 31, title: "MINÚCIAS #31", image: "/images/carrossel/Snapinsta.app_22582201_529921917352728_8844788747229724672_n_1080.jpg" },
    { id: 32, title: "MINÚCIAS #32", image: "/images/carrossel/Snapinsta.app_22582358_894117557410347_7860399203812376576_n_1080.jpg" },
    { id: 33, title: "MINÚCIAS #33", image: "/images/carrossel/Snapinsta.app_22582434_1954942308118224_1917930432146440192_n_1080.jpg" },
    { id: 34, title: "MINÚCIAS #34", image: "/images/carrossel/Snapinsta.app_22639405_1534122476667640_6099263592257814528_n_1080.jpg" },
    { id: 35, title: "MINÚCIAS #35", image: "/images/carrossel/Snapinsta.app_22801984_503285940027832_921803185490755584_n_1080.jpg" },
    { id: 36, title: "MINÚCIAS #36", image: "/images/carrossel/Snapinsta.app_23164116_138925710164507_3351906801237884928_n_1080.jpg" },
    { id: 37, title: "MINÚCIAS #37", image: "/images/carrossel/Snapinsta.app_23164168_1704802419564246_1085175855870640128_n_1080.jpg" },
    { id: 38, title: "MINÚCIAS #38", image: "/images/carrossel/Snapinsta.app_24274144_1235088646593423_4051133112023777280_n_1080.jpg" },
    { id: 39, title: "MINÚCIAS #39", image: "/images/carrossel/Snapinsta.app_24845864_1484691924912826_9137470582105833472_n_1080.jpg" },
    { id: 40, title: "MINÚCIAS #40", image: "/images/carrossel/Snapinsta.app_27893402_421403084982918_9214550393072123904_n_1080.jpg" },
    { id: 41, title: "MINÚCIAS #41", image: "/images/carrossel/Snapinsta.app_29095677_214991789247932_7121561685260763136_n_1080.jpg" },
    { id: 42, title: "MINÚCIAS #42", image: "/images/carrossel/Snapinsta.app_30937454_1847134538737734_9213549038626930688_n_1080.jpg" },
    { id: 43, title: "MINÚCIAS #43", image: "/images/carrossel/Snapinsta.app_33639772_226876467898235_2677566054951026688_n_1080.jpg" }
  ];

  // Detecção de dispositivo móvel
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768 || 'ontouchstart' in window);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Scroll horizontal híbrido com detecção precisa da área
  useEffect(() => {
    if (isMobile) {
      // Mobile: usar scroll horizontal nativo com scroll-snap
      const container = containerRef.current;
      if (container) {
        container.addEventListener('scroll', () => {}, { passive: true });
        return () => container.removeEventListener('scroll', () => {});
      }
    } else {
      // Desktop: implementar wheel event + drag-to-scroll com detecção precisa
      const container = containerRef.current;
      const section = sectionRef.current;
      if (!container || !section) return;

      // Wheel event para scroll horizontal - apenas quando sobre o carrossel
      const handleWheelScroll = (event: WheelEvent) => {
        // Verificar se o mouse está sobre a seção do carrossel
        const rect = section.getBoundingClientRect();
        const mouseY = event.clientY;
        const mouseX = event.clientX;
        
        const isOverSection = mouseY >= rect.top && mouseY <= rect.bottom && 
                             mouseX >= rect.left && mouseX <= rect.right;
        
        if (!isOverSection) return; // Só funciona se estiver sobre o carrossel
        
        const currentScrollLeft = container.scrollLeft;
        const maxScroll = container.scrollWidth - container.clientWidth;
        
        // Se já está no início e tentando scrollar para trás, ou no fim e tentando scrollar para frente
        const isAtStart = currentScrollLeft <= 0;
        const isAtEnd = currentScrollLeft >= maxScroll - 1;
        const scrollingLeft = event.deltaY < 0;
        const scrollingRight = event.deltaY > 0;
        
        // Permitir scroll vertical se estiver nos limites
        if ((isAtStart && scrollingLeft) || (isAtEnd && scrollingRight)) {
          return; // Não prevenir o evento, permitir scroll vertical
        }
        
        // Caso contrário, fazer scroll horizontal
        event.preventDefault();
        
        const scrollAmount = event.deltaY * 2; // Sensibilidade do scroll
        container.scrollTo({
          left: Math.max(0, Math.min(maxScroll, currentScrollLeft + scrollAmount)),
          behavior: 'smooth'
        });
      };

      // Mouse events para detecção de área
      const handleMouseEnter = () => {
        setIsOverCarousel(true);
        container.style.cursor = 'grab';
      };

      const handleMouseLeave = () => {
        setIsOverCarousel(false);
        setIsDragging(false); // Parar drag se sair da área
        container.style.cursor = 'default';
      };

      // Mouse events para drag-to-scroll
      const handleMouseDown = (e: MouseEvent) => {
        setIsDragging(true);
        setStartX(e.pageX - container.offsetLeft);
        setScrollLeft(container.scrollLeft);
        container.style.cursor = 'grabbing';
        e.preventDefault();
      };

      const handleMouseMove = (e: MouseEvent) => {
        if (!isDragging) return;
        e.preventDefault();
        
        const x = e.pageX - container.offsetLeft;
        const walk = (x - startX) * 2; // Multiplicador para sensibilidade
        container.scrollLeft = scrollLeft - walk;
      };

      const handleMouseUp = () => {
        setIsDragging(false);
        container.style.cursor = isOverCarousel ? 'grab' : 'default';
      };

      // Adicionar listeners
      document.addEventListener('wheel', handleWheelScroll, { passive: false });
      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);
      container.addEventListener('mousedown', handleMouseDown);
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('wheel', handleWheelScroll);
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
        container.removeEventListener('mousedown', handleMouseDown);
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isMobile, isDragging, startX, scrollLeft, isOverCarousel]);

  const openModal = (image: string) => {
    setFullscreenImage(image);
  };

  const closeModal = () => {
    setFullscreenImage(null);
  };

  // Fechar modal com ESC
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && fullscreenImage) {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [fullscreenImage]);

  return (
    <section ref={sectionRef} className={`carousel-section-professional ${isMobile ? 'mobile' : 'desktop'}`}>
      <div 
        ref={containerRef}
        className={`carousel-sticky-container ${isMobile ? 'mobile-container' : 'desktop-container'}`}
      >
        <div 
          ref={trackRef}
          className={`carousel-horizontal-track ${isMobile ? 'mobile-track' : 'desktop-track'}`}
        >
          {carouselItems.map((item) => (
            <div
              key={item.id}
              className="carousel-artwork-card"
              onClick={() => openModal(item.image)}
            >
              <div className="artwork-image-container">
                <img
                  src={item.image}
                  alt={item.title}
                  className="artwork-image"
                  loading="lazy"
                />
              </div>
              <div className="artwork-title">
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de tela cheia */}
      {fullscreenImage && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content">
            <img src={fullscreenImage} alt="Obra em tela cheia" />
          </div>
        </div>
      )}
    </section>
  );
};

export default CarouselSection;

