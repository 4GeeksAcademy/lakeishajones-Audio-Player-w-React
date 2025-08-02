import React from 'react';
import { Music, Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';

// Timeline Component
const Timeline = ({ currentTime, duration }) => {
  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="timeline">
      <div className="timeline-content">
        <span className="time-display">{formatTime(currentTime)}</span>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
          ></div>
        </div>
        <span className="time-display">{formatTime(duration)}</span>
      </div>
    </div>
  );
};

// Current Song Info Component
const CurrentSongInfo = ({ song }) => (
  <div className="current-song">
    <div className="current-song-icon">
      <Music className="icon" />
    </div>
    <div>
      <h4 className="current-song-name">
        {song?.name || 'No song selected'}
      </h4>
      <p className="current-song-artist">Unknown Artist</p>
    </div>
  </div>
);

// Player Controls Component
const PlayerControls = ({ 
  isPlaying, 
  onPlayPause, 
  onNext, 
  onPrevious, 
  onVolumeUp, 
  onVolumeDown,
  volume
}) => (
  <div className="player-controls">
    <button
      onClick={onPrevious}
      className="control-btn"
    >
      <SkipBack className="control-icon" />
    </button>
    
    <button
      onClick={onPlayPause}
      className="play-btn"
    >
      {isPlaying ? <Pause className="control-icon" /> : <Play className="control-icon play-icon" />}
    </button>
    
    <button
      onClick={onNext}
      className="control-btn"
    >
      <SkipForward className="control-icon" />
    </button>
    
    <button
      onClick={onVolumeDown}
      className="volume-btn"
    >
      <VolumeX className="volume-icon" />
    </button>
    
    <button
      onClick={onVolumeUp}
      className="volume-btn"
    >
      <Volume2 className="volume-icon" />
    </button>
    
    <div className="volume-display">
      {Math.round(volume * 100)}%
    </div>
  </div>
);

const PlayerBar = ({ 
  currentSong,
  isPlaying,
  volume,
  currentTime,
  duration,
  onPlayPause,
  onNext,
  onPrevious,
  onVolumeUp,
  onVolumeDown
}) => (
  <div className="player-bar">
    <Timeline 
      currentTime={currentTime}
      duration={duration}
    />
    
    <div className="player-bar-content">
      <CurrentSongInfo song={currentSong} />
      
      <PlayerControls
        isPlaying={isPlaying}
        onPlayPause={onPlayPause}
        onNext={onNext}
        onPrevious={onPrevious}
        onVolumeUp={onVolumeUp}
        onVolumeDown={onVolumeDown}
        volume={volume}
      />
    </div>
  </div>
);

export default PlayerBar;