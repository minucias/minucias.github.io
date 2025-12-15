import React from 'react';
import Logo from '../Logo';
import './Header.css';

/**
 * Smooth scroll utility function
 * Scrolls to target element with offset for fixed header
 */
const smoothScrollTo = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    const headerOffset = 80;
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

/**
 * Handle navigation link clicks with smooth scrolling
 */
const handleScrollLink = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
  e.preventDefault();
  smoothScrollTo(targetId);
};

/**
 * Header Component
 * Fixed header with logo and navigation menu
 * Includes smooth scrolling navigation
 */
const Header: React.FC = () => {
  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo-wrapper">
          <a href="#inicio" onClick={(e) => handleScrollLink(e, 'inicio')}>
            <Logo size="medium" color="light" />
          </a>
        </div>

        <nav className="header-nav-minimal">
          <ul>
            <li>
              <a href="#o-projeto" onClick={(e) => handleScrollLink(e, 'o-projeto')}>
                PROJETO
              </a>
            </li>
            <li>
              <a href="#o-artista" onClick={(e) => handleScrollLink(e, 'o-artista')}>
                ARTISTA
              </a>
            </li>
            <li>
              <a href="#contato" onClick={(e) => handleScrollLink(e, 'contato')}>
                CONTATO
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;

