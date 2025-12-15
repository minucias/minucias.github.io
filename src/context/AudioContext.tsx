import { useState, useEffect, createContext, useContext, ReactNode } from 'react';

// Definindo o tipo para o contexto de áudio
interface AudioContextType {
  isPlaying: boolean;
  currentTrack: string | null;
  volume: number;
  muted: boolean;
  playTrack: (trackUrl: string) => void;
  pauseTrack: () => void;
  togglePlay: () => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
}

// Criando o contexto com valores padrão
const AudioContext = createContext<AudioContextType>({
  isPlaying: false,
  currentTrack: null,
  volume: 0.8,
  muted: false,
  playTrack: () => {},
  pauseTrack: () => {},
  togglePlay: () => {},
  setVolume: () => {},
  toggleMute: () => {},
});

// Hook personalizado para usar o contexto de áudio
export const useAudio = () => useContext(AudioContext);

// Props para o provedor de áudio
interface AudioProviderProps {
  children: ReactNode;
}

// Provedor de áudio
export const AudioProvider = ({ children }: AudioProviderProps) => {
  // Estados para o controle de áudio
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<string | null>(null);
  const [volume, setVolumeState] = useState(0.8);
  const [muted, setMuted] = useState(false);

  // Inicializar o elemento de áudio
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    setAudioElement(audio);

    // Limpar ao desmontar
    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  // Atualizar estado de reprodução quando o áudio mudar
  useEffect(() => {
    if (!audioElement) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTrack(null);
    };

    audioElement.addEventListener('play', handlePlay);
    audioElement.addEventListener('pause', handlePause);
    audioElement.addEventListener('ended', handleEnded);

    return () => {
      audioElement.removeEventListener('play', handlePlay);
      audioElement.removeEventListener('pause', handlePause);
      audioElement.removeEventListener('ended', handleEnded);
    };
  }, [audioElement]);

  // Função para reproduzir uma faixa
  const playTrack = (trackUrl: string) => {
    if (!audioElement) return;

    // Se for a mesma faixa, apenas continuar a reprodução
    if (currentTrack === trackUrl) {
      audioElement.play();
      return;
    }

    // Configurar nova faixa
    audioElement.src = trackUrl;
    audioElement.volume = volume;
    audioElement.muted = muted;
    audioElement.play().catch(error => {
      console.error('Erro ao reproduzir áudio:', error);
    });
    
    setCurrentTrack(trackUrl);
  };

  // Função para pausar a reprodução
  const pauseTrack = () => {
    if (!audioElement) return;
    audioElement.pause();
  };

  // Função para alternar entre reprodução e pausa
  const togglePlay = () => {
    if (!audioElement || !currentTrack) return;
    
    if (isPlaying) {
      audioElement.pause();
    } else {
      audioElement.play().catch(error => {
        console.error('Erro ao reproduzir áudio:', error);
      });
    }
  };

  // Função para definir o volume
  const setVolume = (newVolume: number) => {
    if (!audioElement) return;
    
    const clampedVolume = Math.max(0, Math.min(1, newVolume));
    audioElement.volume = clampedVolume;
    setVolumeState(clampedVolume);
  };

  // Função para alternar o mudo
  const toggleMute = () => {
    if (!audioElement) return;
    
    audioElement.muted = !muted;
    setMuted(!muted);
  };

  // Valor do contexto
  const contextValue: AudioContextType = {
    isPlaying,
    currentTrack,
    volume,
    muted,
    playTrack,
    pauseTrack,
    togglePlay,
    setVolume,
    toggleMute,
  };

  return (
    <AudioContext.Provider value={contextValue}>
      {children}
    </AudioContext.Provider>
  );
};
