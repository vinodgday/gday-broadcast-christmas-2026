import { useEffect, useRef, useState } from 'react';
import { musicTrack } from '../data/teamContent';

export function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const handleEnded = () => setIsPlaying(false);
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);

    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
    };
  }, []);

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      return;
    }

    try {
      audio.volume = 0.55;
      await audio.play();
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={musicTrack.src} loop preload="none" />
      <button
        type="button"
        className={`music-player ${isPlaying ? 'music-player--playing' : ''}`}
        onClick={togglePlayback}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Pause Christmas music' : 'Play Christmas music'}
      >
        <span className="music-icon-circle" aria-hidden="true">
          {isPlaying ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </span>

        <span className="music-text">
          <span className="music-status">{isPlaying ? 'Pause Music' : 'Play Music'}</span>
          <span className="music-track">{musicTrack.title}</span>
        </span>

        <span className="music-bars" aria-hidden="true">
          <span className="music-bar" />
          <span className="music-bar" />
          <span className="music-bar" />
        </span>
      </button>
    </>
  );
}
