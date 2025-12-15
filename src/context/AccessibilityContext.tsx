import { useState, useEffect, createContext, useContext, ReactNode } from 'react';

// Definindo o tipo para o contexto de acessibilidade
interface AccessibilityContextType {
  highContrast: boolean;
  toggleHighContrast: () => void;
  audioDescription: boolean;
  toggleAudioDescription: () => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  fontSize: number;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  resetFontSize: () => void;
}

// Criando o contexto com valores padrão
const AccessibilityContext = createContext<AccessibilityContextType>({
  highContrast: false,
  toggleHighContrast: () => {},
  audioDescription: false,
  toggleAudioDescription: () => {},
  reducedMotion: false,
  toggleReducedMotion: () => {},
  fontSize: 16,
  increaseFontSize: () => {},
  decreaseFontSize: () => {},
  resetFontSize: () => {},
});

// Hook personalizado para usar o contexto de acessibilidade
export const useAccessibility = () => useContext(AccessibilityContext);

// Props para o provedor de acessibilidade
interface AccessibilityProviderProps {
  children: ReactNode;
}

// Provedor de acessibilidade
export const AccessibilityProvider = ({ children }: AccessibilityProviderProps) => {
  // Estados para as configurações de acessibilidade
  const [highContrast, setHighContrast] = useState(false);
  const [audioDescription, setAudioDescription] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [fontSize, setFontSize] = useState(16);

  // Verificar preferências do usuário ao carregar
  useEffect(() => {
    // Verificar preferência de redução de movimento
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setReducedMotion(true);
    }

    // Carregar configurações salvas do localStorage, se disponíveis
    const savedSettings = localStorage.getItem('accessibility_settings');
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      setHighContrast(settings.highContrast || false);
      setAudioDescription(settings.audioDescription || false);
      setReducedMotion(settings.reducedMotion || prefersReducedMotion);
      setFontSize(settings.fontSize || 16);
    }
  }, []);

  // Salvar configurações quando mudarem
  useEffect(() => {
    const settings = {
      highContrast,
      audioDescription,
      reducedMotion,
      fontSize,
    };
    localStorage.setItem('accessibility_settings', JSON.stringify(settings));

    // Aplicar classes ao elemento HTML para estilos globais
    const htmlElement = document.documentElement;
    
    if (highContrast) {
      htmlElement.classList.add('high-contrast');
    } else {
      htmlElement.classList.remove('high-contrast');
    }

    if (reducedMotion) {
      htmlElement.classList.add('reduced-motion');
    } else {
      htmlElement.classList.remove('reduced-motion');
    }

    // Aplicar tamanho de fonte base
    htmlElement.style.fontSize = `${fontSize}px`;
    
  }, [highContrast, audioDescription, reducedMotion, fontSize]);

  // Funções para alternar configurações
  const toggleHighContrast = () => setHighContrast(prev => !prev);
  const toggleAudioDescription = () => setAudioDescription(prev => !prev);
  const toggleReducedMotion = () => setReducedMotion(prev => !prev);
  
  // Funções para ajustar tamanho da fonte
  const increaseFontSize = () => setFontSize(prev => Math.min(prev + 2, 24));
  const decreaseFontSize = () => setFontSize(prev => Math.max(prev - 2, 12));
  const resetFontSize = () => setFontSize(16);

  // Valor do contexto
  const contextValue: AccessibilityContextType = {
    highContrast,
    toggleHighContrast,
    audioDescription,
    toggleAudioDescription,
    reducedMotion,
    toggleReducedMotion,
    fontSize,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
  };

  return (
    <AccessibilityContext.Provider value={contextValue}>
      {children}
    </AccessibilityContext.Provider>
  );
};
