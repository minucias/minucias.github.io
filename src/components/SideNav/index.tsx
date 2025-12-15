
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './SideNav.css';

// Helper function for smooth scrolling (can be shared or redefined)
const smoothScrollTo = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    const headerOffset = 0; // No header offset needed for side nav usually
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

const SideNav: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('inicio');

  // Function to handle scroll link click
  const handleScrollLink = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    smoothScrollTo(targetId);
  };

  // Effect to update active section based on scroll position
  useEffect(() => {
    const sections = ['inicio', 'o-projeto', 'o-artista', 'contato'];
    const observerOptions = {
      root: null, // relative to document viewport
      rootMargin: '-50% 0px -50% 0px', // trigger when section is in the middle
      threshold: 0 // trigger as soon as the element enters/leaves the margin
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  const navItems = [
    { id: 'inicio', label: 'Início' },
    { id: 'o-projeto', label: 'O Projeto' },
    { id: 'o-artista', label: 'O Artista' },
    { id: 'contato', label: 'Contato' }
  ];

  return (
    <motion.nav
      className="side-nav"
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut', delay: 1 }}
    >
      <ul>
        {navItems.map(item => (
          <li key={item.id} className={activeSection === item.id ? 'active' : ''}>
            <a
              href={`#${item.id}`}
              onClick={(e) => handleScrollLink(e, item.id)}
              aria-label={`Ir para ${item.label}`}
            >
              <span className="dot"></span>
              <span className="label">{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default SideNav;

