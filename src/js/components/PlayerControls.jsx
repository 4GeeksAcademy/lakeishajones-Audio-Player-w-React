import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';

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

export default PlayerControls;