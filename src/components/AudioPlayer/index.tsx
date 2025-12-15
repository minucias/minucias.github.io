import { useRef, useEffect, useState } from 'react';
import { useAudio } from '../../context/AudioContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import './AudioPlayer.css';

interface AudioPlayerProps {
  trackUrl: string;
  audioDescription?: string;
  title?: string;
}

const AudioPlayer = ({ trackUrl, audioDescription, title }: AudioPlayerProps) => {
  const progressRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  
  const {
    isPlaying,
    currentTrack,
    volume,
    muted,
    playTrack,
    pauseTrack,
    setVolume,
    toggleMute
  } = useAudio();
  
  const { audioDescription: isAudioDescriptionEnabled } = useAccessibility();
  
  // Verificar se esta faixa está sendo reproduzida
  const isThisTrackPlaying = isPlaying && currentTrack === trackUrl;
  
  // Iniciar reprodução quando o componente montar
  useEffect(() => {
    // Se a audiodescrição estiver ativada e houver uma audiodescrição disponível
    if (isAudioDescriptionEnabled && audioDescription) {
      playTrack(audioDescription);
    }
  }, [isAudioDescriptionEnabled, audioDescription, playTrack]);
  
  // Atualizar progresso da reprodução
  useEffect(() => {
    if (!isThisTrackPlaying) return;
    
    const audio = document.querySelector('audio');
    if (!audio) return;
    
    const updateProgress = () => {
      setCurrentTime(audio.currentTime);
      setDuration(audio.duration);
      setProgress((audio.currentTime / audio.duration) * 100);
    };
    
    audio.addEventListener('timeupdate', updateProgress);
    
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
    };
  }, [isThisTrackPlaying]);
  
  // Manipulador para clique na barra de progresso
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current) return;
    
    const rect = progressRef.current.getBoundingClientRect();
    const clickPosition = e.clientX - rect.left;
    const percentageClicked = (clickPosition / rect.width) * 100;
    
    const audio = document.querySelector('audio');
    if (audio && !isNaN(audio.duration)) {
      audio.currentTime = (percentageClicked / 100) * audio.duration;
    }
  };
  
  // Formatar tempo em MM:SS
  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '00:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <div className="audio-player">
      {title && <h3 className="player-title">{title}</h3>}
      
      <div className="player-controls">
        <button 
          className={`play-button ${isThisTrackPlaying ? 'playing' : ''}`}
          onClick={() => isThisTrackPlaying ? pauseTrack() : playTrack(trackUrl)}
          aria-label={isThisTrackPlaying ? 'Pausar' : 'Reproduzir'}
        >
          <span className="play-icon">
            {isThisTrackPlaying ? '❚❚' : '▶'}
          </span>
        </button>
        
        <div 
          className="progress-container"
          ref={progressRef}
          onClick={handleProgressClick}
        >
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="time-display">
            <span className="current-time">{formatTime(currentTime)}</span>
            <span className="duration">{formatTime(duration)}</span>
          </div>
        </div>
        
        <div className="volume-controls">
          <button 
            className="volume-button"
            onClick={toggleMute}
            aria-label={muted ? 'Ativar som' : 'Silenciar'}
          >
            <span className="volume-icon">
              {muted ? '🔇' : volume > 0.5 ? '🔊' : '🔉'}
            </span>
          </button>
          
          <input 
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="volume-slider"
            aria-label="Volume"
          />
        </div>
      </div>
      
      {audioDescription && isAudioDescriptionEnabled && (
        <div className="audio-description-indicator">
          <span className="audio-icon">🔊</span>
          <span>Audiodescrição ativada</span>
        </div>
      )}
    </div>
  );
};

export default AudioPlayer;
