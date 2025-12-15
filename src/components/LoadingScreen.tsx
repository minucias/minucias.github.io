import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import WebGLBackground from './WebGLBackground';
import './LoadingScreen.css';

interface LoadingScreenProps {
  onLoaded: () => void;
}

/**
 * Loading Screen Component
 * Displays an animated loading screen with WebGL background,
 * progress bar, and interactive enter button
 */
const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoaded }) => {
  const [showButton, setShowButton] = useState(false);
  const [showProgressBar, setShowProgressBar] = useState(false);

  useEffect(() => {
    // Loading sequence timing
    const logoTimer = setTimeout(() => {
      setShowProgressBar(true);
      
      const progressBarTimer = setTimeout(() => {
        setShowButton(true);
      }, 1000); // Progress bar completion time
      
      return () => clearTimeout(progressBarTimer);
    }, 500); // Logo display delay
    
    return () => clearTimeout(logoTimer);
  }, []);

  const handleEnterClick = () => {
    onLoaded();
  };

  return (
    <div className="loading-screen">
      <WebGLBackground className="webgl-background" />
      
      <div className="loading-content">
        <div className="logo-container">
          <Logo size="large" color="light" />
        </div>
        
        {showProgressBar && (
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
        )}
        
        <p>Carregando Minúcias...</p>
        
        {showButton && (
          <button className="enter-button" onClick={handleEnterClick}>
            ENTRAR
          </button>
        )}
      </div>
    </div>
  );
};

export default LoadingScreen;

