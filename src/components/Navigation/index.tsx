
import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './Navigation.css';

// Helper function for smooth scrolling
const smoothScrollTo = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    // Calculate offset if needed (e.g., for fixed header)
    const headerOffset = 80; // Adjust this value based on your header height
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  } else {
    // Fallback for top scroll if ID not found or is app-top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

const Navigation = () => {
  const navRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuItemsRef = useRef<HTMLUListElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Variantes para animação do menu
  const menuVariants = {
    closed: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 }
  };

  // Efeito para animação de entrada
  useEffect(() => {
    if (typeof gsap !== 'undefined') {
      const tl = gsap.timeline();
      tl.from(navRef.current, {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
      return () => {
        tl.kill();
      };
    }
  }, []);

  // Manipulador para toggle do menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Fechar menu e rolar suavemente
  const handleScrollLink = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault(); // Prevent default anchor jump
    setIsOpen(false);
    // Use a small timeout to allow the menu to close before scrolling
    setTimeout(() => {
        smoothScrollTo(targetId);
    }, 100); // Adjust timeout if needed
  };

  return (
    <nav className="main-navigation" ref={navRef}>
      <div className="nav-container">
        <div className="logo">
          {/* Logo scrolls to top (using 'inicio' ID from IntroSection) */}
          <a href="#inicio" onClick={(e) => handleScrollLink(e, 'inicio')}>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              MINÚCIAS
            </motion.span>
          </a>
        </div>

        <button
          className={`menu-button ${isOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          ref={menuButtonRef}
          aria-label="Menu principal"
          aria-expanded={isOpen}
        >
          <span className="menu-icon"></span>
        </button>

        <motion.ul
          className="nav-items"
          ref={menuItemsRef}
          initial="closed"
          animate={isOpen ? "open" : "closed"}
          variants={menuVariants}
        >
          {/* Scroll to Intro/Top */}
          <motion.li variants={itemVariants}>
            <a
              href="#inicio" // Use standardized ID
              onClick={(e) => handleScrollLink(e, 'inicio')}
            >
              Início
            </a>
          </motion.li>
          {/* Scroll to O Projeto (AboutSection) */}
          <motion.li variants={itemVariants}>
            <a
              href="#o-projeto" // Use standardized ID
              onClick={(e) => handleScrollLink(e, 'o-projeto')}
            >
              O PROJETO
            </a>
          </motion.li>
          {/* Scroll to O Artista (ArtistSection) */}
          <motion.li variants={itemVariants}>
            <a
              href="#o-artista" // Use standardized ID
              onClick={(e) => handleScrollLink(e, 'o-artista')}
            >
              O ARTISTA
            </a>
          </motion.li>
          {/* Scroll to Contato (Footer) */}
          <motion.li variants={itemVariants}>
            <a
              href="#contato" // Use standardized ID
              onClick={(e) => handleScrollLink(e, 'contato')}
            >
              CONTATO
            </a>
          </motion.li>
        </motion.ul>

      </div>
    </nav>
  );
};

export default Navigation;

