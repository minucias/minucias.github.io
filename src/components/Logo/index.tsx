import React from 'react';
import './Logo.css';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  color?: 'light' | 'dark';
}

const Logo: React.FC<LogoProps> = ({ size = 'medium', color = 'light' }) => {
  return (
    <div className={`logo-container ${size} ${color}`}>
      <img 
        src="/MINUCIAS-LOGO.png" 
        alt="MINÚCIAS" 
        className="logo-image"
      />
      <div className="logo-line"></div>
    </div>
  );
};

export default Logo;
