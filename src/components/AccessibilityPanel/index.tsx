import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAccessibility } from '../../context/AccessibilityContext';
import './AccessibilityPanel.css';

const AccessibilityPanel = () => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  
  const {
    highContrast,
    toggleHighContrast,
    audioDescription,
    toggleAudioDescription,
    reducedMotion,
    toggleReducedMotion,
    fontSize,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize
  } = useAccessibility();
  
  // Fechar o painel quando clicar fora dele
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);
  
  // Variantes para animação do painel
  const panelVariants = {
    closed: {
      x: '100%',
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    },
    open: {
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 30
      }
    }
  };
  
  return (
    <>
      <button 
        className="accessibility-toggle-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Opções de acessibilidade"
        aria-expanded={isOpen}
      >
        <span className="a11y-icon">A</span>
      </button>
      
      <motion.div 
        className="accessibility-panel"
        ref={panelRef}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={panelVariants}
      >
        <div className="panel-header">
          <h2>Acessibilidade</h2>
          <button 
            className="close-button"
            onClick={() => setIsOpen(false)}
            aria-label="Fechar painel de acessibilidade"
          >
            &times;
          </button>
        </div>
        
        <div className="panel-content">
          <div className="option-group">
            <h3>Aparência</h3>
            
            <div className="option-item">
              <label htmlFor="high-contrast">Alto Contraste</label>
              <button 
                id="high-contrast"
                className={`toggle-switch ${highContrast ? 'active' : ''}`}
                onClick={toggleHighContrast}
                aria-pressed={highContrast}
              >
                <span className="toggle-slider"></span>
              </button>
            </div>
            
            <div className="option-item">
              <label>Tamanho da Fonte</label>
              <div className="font-size-controls">
                <button 
                  onClick={decreaseFontSize}
                  aria-label="Diminuir tamanho da fonte"
                  disabled={fontSize <= 12}
                >
                  A-
                </button>
                <span className="font-size-value">{fontSize}px</span>
                <button 
                  onClick={increaseFontSize}
                  aria-label="Aumentar tamanho da fonte"
                  disabled={fontSize >= 24}
                >
                  A+
                </button>
                <button 
                  onClick={resetFontSize}
                  aria-label="Restaurar tamanho padrão da fonte"
                  className="reset-button"
                >
                  Restaurar
                </button>
              </div>
            </div>
          </div>
          
          <div className="option-group">
            <h3>Movimento e Mídia</h3>
            
            <div className="option-item">
              <label htmlFor="reduced-motion">Reduzir Animações</label>
              <button 
                id="reduced-motion"
                className={`toggle-switch ${reducedMotion ? 'active' : ''}`}
                onClick={toggleReducedMotion}
                aria-pressed={reducedMotion}
              >
                <span className="toggle-slider"></span>
              </button>
            </div>
            
            <div className="option-item">
              <label htmlFor="audio-description">Audiodescrição</label>
              <button 
                id="audio-description"
                className={`toggle-switch ${audioDescription ? 'active' : ''}`}
                onClick={toggleAudioDescription}
                aria-pressed={audioDescription}
              >
                <span className="toggle-slider"></span>
              </button>
            </div>
          </div>
          
          <div className="keyboard-shortcuts">
            <h3>Atalhos de Teclado</h3>
            <ul>
              <li><kbd>Tab</kbd> - Navegar entre elementos</li>
              <li><kbd>Enter</kbd> / <kbd>Space</kbd> - Ativar elemento selecionado</li>
              <li><kbd>Esc</kbd> - Fechar painéis ou diálogos</li>
              <li><kbd>Alt+A</kbd> - Abrir painel de acessibilidade</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default AccessibilityPanel;
